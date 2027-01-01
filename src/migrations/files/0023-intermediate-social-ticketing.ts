import type { Db } from "mongodb";
import { LdcoEventsEventRegistrationsSchema, LdcoEventsEventsSchema } from "../../contract/collections";
import type { Migration } from "../types";

// Decision 34: what the personal site sells is on the ticketed event. The 2026-11-21 Intermediate Line Dance Social's
// price and BBQ add-on were written into dance-folly-website's code, so they're stored here, and every Intermediate
// Social joins the "intermediate-social" series, so "Duplicate for next time" in the admin copies them into the next
// one and the site's /events/intermediate-social can find it. November's registrations that took the BBQ get the
// add-on's id in addOns; `catering` stays, so nothing that reads it changes.
//
// Only adds fields, and only where they're missing, so running it again changes nothing. onWebsite, salesEnd and
// description are left for the admin: November's sales closed when it ended, which is the default.

const SERIES = "intermediate-social";
const NOVEMBER = "int-line-dance-social-2026-11-21";
const NOVEMBER_TICKETING = {
  priceCents: 2000,
  addOns: [{ id: "bbq-catering", name: "BBQ catering", priceCents: 1500, description: "Brother's BBQ" }],
};

/* eslint-disable @typescript-eslint/no-explicit-any */
async function survey(db: Db) {
  const events = await db.collection<any>("events").find({}, { projection: { slug: 1, title: 1, shortTitle: 1, series: 1, priceCents: 1, addOns: 1 } }).toArray();
  const isSocial = (e: any) => /intermediate/i.test(`${e.title} ${e.shortTitle}`) && /social/i.test(`${e.title} ${e.shortTitle}`);
  const socials = events.filter(isSocial);
  const others = events.filter((e) => !isSocial(e)).map((e) => e.slug);
  const seriesToSet = socials.filter((e) => e.series === undefined).map((e) => e.slug);
  const seriesConflicts = socials.filter((e) => e.series !== undefined && e.series !== SERIES).map((e) => `${e.slug} (${e.series})`);
  const november = events.find((e) => e.slug === NOVEMBER) ?? null;
  const novemberNeeds = november ? { price: november.priceCents === undefined, addOns: november.addOns === undefined } : null;
  const regs = db.collection<any>("event_registrations");
  const bbqToTag = await regs.countDocuments({ event: NOVEMBER, catering: true, addOns: { $exists: false } });
  const bbqTagged = await regs.countDocuments({ event: NOVEMBER, addOns: "bbq-catering" });
  // Catering on other events isn't converted: their add-on prices aren't known here
  const otherCatering = await regs.aggregate<{ _id: string; n: number }>([
    { $match: { event: { $ne: NOVEMBER }, catering: true } },
    { $group: { _id: "$event", n: { $sum: 1 } } },
  ]).toArray();
  return { total: events.length, socials: socials.map((e) => e.slug), others, seriesToSet, seriesConflicts, november, novemberNeeds, bbqToTag, bbqTagged, otherCatering };
}

export const migration: Migration = {
  id: "0023-intermediate-social-ticketing",
  description: "Intermediate Socials join the intermediate-social series; November 21, 2026 gets its $20 price and $15 BBQ add-on, and its BBQ registrations the add-on's id (decision 34).",
  database: "ldco-events",

  async plan(db) {
    const s = await survey(db);
    const parts = [
      `${s.socials.length} of ${s.total} ticketed events are Intermediate Socials (${s.socials.join(", ") || "none"}); ${s.seriesToSet.length} get series "${SERIES}".`,
      s.november
        ? `${NOVEMBER}: ${[s.novemberNeeds!.price && "price $20", s.novemberNeeds!.addOns && "BBQ add-on $15"].filter(Boolean).join(" and ") || "already has its price and add-on"}.`
        : `Refuses: no ticketed event ${NOVEMBER}.`,
      `${s.bbqToTag} of November's BBQ registrations get addOns ["bbq-catering"] (${s.bbqTagged} already have it).`,
      ...(s.seriesConflicts.length ? [`Refuses: already in another series: ${s.seriesConflicts.join(", ")}.`] : []),
      ...(s.otherCatering.length ? [`Left alone: catering on ${s.otherCatering.map((c) => `${c._id} (${c.n})`).join(", ")}.`] : []),
    ];
    return {
      summary: parts.join(" "),
      counts: {
        ticketedEvents: s.total,
        socials: s.socials.length,
        seriesToSet: s.seriesToSet.length,
        novemberFields: s.novemberNeeds ? Number(s.novemberNeeds.price) + Number(s.novemberNeeds.addOns) : 0,
        registrationsToTag: s.bbqToTag,
      },
      sample: [{ notSocials: s.others }],
    };
  },

  async apply(db) {
    const s = await survey(db);
    if (!s.november) throw new Error(`No ticketed event ${NOVEMBER}; nothing changed.`);
    if (s.seriesConflicts.length) throw new Error(`Already in another series: ${s.seriesConflicts.join(", ")}; nothing changed.`);
    const events = db.collection<any>("events");
    const regs = db.collection<any>("event_registrations");

    // Check what will be written against the contract before writing any of it
    const novemberAfter = { ...(await events.findOne({ slug: NOVEMBER })), series: SERIES };
    if (s.novemberNeeds!.price) novemberAfter.priceCents = NOVEMBER_TICKETING.priceCents;
    if (s.novemberNeeds!.addOns) novemberAfter.addOns = NOVEMBER_TICKETING.addOns;
    LdcoEventsEventsSchema.parse(novemberAfter);
    const oneReg = await regs.findOne({ event: NOVEMBER, catering: true, addOns: { $exists: false } });
    if (oneReg) LdcoEventsEventRegistrationsSchema.parse({ ...oneReg, addOns: ["bbq-catering"] });

    const series = await events.updateMany({ slug: { $in: s.seriesToSet }, series: { $exists: false } }, { $set: { series: SERIES } });
    let novemberFields = 0;
    if ((await events.updateOne({ slug: NOVEMBER, priceCents: { $exists: false } }, { $set: { priceCents: NOVEMBER_TICKETING.priceCents } })).modifiedCount) novemberFields++;
    if ((await events.updateOne({ slug: NOVEMBER, addOns: { $exists: false } }, { $set: { addOns: NOVEMBER_TICKETING.addOns } })).modifiedCount) novemberFields++;
    const tagged = await regs.updateMany({ event: NOVEMBER, catering: true, addOns: { $exists: false } }, { $set: { addOns: ["bbq-catering"] } });

    return {
      summary: `${series.modifiedCount} events joined "${SERIES}"; ${novemberFields} of November's fields set; ${tagged.modifiedCount} BBQ registrations tagged.`,
      counts: { seriesSet: series.modifiedCount, novemberFields, registrationsTagged: tagged.modifiedCount },
    };
  },
};

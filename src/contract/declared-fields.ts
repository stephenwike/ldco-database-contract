// Fields the generator must keep even when a sample of documents doesn't show them (decision 22).
// scripts/infer-contract.ts applies every entry here on top of what it inferred:
// a missing path is inserted, and a path it did see is replaced with this expression.
// Values are zod source text; objectId and bsonDate from ../bson are available.
// Paths use dots, and `[]` for an array element (`playedTracks[].lesson`).
//
// A collection listed in declaredCollections is declared in full (every field, `_id` included): while it has
// no documents, or doesn't exist yet, its schema is built from these declarations alone.

export const declaredCollections = ["ldco-reviews.instructors", "ldco-reviews.instructor_venues", "ldco-reviews.dances", "ldco.user_roles", "ldco-lessons.instructor_settings", "ldco.subscriptions", "ldco.stripe_events"];

export const declaredFields: Record<string, Record<string, string>> = {
  // Publish dates at the precision the evidence supports (decision 22, amended). publishedAt is an exact
  // copperknob timestamp (feed or archived feed); published is the date as YYYY, YYYY-MM or YYYY-MM-DD (UTC);
  // publishedSource says where it came from. When publishedAt is set, published is its UTC day and the
  // source is "feed" or "feed-archive". A legacy boolean `published: true` is not valid; fixing those
  // documents is a live write and is not part of the contract change.
  "ldco.dances": {
    publishedAt: "bsonDate.optional()",
    published: String.raw`z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/).optional()`,
    publishedSource: 'z.enum(["feed", "feed-archive", "sync-time", "id-estimate"]).optional()',
  },

  // Decision 17: not-validated is a null Date / user id, and a confirmation writes a real Date and id.
  // Inference only saw null. The same pair lives on the instructor schedule below.
  "ldco.venues": {
    verifiedAt: "bsonDate.nullable()",
    verifiedBy: "z.string().nullable()",
  },
  "ldco.lessons": {
    verifiedAt: "bsonDate.nullable()",
    verifiedBy: "z.string().nullable()",
  },

  // Instructor schedule (data-model.md, decisions 17 and 18). Special events omit eventTypeId and carry
  // venueId, title and createdBy. substituteInstructorId, lessonId and template links were null in the
  // migrated rows and are strings once an app writes them.
  "ldco-lessons.events": {
    // Absent or null on a special event (data-model: no eventTypeId). A string on a recurring event.
    eventTypeId: "z.string().nullable().optional()",
    substituteInstructorId: "z.string().nullable()",
    verifiedAt: "bsonDate.nullable()",
    verifiedBy: "z.string().nullable()",
    title: "z.string().optional()",
    venueId: "z.string().optional()",
    createdBy: "z.string().optional()",
  },
  // Who teaches what: an event type, or (for a special event, decision 24) one event. Exactly one is set.
  "ldco-lessons.event_instructors": {
    eventTypeId: "z.string().optional()",
    eventId: "z.string().optional()",
  },
  "ldco-lessons.event_types": {
    verifiedAt: "bsonDate.nullable()",
    verifiedBy: "z.string().nullable()",
  },
  "ldco-lessons.event_templates": {
    "lessons[].link": "z.string().nullable()",
  },
  "ldco-lessons.lessons": {
    lessonId: "z.string().nullable()",
  },

  // DJ Feed fields written after the last inference. lessonPhase is the lesson-block phase on a request.
  // A played row copies a lesson marker (a phase or id string, or a boolean flag). extensions matches the
  // array on session_reports, whose items have never been observed. durationMinutes is null on some sessions.
  // copyOf: with Allow Duplicates on, the queued request (copy of a dance) a pending request was queued with.
  "djfeed.dj_requests": {
    lessonPhase: "z.string().nullable().optional()",
    copyOf: "z.string().optional()",
  },
  // privateEvent: not one of the host's regular events (no dancer links, no Line Dance Manager features).
  // linkedTo: what the event is associated with, instead of just its host (decision 23).
  // allowDuplicates: the DJ lets a dance be requested again after it's played and queued more than once.
  // directTipsEnabled: card tips straight to the DJ, separate from Beat tipping (tippingEnabled). Absent = on.
  "djfeed.dj_sessions": {
    durationMinutes: "z.number().nullable().optional()",
    extensions: "z.array(z.unknown()).optional()",
    privateEvent: "z.boolean().optional()",
    linkedTo: 'z.strictObject({ kind: z.enum(["event", "eventType", "venue"]), id: z.string() }).optional()',
    allowDuplicates: "z.boolean().optional()",
    directTipsEnabled: "z.boolean().optional()",
  },
  "djfeed.session_reports": {
    "playedTracks[].lesson": "z.union([z.string(), z.boolean()]).nullable().optional()",
  },

  // A ticketed event points at the schedule's event it sells tickets for (decision 24); since phase 3 that's
  // where its date, time and venue are, so every ticketed event has one.
  "ldco-events.events": {
    lessonEventId: "z.string()",
    // The guaranteed playlist built from attendees' requests in the admin (decision 27). Finalizing it closes
    // requests: the personal site refuses request changes while playlistFinalized is true.
    guaranteedList:
      "z.array(z.strictObject({ key: z.string(), danceId: z.string().nullable(), displayName: z.string(), count: z.number(), requestors: z.array(z.string()), difficulty: z.string().nullable(), songName: z.string().nullable(), songArtist: z.string().nullable(), durationMs: z.number().nullable(), weightedScore: z.number().optional() })).nullable().optional()",
    playlistFinalized: "z.boolean().optional()",
    // What the personal site shows and sells, set in the admin (decision 34). Money is in cents, as Stripe takes
    // it. series groups repeats of one event (e.g. "intermediate-social"), so the site can send the series' page
    // to its next event. onWebsite false or missing keeps an event off the site; registration closes at salesEnd,
    // or when the schedule's event ends.
    series: "z.string().optional()",
    description: "z.string().optional()",
    priceCents: "z.number().int().nonnegative().optional()",
    addOns:
      "z.array(z.strictObject({ id: z.string(), name: z.string(), priceCents: z.number().int().nonnegative(), description: z.string().optional() })).optional()",
    salesEnd: "bsonDate.optional()",
    onWebsite: "z.boolean().optional()",
  },

  // What a registrant bought (decision 34): the ids of the event's addOns they chose, and the total charged in
  // cents. Registrations from before it keep `catering`.
  "ldco-events.event_registrations": {
    addOns: "z.array(z.string()).optional()",
    amountCents: "z.number().int().nonnegative().optional()",
  },

  // Provisional instructors (decision 25). A user who starts or claims an instructor profile works in a
  // provisional one in ldco-reviews until an admin approves it; approval moves the profile (same _id) and its
  // venue links into ldco. Both review collections are in declaredCollections, so they exist in the contract
  // before they have documents.
  // Decision 31: what an instructor's pages and emails say about them, set on the admin's Settings page. One per
  // instructor, keyed by their ldco.instructors id. Emails go from the platform's address under displayName, with
  // replies to contactEmail; signature ends them; timeZone is what new things default to.
  "ldco-lessons.instructor_settings": {
    _id: "z.string()",
    displayName: "z.string()",
    contactEmail: "z.string().nullable()",
    signature: "z.string()",
    website: "z.string().nullable()",
    timeZone: "z.string()",
    updatedAt: "bsonDate",
    updatedBy: "z.string()",
  },

  // Decision 32: what an account pays for the instructor CMS. One per account (keyed by ldco.users id), a copy of
  // Stripe's subscription as its webhook last reported it, plus free time the owner gives (freeUntil null with a
  // freeReason means free for good). accessOf reads it as `paid`.
  "ldco.subscriptions": {
    _id: "z.string()",
    stripeCustomerId: "z.string().nullable()",
    stripeSubscriptionId: "z.string().nullable()",
    priceId: "z.string().nullable()",
    status: 'z.enum(["incomplete", "incomplete_expired", "trialing", "active", "past_due", "canceled", "unpaid", "paused"]).nullable()',
    currentPeriodEnd: "bsonDate.nullable()",
    cancelAtPeriodEnd: "z.boolean()",
    freeUntil: "bsonDate.nullable()",
    freeReason: "z.string().nullable()",
    freeGrantedBy: "z.string().nullable()",
    updatedAt: "bsonDate",
  },

  // Decision 32: Stripe events the admin's webhook has handled, keyed by event id, so a repeated delivery is
  // acknowledged without acting twice. Its own collection: Stripe sends the same event id to every endpoint, and the
  // DJ Feed's webhook keeps djfeed.stripe_events.
  "ldco.stripe_events": {
    _id: "z.string()",
    type: "z.string()",
    receivedAt: "bsonDate",
  },

  // Decision 30: what a user may do beyond their own account. One record per user that has any role, keyed by user
  // id; owner implies admin. Being an instructor isn't a role here: it's an approved ldco.instructors record with
  // the user's id. Granted by the owner on the admin's Users page.
  "ldco.user_roles": {
    _id: "z.string()",
    roles: 'z.array(z.enum(["owner", "admin"]))',
    grantedBy: "z.string()",
    grantedAt: "bsonDate",
  },

  "ldco-reviews.instructors": {
    _id: "z.string()",
    name: "z.string()",
    bio: "z.string()",
    image: "z.string()",
    userId: "z.string()",
    createdAt: "bsonDate",
    updatedAt: "bsonDate",
  },
  // Same shape as ldco.instructor_venues; kept apart so readers of the public links never see provisional ones.
  "ldco-reviews.instructor_venues": {
    _id: "z.string()",
    instructorId: "z.string()",
    venueId: "z.string()",
    createdAt: "bsonDate",
    updatedAt: "bsonDate",
  },
  // An approved new profile is copied whole, and edits set updatedAt (and may set image).
  "ldco.instructors": {
    bio: "z.string().optional()",
    image: "z.string().optional()",
    createdAt: "bsonDate.optional()",
    updatedAt: "bsonDate.optional()",
  },
  // The user who submitted the venue (older venues don't say).
  "ldco-reviews.venues": {
    submittedBy: "z.string().optional()",
  },
  // One queue for claims and new profiles. instructorId is the profile under review (the claimed one, or the
  // new provisional one). Requests from before provisional profiles have no kind. The resolution fields are
  // set when an admin resolves it. Newer requests have string ids; the one older request has an ObjectId.
  "ldco-reviews.verify_user_instructor": {
    _id: "z.union([z.string(), objectId])",
    kind: 'z.enum(["claim", "new-profile"]).optional()',
    provisionalInstructorId: "z.string().optional()",
    requestedName: "z.string().optional()",
    note: "z.string().optional()",
    resolution: 'z.enum(["approve", "deny"]).optional()',
    resolvedAt: "bsonDate.optional()",
    resolvedBy: "z.string().optional()",
  },

  // Dances not in ldco.dances yet (decision 26). The shared fields are ldco.dances' own, so readers that merge
  // the two lists need nothing new. Three kinds live here: unpublished dances (reviewKind "unpublished", e.g. taught
  // at an event before their stepsheet is published), dances users submit in line-dance-manager (no reviewKind),
  // and dances quarantined from ldco.dances (decision 10; moved unchanged, so they may violate this on purpose).
  // Publishing moves a document into ldco.dances with the same _id. choreographers are ldco.choreographers ids;
  // unresolvedChoreographers are names not in ldco.choreographers yet, checked and added by the reviewer.
  "ldco-reviews.dances": {
    _id: "z.string()",
    danceName: "z.string()",
    choreographers: "z.array(z.string())",
    difficulty: "z.string()",
    stepsheet: "z.string().optional()",
    stepsheetUrls: "z.array(z.string()).optional()",
    primaryTrack: "z.string()",
    tracks: "z.array(z.string())",
    songArtists: "z.array(z.strictObject({ song: z.string(), artist: z.string() })).optional()",
    reviewKind: 'z.enum(["unpublished"]).optional()',
    unresolvedChoreographers: "z.array(z.string()).optional()",
    sourceEvent: "z.string().optional()",
    createdBy: "z.string().optional()",
    createdAt: "bsonDate.optional()",
  },

  // copperknob-alert. A rule can watch a dance name with no choreographer. notifyWebhookUrl is where a
  // match is posted; older rules don't have one. A processed item's choreographer is "" when the feed
  // item didn't name one (z.string() already allows that; the declaration keeps a future infer from
  // narrowing it).
  "copperknob_alert.watch_rules": {
    choreographer: "z.string().optional()",
    notifyWebhookUrl: "z.string().optional()",
  },
  "copperknob_alert.processed_items": {
    "details.choreographer": "z.string()",
  },

  // The linedance catalogue (decision 28). Dates follow decision 22, with one more estimate source
  // (id-neighbours). rank, rankSignals and nameWords are written by ldco-harvester's npm run rank; a dance
  // or choreographer copperknob-alert has just added has none until the next run, so they're optional.
  "linedance.dances": {
    published: String.raw`z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/).nullable()`,
    publishedSource: 'z.enum(["feed", "feed-archive", "sync-time", "id-estimate", "id-neighbours"]).nullable()',
    danceType: 'z.enum(["line", "partner", "contra", "circle", "chair"])',
    levelQualifier: 'z.enum(["easy", "high", "low"]).nullable()',
    yearFrom: 'z.enum(["choreographed", "published"]).nullable().optional()',
    rank: "z.number().optional()",
    rankSignals: "z.strictObject({ usage: z.number(), views: z.number(), languages: z.number(), recency: z.number(), gaps: z.number() }).optional()",
    nameWords: "z.array(z.string()).optional()",
    tracks: "z.array(z.strictObject({ trackId: z.string(), versionNote: z.string().optional(), recordingId: z.string().optional() })).optional()",
  },
  "linedance.choreographers": {
    nameWords: "z.array(z.string()).optional()",
  },
  // Merge logs, written by the data desk and the admin's review pages (and undone from them). doc is the whole
  // removed dance as it was, whatever fields it had; gained is what the kept dance took from it.
  "linedance.dance_merges": {
    doc: "z.record(z.string(), z.unknown())",
    by: "z.string().optional()",
    candidateId: "z.string().optional()",
    gained: "z.strictObject({ stepsheets: z.array(z.string()), ids: z.array(z.string()), filled: z.record(z.string(), z.unknown()), before: z.record(z.string(), z.unknown()) }).optional()",
  },
  "linedance.track_merges": {
    key: "z.string().nullable()",
    by: "z.string().optional()",
    movedDances: "z.array(z.string()).optional()",
  },
  // checkedAt is set when a link is re-checked; movedFrom when a track merge moves the link
  "linedance.track_links": {
    checkedAt: "bsonDate.nullable()",
    movedFrom: "z.string().optional()",
    provider: 'z.enum(["spotify", "apple"])',
    confidence: 'z.enum(["high", "probable"])',
  },
};

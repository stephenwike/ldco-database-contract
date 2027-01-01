"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/contract/index.ts
var contract_exports = {};
__export(contract_exports, {
  APP_DANCE_FIELDS: () => APP_DANCE_FIELDS,
  BldEventTemplatesSchema: () => BldEventTemplatesSchema,
  BldEventTypesSchema: () => BldEventTypesSchema,
  BldEventsSchema: () => BldEventsSchema,
  BldFrequenciesSchema: () => BldFrequenciesSchema,
  BldLessonsSchema: () => BldLessonsSchema,
  CATALOGUE_DB: () => CATALOGUE_DB,
  CATALOGUE_PAGE_SIZE: () => CATALOGUE_PAGE_SIZE,
  COLLECTION_HASHES: () => COLLECTION_HASHES,
  CONTRACT_HASH: () => CONTRACT_HASH,
  CONTRACT_VERSION: () => CONTRACT_VERSION,
  CopperknobAlertProcessedItemsSchema: () => CopperknobAlertProcessedItemsSchema,
  CopperknobAlertSyncMetadataSchema: () => CopperknobAlertSyncMetadataSchema,
  CopperknobAlertWatchRulesSchema: () => CopperknobAlertWatchRulesSchema,
  DANCE_TYPES: () => DANCE_TYPES,
  DjfeedAttendeeNotificationsSchema: () => DjfeedAttendeeNotificationsSchema,
  DjfeedBeatBalancesSchema: () => DjfeedBeatBalancesSchema,
  DjfeedBeatTransactionsSchema: () => DjfeedBeatTransactionsSchema,
  DjfeedDancerFavoriteSongsSchema: () => DjfeedDancerFavoriteSongsSchema,
  DjfeedDjDirectMessagesSchema: () => DjfeedDjDirectMessagesSchema,
  DjfeedDjMessagesSchema: () => DjfeedDjMessagesSchema,
  DjfeedDjNotificationsSchema: () => DjfeedDjNotificationsSchema,
  DjfeedDjProfilesSchema: () => DjfeedDjProfilesSchema,
  DjfeedDjRequesterNicknamesSchema: () => DjfeedDjRequesterNicknamesSchema,
  DjfeedDjRequestsSchema: () => DjfeedDjRequestsSchema,
  DjfeedDjSessionsSchema: () => DjfeedDjSessionsSchema,
  DjfeedDjWalletLocksSchema: () => DjfeedDjWalletLocksSchema,
  DjfeedDjWalletTransactionsSchema: () => DjfeedDjWalletTransactionsSchema,
  DjfeedFeedLessonsSchema: () => DjfeedFeedLessonsSchema,
  DjfeedFreeAccessSchema: () => DjfeedFreeAccessSchema,
  DjfeedHostDancersSchema: () => DjfeedHostDancersSchema,
  DjfeedLessonChecksSchema: () => DjfeedLessonChecksSchema,
  DjfeedRequesterHistorySchema: () => DjfeedRequesterHistorySchema,
  DjfeedSessionAttendanceSchema: () => DjfeedSessionAttendanceSchema,
  DjfeedSessionReportsSchema: () => DjfeedSessionReportsSchema,
  DjfeedSessionTransactionsSchema: () => DjfeedSessionTransactionsSchema,
  DjfeedStripeEventsSchema: () => DjfeedStripeEventsSchema,
  GAPS: () => GAPS,
  LEVEL_QUALIFIERS: () => LEVEL_QUALIFIERS,
  LISTED_DANCES: () => LISTED_DANCES,
  LdcoChoreographersSchema: () => LdcoChoreographersSchema,
  LdcoDanceCollectionsSchema: () => LdcoDanceCollectionsSchema,
  LdcoDanceTracksSchema: () => LdcoDanceTracksSchema,
  LdcoDancesSchema: () => LdcoDancesSchema,
  LdcoEventsEventRegistrationsSchema: () => LdcoEventsEventRegistrationsSchema,
  LdcoEventsEventsSchema: () => LdcoEventsEventsSchema,
  LdcoEventsSchema: () => LdcoEventsSchema,
  LdcoFriendRequestsSchema: () => LdcoFriendRequestsSchema,
  LdcoInstructorVenuesSchema: () => LdcoInstructorVenuesSchema,
  LdcoInstructorsSchema: () => LdcoInstructorsSchema,
  LdcoLessonsEventInstructorRequestsSchema: () => LdcoLessonsEventInstructorRequestsSchema,
  LdcoLessonsEventInstructorsSchema: () => LdcoLessonsEventInstructorsSchema,
  LdcoLessonsEventTemplatesSchema: () => LdcoLessonsEventTemplatesSchema,
  LdcoLessonsEventTypesSchema: () => LdcoLessonsEventTypesSchema,
  LdcoLessonsEventsSchema: () => LdcoLessonsEventsSchema,
  LdcoLessonsFrequenciesSchema: () => LdcoLessonsFrequenciesSchema,
  LdcoLessonsInstructorSettingsSchema: () => LdcoLessonsInstructorSettingsSchema,
  LdcoLessonsLessonsSchema: () => LdcoLessonsLessonsSchema,
  LdcoLessonsSchema: () => LdcoLessonsSchema,
  LdcoLoginEventsSchema: () => LdcoLoginEventsSchema,
  LdcoOauthAuthCodesSchema: () => LdcoOauthAuthCodesSchema,
  LdcoPendingDancesSchema: () => LdcoPendingDancesSchema,
  LdcoReviewsChoreographersSchema: () => LdcoReviewsChoreographersSchema,
  LdcoReviewsDancesSchema: () => LdcoReviewsDancesSchema,
  LdcoReviewsInstructorVenuesSchema: () => LdcoReviewsInstructorVenuesSchema,
  LdcoReviewsInstructorsSchema: () => LdcoReviewsInstructorsSchema,
  LdcoReviewsJoinChoreographerAppealsSchema: () => LdcoReviewsJoinChoreographerAppealsSchema,
  LdcoReviewsLessonsSchema: () => LdcoReviewsLessonsSchema,
  LdcoReviewsReportsSchema: () => LdcoReviewsReportsSchema,
  LdcoReviewsTracksSchema: () => LdcoReviewsTracksSchema,
  LdcoReviewsVenueUsersSchema: () => LdcoReviewsVenueUsersSchema,
  LdcoReviewsVenuesSchema: () => LdcoReviewsVenuesSchema,
  LdcoReviewsVerifyUserInstructorSchema: () => LdcoReviewsVerifyUserInstructorSchema,
  LdcoStripeEventsSchema: () => LdcoStripeEventsSchema,
  LdcoSubscriptionsSchema: () => LdcoSubscriptionsSchema,
  LdcoTracksSchema: () => LdcoTracksSchema,
  LdcoUserFavoriteDancesSchema: () => LdcoUserFavoriteDancesSchema,
  LdcoUserFlaggedDancesSchema: () => LdcoUserFlaggedDancesSchema,
  LdcoUserFollowCollectionsSchema: () => LdcoUserFollowCollectionsSchema,
  LdcoUserFollowsSchema: () => LdcoUserFollowsSchema,
  LdcoUserFriendsSchema: () => LdcoUserFriendsSchema,
  LdcoUserKnownDancesSchema: () => LdcoUserKnownDancesSchema,
  LdcoUserLessonsSchema: () => LdcoUserLessonsSchema,
  LdcoUserRefreshDancesSchema: () => LdcoUserRefreshDancesSchema,
  LdcoUserRolesSchema: () => LdcoUserRolesSchema,
  LdcoUserVenuesSchema: () => LdcoUserVenuesSchema,
  LdcoUsersSchema: () => LdcoUsersSchema,
  LdcoVenueCheckinsSchema: () => LdcoVenueCheckinsSchema,
  LdcoVenueUsersSchema: () => LdcoVenueUsersSchema,
  LdcoVenuesSchema: () => LdcoVenuesSchema,
  LinedanceChoreographerPairReviewsSchema: () => LinedanceChoreographerPairReviewsSchema,
  LinedanceChoreographersSchema: () => LinedanceChoreographersSchema,
  LinedanceDanceMergeUndosSchema: () => LinedanceDanceMergeUndosSchema,
  LinedanceDanceMergesSchema: () => LinedanceDanceMergesSchema,
  LinedanceDancesSchema: () => LinedanceDancesSchema,
  LinedanceLevelsSchema: () => LinedanceLevelsSchema,
  LinedanceMergeCandidatesSchema: () => LinedanceMergeCandidatesSchema,
  LinedanceRecordingsSchema: () => LinedanceRecordingsSchema,
  LinedanceTrackAliasesSchema: () => LinedanceTrackAliasesSchema,
  LinedanceTrackLinksSchema: () => LinedanceTrackLinksSchema,
  LinedanceTrackMergeCandidatesSchema: () => LinedanceTrackMergeCandidatesSchema,
  LinedanceTrackMergeUndosSchema: () => LinedanceTrackMergeUndosSchema,
  LinedanceTrackMergesSchema: () => LinedanceTrackMergesSchema,
  LinedanceTracksSchema: () => LinedanceTracksSchema,
  MATCH_POINTS: () => MATCH_POINTS,
  MusicCatalogTracksSchema: () => MusicCatalogTracksSchema,
  PAID_STATUSES: () => PAID_STATUSES,
  RANK_CAP_QUANTILE: () => RANK_CAP_QUANTILE,
  RANK_CORE_FACTS: () => RANK_CORE_FACTS,
  RANK_LANGUAGES_CAP_MIN: () => RANK_LANGUAGES_CAP_MIN,
  RANK_RECENT_MONTHS: () => RANK_RECENT_MONTHS,
  RANK_USAGE_POINTS: () => RANK_USAGE_POINTS,
  RANK_WEIGHTS: () => RANK_WEIGHTS,
  ROLES: () => ROLES,
  SEARCH_PAGE_SIZE: () => SEARCH_PAGE_SIZE,
  STATABLE: () => STATABLE,
  accessOf: () => accessOf,
  appDancesByIds: () => appDancesByIds,
  byAnyId: () => byAnyId,
  can: () => can,
  capOf: () => capOf,
  catalogueStats: () => catalogueStats,
  cleanDancePatch: () => cleanDancePatch,
  cleanRoles: () => cleanRoles,
  collections: () => collections2,
  computeCollectionHashes: () => computeCollectionHashes,
  computeContractHash: () => computeContractHash,
  coreGaps: () => coreGaps,
  countReferences: () => countReferences,
  danceExists: () => danceExists,
  danceFilter: () => danceFilter,
  difficultyOf: () => difficultyOf,
  filledStatable: () => filledStatable,
  findDance: () => findDance,
  findOrCreateChoreographer: () => findOrCreateChoreographer,
  findUnpublishedMatch: () => findUnpublishedMatch,
  gainedBy: () => gainedBy,
  gapsOf: () => gapsOf,
  inScope: () => inScope,
  isPaid: () => isPaid,
  keepApart: () => keepApart,
  keyOf: () => keyOf,
  languagesOf: () => languagesOf,
  levelIdOf: () => levelIdOf,
  listDanceCandidates: () => listDanceCandidates,
  listDances: () => listDances,
  logScale: () => logScale,
  matchIds: () => matchIds,
  mergeCandidate: () => mergeCandidate,
  mergeDanceRecords: () => mergeDanceRecords,
  mergeDances: () => mergeDances,
  mergedDance: () => mergedDance,
  monthsOld: () => monthsOld,
  nameKeyOf: () => nameKeyOf,
  nameKeys: () => nameKeys,
  nameWordsOf: () => nameWordsOf,
  normalizeName: () => normalizeName,
  planCatalogueMerge: () => planCatalogueMerge,
  planDanceMerge: () => planDanceMerge,
  rankCaps: () => rankCaps,
  rankExpressions: () => rankExpressions,
  rankOf: () => rankOf,
  recencyOf: () => recencyOf,
  replaceId: () => replaceId,
  resolveChoreographers: () => resolveChoreographers,
  resolveDances: () => resolveDances,
  sampleCommunityDances: () => sampleCommunityDances,
  scopeFromPackageJson: () => scopeFromPackageJson,
  searchAppDances: () => searchAppDances,
  searchChoreographers: () => searchChoreographers,
  searchDances: () => searchDances,
  suggestKeep: () => suggestKeep,
  toAppDances: () => toAppDances,
  trackDetails: () => trackDetails,
  trackIdOf: () => trackIdOf,
  unmatchedEntries: () => unmatchedEntries,
  updateDance: () => updateDance,
  yearFields: () => yearFields
});
module.exports = __toCommonJS(contract_exports);
var import_node_crypto = require("crypto");
var import_zod97 = require("zod");

// contract.lock.json
var hash = "7e42e95dd8fb9e7e0b7b37a87c3b317f22631929776acfb74b8aab0f61b18b39";
var collections = {
  "bld.event_templates": "1df4e84dea2413051623a8d5118f26507f7dc8767233a154ade9d17b1ca093d9",
  "bld.event_types": "72df6b91d956eccc5eb094833bdd45135f175ac9697e3e878a7da9dd241d0cb2",
  "bld.events": "711e9194c84fcab10eb5019f46ea8cdc88801b15c19ff8632c80d4a7011d3a56",
  "bld.frequencies": "6cdc1d083ffad5e708b7c6ad9bf72bf465b262b5cc998ca3de648fdb269d78b5",
  "bld.lessons": "6f314ff8432dd5551f39f473c20413187668310f206ba5cdb55610a6ccaae3ce",
  "copperknob_alert.processed_items": "c1ea28aeff688c50d4e965e3eb5631a80c23d821ad0deb062ff84801cf2236d9",
  "copperknob_alert.sync_metadata": "cf3046a5ea3e61a870f7d0da53427849e065be5ae0cebc40bea7973258eaa712",
  "copperknob_alert.watch_rules": "c982202f0d34f0af519f27a7b5405b798d1c75a0c321632d0dbe35c8a3323501",
  "djfeed.attendee_notifications": "0e5ab647437b750b07e19e2c584e83b5fcce75dd845eb84318a52cc9348a2f6f",
  "djfeed.beat_balances": "2fc401d0a287f1b3bf38f2af6bebcccfdd52f9a3e27c42d7b3815e57a9924374",
  "djfeed.beat_transactions": "9e5f1d64f6cf9e7cae14c5ddc976b0f877ac24966f90daeec17d1ab9bb019029",
  "djfeed.dancer_favorite_songs": "1d9a7b0f0bb469137f08d31e83b010566ffcfbb89875b4ca31cd662fdd7fcfd0",
  "djfeed.dj_direct_messages": "4eea469be6a2455d63a45355e144e81762fea74ad4ea3eb091dc2efb388a76fb",
  "djfeed.dj_messages": "037b4c3b1fd4fe5f0ac9b9e769b110814e5f40093493f3857c86d58214a091e1",
  "djfeed.dj_notifications": "0c6503899d147930e18ae806eef888fe9ff147a9603f57fc7f2b8b65bd2c1920",
  "djfeed.dj_profiles": "defe2e6528acd546e9df86850ac22dd71bfe8aa0733a55483a36faf68ed4ab5f",
  "djfeed.dj_requester_nicknames": "d030608dcdd9d459d3d5d41e949a1a35bc37fb87636f56ea3d4c3e53ac3e3325",
  "djfeed.dj_requests": "b86608cb532ae50037df0896f038ac97921f390a7cc638ce19335fe50db8cead",
  "djfeed.dj_sessions": "6a40f170c30fc1250374d243efc5f509e9775662250c0a36982d87f1d7b43b0d",
  "djfeed.dj_wallet_locks": "4821dafb6bea19c33eb6c5ca3f7f775d7eb80ceb3e69e9c834b1e0676781f8fb",
  "djfeed.dj_wallet_transactions": "20693a807124448596dd4d65e6b4448dc48fcb761884056baf4081f86e59efa8",
  "djfeed.feed_lessons": "fd3f81ee314714e77a62656c152fac5eac3dec74641571a1ef2240bc002e47e9",
  "djfeed.free_access": "e342ecd04dcc20037b145f842e89fecc65ff9e34778fa5b5ba0b000378ed53dc",
  "djfeed.host_dancers": "7291232634a01d91f97f4a2303baa47700e0db854dfcf448a71d71b82c1da719",
  "djfeed.lesson_checks": "a30485fdd2662ba54bda17c07b618e623fabd0446d505d7614b400d15672937b",
  "djfeed.requester_history": "268b11cd79c20bd567a124a14723ec6885665fe3bf98edadfc82f305de36a553",
  "djfeed.session_attendance": "efe769c9f9b9a8e2fe1b09c436cd7173a12f301f96e0ccccba283fff58ea716a",
  "djfeed.session_reports": "0331e623f3705d65aca905fa43e43106e7f5d909d9b07fa8ffc993f7222e8a29",
  "djfeed.session_transactions": "dacf4f7565c4ebaf419112952955bd57ce9d5d61dca1b581696e10adc658cd9d",
  "djfeed.stripe_events": "931713a25924546920cd89698d1a840ba2e39ece9ccc26ab1a429641e3f0c061",
  "ldco-events.event_registrations": "efda6871a7f150f9e817cb3fec9fa29fbb0daa22cb2a5d84f2c03f3ffd40718e",
  "ldco-events.events": "851703a18680752516e75357c991c15fa89e9dcf4ada7242a79d5be77048eee4",
  "ldco-lessons.event_instructor_requests": "d6363771f4bb8324dad5e906d2526abf36977d274368ebad1962d6f5506714ed",
  "ldco-lessons.event_instructors": "45081600a6e8384f7079161a4d1e29e599c5ce05d59c122d9a371ce750064d52",
  "ldco-lessons.event_templates": "7bef5133ab79c4239ca5818d458f78af3bc3983922fb71691eb20cc43526da37",
  "ldco-lessons.event_types": "e0c586ad595062353e29eaf45837167fc926a884850017be5e0c2943250a0cdb",
  "ldco-lessons.events": "b4d300d20ffa5f4caf2c4f73884018bc3e1adbe38c004fd44cadbbaf8154e142",
  "ldco-lessons.frequencies": "4945f9e6abe0cc3d4dade2eeb796d5dbde2bb1dd5458f07b28f8f18a700f5b30",
  "ldco-lessons.instructor_settings": "376ae97f9eea776053fa5a35eacb200de8303147f45430eae4a466f2592863d8",
  "ldco-lessons.lessons": "c5ee40a6d65460ef053471f61099865bc733a506d6aa7a8580c067f7838eea40",
  "ldco-reviews.choreographers": "d255092436491018b8d388e6f95c28dbd566cb53f7485b58dc6712be49386a36",
  "ldco-reviews.dances": "07399d77c9700b53707156a69901895f57372384773c4ea40aeff3f515777e0c",
  "ldco-reviews.instructor_venues": "892bea61c07a150d9b787c5d110de5e55a386800fc9ae7aa1aa9f58086008c3e",
  "ldco-reviews.instructors": "8876ab9d4adaeacc36436ae657c887ba598e2ea7466b6741ae0fb53d1c6c302c",
  "ldco-reviews.join_choreographer_appeals": "2d7e2d6b5e7ae7ae2711a78bf1184166025b019354e2a7d006611dc186fe7dac",
  "ldco-reviews.lessons": "0514026cd1e3d2b588e2809006bb20830db148b4d495a330919d7df32256ac1f",
  "ldco-reviews.reports": "6ef33c1413eaad5e7eb8991042cdd8e8f3c8a4bcc3dc8c94f4c7dfc39d3e8097",
  "ldco-reviews.tracks": "b5bfc5cd42a3b4491df4449d93bcb387a017c0744bdc6fa8afa97c660239741c",
  "ldco-reviews.venue_users": "5218786352621d2bc3667de8f9ad216a19f5e22358f86ca4206eb40145ea14c2",
  "ldco-reviews.venues": "8cbdfc8b7c83f70ce60d35dd9c79a34c510817949a161c1f19fc915a71e9eedb",
  "ldco-reviews.verify_user_instructor": "52310d3cfb3dcfdbcf398c14fea2ed3dbb491799a3d07e67aa79f9ce130ff644",
  "ldco.choreographers": "3704f8f6e16f9af8b612405ff62bd207f0981d4d403326f36526da1cc2e47d08",
  "ldco.dance_collections": "ef290b6abf788b8a58f430be110a74f03846d9497b40418664bef45f8dae4b27",
  "ldco.dance_tracks": "12fe8ff9b34e4b93dad33cf51109aa9b3edcaf118fe6b64aa258912f0218c923",
  "ldco.dances": "2c941ec81b43d68319866f7c55c37538f9759f34bd42cc3ea5763e5c6c931abe",
  "ldco.events": "b53ee78587109ccd2ac3a19a09b1ec3bcb31748cc46041cb9faf8b37a29da85c",
  "ldco.friend_requests": "3c44575c6c295a73d8ace89c24529975b13f0716b5676de2dda31fe5e0020f63",
  "ldco.instructor_venues": "ec684ffe975ca167804e53157f10c03042c72d5b9e2b9a930af89176010481a2",
  "ldco.instructors": "080fbeedfd14d3f24c02ac0d0d8b6a71b7a23f6e6b49601b2aef07ff0662fa14",
  "ldco.lessons": "077310d7b2505baed4a07a8a45e9b38df1140e738139f9fdade7451650bb241c",
  "ldco.login_events": "0b042cfdb867f5c2d1f7f5a1d4928fddd10cf4feb5f24fcf2c04f51032d7c8b8",
  "ldco.oauth_auth_codes": "3ee5d77ba237bb289c9fc95d36e513cc99dab113e82480928d05cf3d0781124a",
  "ldco.pending_dances": "0c6d91a61fa844c44ba7fd851e0085c102e35296ec0678c79c2b37c406dac7cd",
  "ldco.stripe_events": "f37bb89cc242bf60062f85858830fcb41c021327cdd717251787df7de1441d6e",
  "ldco.subscriptions": "e6769304d7d050154d5ed5ff8183e8efafa16f28f58f86d76457760d0add9654",
  "ldco.tracks": "e1a807f16bc37848389a6aa039e1846d002497c87469e4254013536118776a92",
  "ldco.user_favorite_dances": "85df4bbaea0a539ec187752a7d5dd26ff6967027187f7bf9e829829b88928932",
  "ldco.user_flagged_dances": "9b27f011c93f553a283d306e4233bf3153db09e67e133a1fb1ad2ba821563677",
  "ldco.user_follow_collections": "2bb2ab1b01f667e5bd9d09dca5cf282828016f98224512880e413ebfab2efb81",
  "ldco.user_follows": "0c3d4aa9bcefb66d6f66efbfd5aa29a5c5bcbb7fd36368ce71c7e37038d48d05",
  "ldco.user_friends": "3095ebb3ea3521d22c8393f820a96af869a3596470903e873d7f867e6f4bdca1",
  "ldco.user_known_dances": "387c0d131d0f67b68919cbfa02b24b88545ea03f6ba19157216bbffb241f9ffe",
  "ldco.user_lessons": "cbb72761f781479e3f22a81995d5fa4d7ab4eb9a2a08f93172da9c39c274494f",
  "ldco.user_refresh_dances": "4e88dc0e08f66c43a3f564099e400e92093710ceba239326ea2a688dcdce623f",
  "ldco.user_roles": "52e2f1701f60eb3a3bb37779395412476d151f6484319e2378945f69e3c5b912",
  "ldco.user_venues": "733f9467d4f439665facaec04e00f411b8ab51ec615b218e448cfb8183872976",
  "ldco.users": "eda148e9c709ba2ec6a407015c66bf44779160e789182071dd91177f6cdb4dae",
  "ldco.venue_checkins": "e01902219a9d81ea071530cdb453c2af739c872e7651460f429415828ff38ecf",
  "ldco.venue_users": "b365f003bb9f3a13ab89291b2b1906c28c28239d1bb547074fa1192065c83af6",
  "ldco.venues": "1f5d0832a4c7eceb7b1c1cef310b564793553173644d1d879e606e1c10744423",
  "linedance.choreographer_pair_reviews": "f4a5a062392595a16cafd7ddb6398599534bdc95a671f21da487127c593ca834",
  "linedance.choreographers": "194a2295bd42e37b354c312827e18104415585dff8b7da1ea7577d45cf4ba813",
  "linedance.dance_merge_undos": "41911849363d2c41afbd7565cb7f75f1b9099de098a40e0798547c01f5425016",
  "linedance.dance_merges": "fe00ca2afd2d80fd3bbe5d66d5b3a1d1b69e5cadc7bc7f5e7ba99554df79e73e",
  "linedance.dances": "ffd4e1e654c5a3d285929b2a32981c4d2fc35d449a91e432678e4d1c432eb297",
  "linedance.levels": "b0e939a24c1bab3d9d233167091fbdb851332187b8fd124f75c3b7d67e62665e",
  "linedance.merge_candidates": "f2bb23540ba08f826865c7b99f72b6549bd70bc507a45c32cec928912c2f4937",
  "linedance.recordings": "18afb02682c760404a890e3316c39a789585fae6e8ad6697f20c16ec4e83d397",
  "linedance.track_aliases": "f52da50e3753b6f4c5565f8c38406f7b4c054f37a878203262e950bfd6bdee12",
  "linedance.track_links": "5592654f7029fcc168dd61790e8a6f9df82f4e56619d061c53e30a32f9abf8fe",
  "linedance.track_merge_candidates": "eda1026ea6ea36fa2a21641d68fe1233ebdffda28196aabf4f5f61fed5185eef",
  "linedance.track_merge_undos": "a7fe1d95bd677c7fdbd0b50b580a8d515ea10d3b9ca55381ab6127a6c7ab84a3",
  "linedance.track_merges": "7fff2a310850f251c0c63d71d151c5f2bd9ea6e4d44137735d7bfef7a707cf5c",
  "linedance.tracks": "3e0e045f10ca7e34ab432a6e73cfb97e20e63ae4bbdd4bcfb19152be08028641",
  "music_catalog.tracks": "108476379cc40c8264e23aba562c5151a8dc0c3af21498e7ed631a7a300d67fe"
};

// package.json
var version = "0.32.0";

// src/contract/collections/bld/event_templates.ts
var import_zod2 = require("zod");

// src/contract/bson.ts
var import_zod = require("zod");
var objectId = import_zod.z.custom((v) => typeof v === "object" && v !== null && v._bsontype === "ObjectId").meta({ bsonType: "objectId" });
var bsonDate = import_zod.z.date().meta({ bsonType: "date" });

// src/contract/collections/bld/event_templates.ts
var BldEventTemplatesSchema = import_zod2.z.strictObject({
  _id: objectId,
  eventTypeId: objectId,
  name: import_zod2.z.string(),
  lessons: import_zod2.z.array(import_zod2.z.strictObject({
    time: import_zod2.z.string(),
    dance: import_zod2.z.string().nullable(),
    level: import_zod2.z.string().nullable(),
    link: import_zod2.z.null()
  })),
  createdAt: bsonDate,
  updatedAt: bsonDate,
  isDefault: import_zod2.z.boolean().optional()
});

// src/contract/collections/bld/event_types.ts
var import_zod3 = require("zod");
var BldEventTypesSchema = import_zod3.z.strictObject({
  _id: objectId,
  title: import_zod3.z.string(),
  level: import_zod3.z.string(),
  price: import_zod3.z.string(),
  defaultStartTime: import_zod3.z.string(),
  defaultDurationMinutes: import_zod3.z.number(),
  isActive: import_zod3.z.boolean(),
  venueId: import_zod3.z.string(),
  updatedAt: bsonDate.optional(),
  endDayOffset: import_zod3.z.number().optional(),
  createdAt: bsonDate.optional()
});

// src/contract/collections/bld/events.ts
var import_zod4 = require("zod");
var BldEventsSchema = import_zod4.z.strictObject({
  _id: objectId,
  date: import_zod4.z.string(),
  eventTypeId: objectId,
  startTime: import_zod4.z.string(),
  durationMinutes: import_zod4.z.number(),
  lessons: import_zod4.z.array(import_zod4.z.strictObject({
    time: import_zod4.z.string(),
    dance: import_zod4.z.string().nullable(),
    level: import_zod4.z.string().nullable(),
    link: import_zod4.z.string().nullable(),
    committed: import_zod4.z.boolean(),
    danceId: import_zod4.z.string().nullable().optional()
  })),
  substitute: import_zod4.z.string().nullable(),
  cancelNote: import_zod4.z.string().nullable(),
  isCancelled: import_zod4.z.boolean(),
  updatedAt: bsonDate.optional(),
  endTime: import_zod4.z.string().optional(),
  endDayOffset: import_zod4.z.number().optional(),
  specialNote: import_zod4.z.string().nullable().optional()
});

// src/contract/collections/bld/frequencies.ts
var import_zod5 = require("zod");
var BldFrequenciesSchema = import_zod5.z.strictObject({
  _id: objectId,
  eventTypeId: objectId,
  kind: import_zod5.z.string(),
  byDay: import_zod5.z.array(import_zod5.z.string()).optional(),
  startTime: import_zod5.z.string(),
  durationMinutes: import_zod5.z.number(),
  startDate: import_zod5.z.string().optional(),
  isActive: import_zod5.z.boolean().optional(),
  updatedAt: bsonDate.optional(),
  weekday: import_zod5.z.string().optional(),
  nth: import_zod5.z.number().optional(),
  endDate: import_zod5.z.string().optional(),
  createdAt: bsonDate.optional()
});

// src/contract/collections/bld/lessons.ts
var import_zod6 = require("zod");
var BldLessonsSchema = import_zod6.z.strictObject({
  _id: objectId,
  danceId: import_zod6.z.string().optional(),
  venue: import_zod6.z.string(),
  date: import_zod6.z.string(),
  danceName: import_zod6.z.string().optional()
});

// src/contract/collections/copperknob_alert/processed_items.ts
var import_zod7 = require("zod");
var CopperknobAlertProcessedItemsSchema = import_zod7.z.strictObject({
  _id: objectId,
  guid: import_zod7.z.string(),
  danceTitle: import_zod7.z.string(),
  details: import_zod7.z.strictObject({
    method: import_zod7.z.string(),
    score: import_zod7.z.number(),
    choreographer: import_zod7.z.string()
    // declared in src/contract/declared-fields.ts
  }),
  matchedRule: import_zod7.z.string(),
  processedAt: bsonDate,
  status: import_zod7.z.string(),
  submitUrl: import_zod7.z.string(),
  youtubeUrl: import_zod7.z.null()
});

// src/contract/collections/copperknob_alert/sync_metadata.ts
var import_zod8 = require("zod");
var CopperknobAlertSyncMetadataSchema = import_zod8.z.strictObject({
  _id: objectId,
  key: import_zod8.z.string(),
  lastPublishedCount: import_zod8.z.number(),
  lastRunAt: import_zod8.z.string()
});

// src/contract/collections/copperknob_alert/watch_rules.ts
var import_zod9 = require("zod");
var CopperknobAlertWatchRulesSchema = import_zod9.z.strictObject({
  _id: objectId,
  id: import_zod9.z.string(),
  checkIntervalMinutes: import_zod9.z.number(),
  choreographer: import_zod9.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  danceName: import_zod9.z.string(),
  fuzzyThreshold: import_zod9.z.number(),
  lastCheckedAt: import_zod9.z.string(),
  notifyWebhookUrl: import_zod9.z.string().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/djfeed/attendee_notifications.ts
var import_zod10 = require("zod");
var DjfeedAttendeeNotificationsSchema = import_zod10.z.strictObject({
  _id: objectId,
  recipientId: import_zod10.z.string(),
  type: import_zod10.z.string(),
  fromDjId: import_zod10.z.string(),
  fromName: import_zod10.z.string(),
  beats: import_zod10.z.number(),
  message: import_zod10.z.string(),
  read: import_zod10.z.boolean(),
  createdAt: bsonDate
});

// src/contract/collections/djfeed/beat_balances.ts
var import_zod11 = require("zod");
var DjfeedBeatBalancesSchema = import_zod11.z.strictObject({
  _id: objectId,
  attendeeId: import_zod11.z.string(),
  beats: import_zod11.z.number(),
  updatedAt: bsonDate
});

// src/contract/collections/djfeed/beat_transactions.ts
var import_zod12 = require("zod");
var DjfeedBeatTransactionsSchema = import_zod12.z.strictObject({
  _id: objectId,
  attendeeId: import_zod12.z.string(),
  type: import_zod12.z.string(),
  beats: import_zod12.z.number(),
  amountCents: import_zod12.z.number().optional(),
  stripePaymentIntentId: import_zod12.z.string().optional(),
  stripeSessionId: import_zod12.z.string().optional(),
  createdAt: bsonDate,
  requestId: import_zod12.z.string().optional(),
  djId: import_zod12.z.string().optional(),
  fromDjId: import_zod12.z.string().optional()
});

// src/contract/collections/djfeed/dancer_favorite_songs.ts
var import_zod13 = require("zod");
var DjfeedDancerFavoriteSongsSchema = import_zod13.z.strictObject({
  _id: import_zod13.z.string(),
  userId: import_zod13.z.string(),
  trackId: import_zod13.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/djfeed/dj_direct_messages.ts
var import_zod14 = require("zod");
var DjfeedDjDirectMessagesSchema = import_zod14.z.strictObject({
  _id: objectId,
  senderId: import_zod14.z.string(),
  recipientId: import_zod14.z.string().optional(),
  text: import_zod14.z.string(),
  status: import_zod14.z.string(),
  createdAt: bsonDate,
  expiresAt: bsonDate.nullable(),
  recipientClientId: import_zod14.z.string().optional()
});

// src/contract/collections/djfeed/dj_messages.ts
var import_zod15 = require("zod");
var DjfeedDjMessagesSchema = import_zod15.z.strictObject({
  _id: objectId,
  sessionId: import_zod15.z.string(),
  ownerId: import_zod15.z.string(),
  text: import_zod15.z.string(),
  status: import_zod15.z.string(),
  duration: import_zod15.z.number().nullable(),
  createdAt: bsonDate,
  expiresAt: bsonDate.nullable(),
  updatedAt: bsonDate.optional(),
  sendToAll: import_zod15.z.boolean().optional(),
  migratedFrom: import_zod15.z.string().optional()
});

// src/contract/collections/djfeed/dj_notifications.ts
var import_zod16 = require("zod");
var DjfeedDjNotificationsSchema = import_zod16.z.strictObject({
  _id: objectId,
  ownerId: import_zod16.z.string(),
  type: import_zod16.z.string(),
  amountCents: import_zod16.z.number(),
  senderName: import_zod16.z.string(),
  senderEmail: import_zod16.z.string(),
  read: import_zod16.z.boolean(),
  createdAt: bsonDate
});

// src/contract/collections/djfeed/dj_profiles.ts
var import_zod17 = require("zod");
var DjfeedDjProfilesSchema = import_zod17.z.strictObject({
  _id: objectId,
  ownerId: import_zod17.z.string(),
  createdAt: bsonDate,
  stripeAccountId: import_zod17.z.string(),
  updatedAt: bsonDate,
  paymentLinks: import_zod17.z.array(import_zod17.z.strictObject({
    label: import_zod17.z.string(),
    url: import_zod17.z.string()
  })),
  feedTemplates: import_zod17.z.array(import_zod17.z.strictObject({
    id: import_zod17.z.string(),
    name: import_zod17.z.string(),
    designedFor: import_zod17.z.string(),
    slides: import_zod17.z.array(import_zod17.z.strictObject({
      id: import_zod17.z.string(),
      name: import_zod17.z.string(),
      duration: import_zod17.z.number(),
      grid: import_zod17.z.strictObject({
        cols: import_zod17.z.number(),
        rows: import_zod17.z.number()
      }),
      elements: import_zod17.z.array(import_zod17.z.strictObject({
        id: import_zod17.z.string(),
        type: import_zod17.z.string(),
        col: import_zod17.z.number(),
        row: import_zod17.z.number(),
        colSpan: import_zod17.z.number(),
        rowSpan: import_zod17.z.number(),
        src: import_zod17.z.string().optional()
      }))
    })),
    createdAt: import_zod17.z.string(),
    updatedAt: import_zod17.z.string().optional()
  }))
});

// src/contract/collections/djfeed/dj_requester_nicknames.ts
var import_zod18 = require("zod");
var DjfeedDjRequesterNicknamesSchema = import_zod18.z.strictObject({
  _id: objectId,
  djId: import_zod18.z.string(),
  clientId: import_zod18.z.string(),
  nickname: import_zod18.z.string(),
  updatedAt: bsonDate
});

// src/contract/collections/djfeed/dj_requests.ts
var import_zod19 = require("zod");
var DjfeedDjRequestsSchema = import_zod19.z.strictObject({
  _id: objectId,
  sessionId: import_zod19.z.string(),
  ownerId: import_zod19.z.string(),
  danceId: import_zod19.z.string().nullable(),
  danceName: import_zod19.z.string(),
  songName: import_zod19.z.string(),
  artist: import_zod19.z.string(),
  difficulty: import_zod19.z.string(),
  stepsheet: import_zod19.z.string(),
  duration_ms: import_zod19.z.number().nullable(),
  spotifyUri: import_zod19.z.string().nullable().optional(),
  clientId: import_zod19.z.string(),
  requesterName: import_zod19.z.string(),
  notes: import_zod19.z.string(),
  danceType: import_zod19.z.string().nullable().optional(),
  isSongSwap: import_zod19.z.boolean().optional(),
  swapSongName: import_zod19.z.string().nullable().optional(),
  swapArtist: import_zod19.z.string().nullable().optional(),
  tipCents: import_zod19.z.number().optional(),
  isRepeat: import_zod19.z.boolean().optional(),
  status: import_zod19.z.string(),
  queuePosition: import_zod19.z.number().nullable(),
  createdAt: bsonDate,
  updatedAt: bsonDate,
  advancedBy: import_zod19.z.string().optional(),
  playStartedAt: bsonDate.optional(),
  pausedAt: bsonDate.nullable().optional(),
  partnerStyle: import_zod19.z.string().nullable().optional(),
  partnerGroupId: import_zod19.z.string().nullable().optional(),
  localTrackKey: import_zod19.z.string().nullable().optional(),
  catalogTrackId: import_zod19.z.string().nullable().optional(),
  isrcs: import_zod19.z.array(import_zod19.z.string()).optional(),
  tempo: import_zod19.z.number().nullable().optional(),
  playLengthMs: import_zod19.z.number().optional(),
  volumeDb: import_zod19.z.number().optional(),
  migratedFrom: import_zod19.z.string().optional(),
  lessonPhase: import_zod19.z.string().nullable().optional(),
  // declared in src/contract/declared-fields.ts
  copyOf: import_zod19.z.string().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/djfeed/dj_sessions.ts
var import_zod20 = require("zod");
var DjfeedDjSessionsSchema = import_zod20.z.strictObject({
  _id: objectId,
  ownerId: import_zod20.z.string(),
  name: import_zod20.z.string(),
  slug: import_zod20.z.string().optional(),
  status: import_zod20.z.string(),
  plugin: import_zod20.z.string().optional(),
  startedAt: bsonDate.nullable(),
  endsAt: bsonDate.nullable().optional(),
  closedAt: bsonDate.nullable(),
  partnerDancesEnabled: import_zod20.z.boolean().optional(),
  weightDecayEnabled: import_zod20.z.boolean().optional(),
  weightDecayHalfLifeMinutes: import_zod20.z.number().optional(),
  tippingEnabled: import_zod20.z.boolean().optional(),
  autoClosedAt: bsonDate.optional(),
  fairnessScoringEnabled: import_zod20.z.boolean().optional(),
  durationMinutes: import_zod20.z.number().nullable().optional(),
  // declared in src/contract/declared-fields.ts
  queueVisibleCount: import_zod20.z.number().optional(),
  feedTemplateId: import_zod20.z.string().optional(),
  feedAppliedAt: import_zod20.z.string().optional(),
  feedAspectRatio: import_zod20.z.string().optional(),
  requestsEnabled: import_zod20.z.boolean().optional(),
  suppressedClientIds: import_zod20.z.array(import_zod20.z.unknown()).optional(),
  addOns: import_zod20.z.array(import_zod20.z.unknown()).optional(),
  migratedFrom: import_zod20.z.string().optional(),
  shareTimeZone: import_zod20.z.string().optional(),
  shareToken: import_zod20.z.string().optional(),
  privateEvent: import_zod20.z.boolean().optional(),
  // declared in src/contract/declared-fields.ts
  linkedTo: import_zod20.z.strictObject({ kind: import_zod20.z.enum(["event", "eventType", "venue"]), id: import_zod20.z.string() }).optional(),
  // declared in src/contract/declared-fields.ts
  allowDuplicates: import_zod20.z.boolean().optional(),
  // declared in src/contract/declared-fields.ts
  directTipsEnabled: import_zod20.z.boolean().optional(),
  // declared in src/contract/declared-fields.ts
  extensions: import_zod20.z.array(import_zod20.z.unknown()).optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/djfeed/dj_wallet_locks.ts
var import_zod21 = require("zod");
var DjfeedDjWalletLocksSchema = import_zod21.z.looseObject({ _id: import_zod21.z.union([import_zod21.z.string(), objectId]) });

// src/contract/collections/djfeed/dj_wallet_transactions.ts
var import_zod22 = require("zod");
var DjfeedDjWalletTransactionsSchema = import_zod22.z.strictObject({
  _id: objectId,
  ownerId: import_zod22.z.string(),
  type: import_zod22.z.string(),
  amountCents: import_zod22.z.number(),
  requestId: import_zod22.z.string().optional(),
  attendeeId: import_zod22.z.string().nullable().optional(),
  createdAt: bsonDate,
  stripeSessionId: import_zod22.z.string().optional(),
  senderName: import_zod22.z.string().optional(),
  senderEmail: import_zod22.z.string().optional(),
  originalWalletTxId: import_zod22.z.string().optional(),
  note: import_zod22.z.string().optional(),
  recipientId: import_zod22.z.string().optional(),
  recipientEmail: import_zod22.z.string().optional(),
  beats: import_zod22.z.number().optional(),
  sessionId: import_zod22.z.string().optional(),
  durationMinutes: import_zod22.z.number().optional(),
  addOns: import_zod22.z.array(import_zod22.z.unknown()).optional()
});

// src/contract/collections/djfeed/feed_lessons.ts
var import_zod23 = require("zod");
var DjfeedFeedLessonsSchema = import_zod23.z.strictObject({
  _id: import_zod23.z.string(),
  sessionId: import_zod23.z.string(),
  hostId: import_zod23.z.string(),
  danceId: import_zod23.z.string(),
  startedAt: bsonDate
});

// src/contract/collections/djfeed/free_access.ts
var import_zod24 = require("zod");
var DjfeedFreeAccessSchema = import_zod24.z.strictObject({
  _id: objectId,
  email: import_zod24.z.string(),
  expiresAt: bsonDate.nullable(),
  note: import_zod24.z.string().nullable(),
  createdAt: bsonDate
});

// src/contract/collections/djfeed/host_dancers.ts
var import_zod25 = require("zod");
var DjfeedHostDancersSchema = import_zod25.z.strictObject({
  _id: import_zod25.z.string(),
  hostId: import_zod25.z.string(),
  userId: import_zod25.z.string(),
  firstSeenAt: bsonDate,
  lastSeenAt: bsonDate,
  sessionCount: import_zod25.z.number(),
  lastSessionId: import_zod25.z.string()
});

// src/contract/collections/djfeed/lesson_checks.ts
var import_zod26 = require("zod");
var DjfeedLessonChecksSchema = import_zod26.z.strictObject({
  _id: import_zod26.z.string(),
  userId: import_zod26.z.string(),
  feedLessonId: import_zod26.z.string(),
  answer: import_zod26.z.enum(["known", "refresh", "not_taken"]),
  answeredAt: bsonDate
});

// src/contract/collections/djfeed/requester_history.ts
var import_zod27 = require("zod");
var DjfeedRequesterHistorySchema = import_zod27.z.strictObject({
  _id: objectId,
  clientId: import_zod27.z.string(),
  sessionId: import_zod27.z.string(),
  ownerId: import_zod27.z.string(),
  requesterName: import_zod27.z.string(),
  requests: import_zod27.z.array(import_zod27.z.strictObject({
    danceName: import_zod27.z.string(),
    danceId: import_zod27.z.string().nullable(),
    status: import_zod27.z.string(),
    tipCents: import_zod27.z.number(),
    createdAt: bsonDate
  })),
  sessionDate: bsonDate,
  sessionName: import_zod27.z.string()
});

// src/contract/collections/djfeed/session_attendance.ts
var import_zod28 = require("zod");
var DjfeedSessionAttendanceSchema = import_zod28.z.strictObject({
  _id: import_zod28.z.string(),
  sessionId: import_zod28.z.string(),
  userId: import_zod28.z.string(),
  firstSeenAt: bsonDate,
  hostId: import_zod28.z.string(),
  lastSeenAt: bsonDate
});

// src/contract/collections/djfeed/session_reports.ts
var import_zod29 = require("zod");
var DjfeedSessionReportsSchema = import_zod29.z.strictObject({
  _id: objectId,
  sessionId: import_zod29.z.string(),
  actualDurationMs: import_zod29.z.number(),
  autoClosedAt: bsonDate.nullable(),
  closedAt: bsonDate,
  endsAt: bsonDate,
  extensions: import_zod29.z.array(import_zod29.z.unknown()),
  generatedAt: bsonDate,
  ownerId: import_zod29.z.string(),
  playedTracks: import_zod29.z.array(import_zod29.z.strictObject({
    danceName: import_zod29.z.string(),
    danceId: import_zod29.z.string().nullable(),
    songName: import_zod29.z.string(),
    artist: import_zod29.z.string(),
    difficulty: import_zod29.z.string(),
    stepsheet: import_zod29.z.string().optional(),
    danceType: import_zod29.z.string().nullable(),
    partnerStyle: import_zod29.z.string().nullable(),
    isSongSwap: import_zod29.z.boolean().optional(),
    swapSongName: import_zod29.z.string().nullable().optional(),
    swapArtist: import_zod29.z.string().nullable().optional(),
    playedAt: bsonDate,
    requesters: import_zod29.z.array(import_zod29.z.strictObject({
      clientId: import_zod29.z.string(),
      requesterName: import_zod29.z.string(),
      tipCents: import_zod29.z.number()
    })),
    totalTips: import_zod29.z.number(),
    requesterCount: import_zod29.z.number(),
    catalogTrackId: import_zod29.z.string().nullable().optional(),
    lesson: import_zod29.z.union([import_zod29.z.string(), import_zod29.z.boolean()]).nullable().optional()
    // declared in src/contract/declared-fields.ts
  })),
  sessionName: import_zod29.z.string(),
  startedAt: bsonDate,
  stats: import_zod29.z.strictObject({
    totalDancesPlayed: import_zod29.z.number(),
    totalRequests: import_zod29.z.number(),
    totalApproved: import_zod29.z.number(),
    totalSkipped: import_zod29.z.number(),
    totalPending: import_zod29.z.number(),
    approvalRate: import_zod29.z.number().nullable(),
    totalTipCents: import_zod29.z.number(),
    uniqueRequesters: import_zod29.z.number()
  })
});

// src/contract/collections/djfeed/session_transactions.ts
var import_zod30 = require("zod");
var DjfeedSessionTransactionsSchema = import_zod30.z.strictObject({
  _id: objectId,
  ownerId: import_zod30.z.string(),
  type: import_zod30.z.string(),
  sessionId: import_zod30.z.string(),
  sessionName: import_zod30.z.string(),
  durationMinutes: import_zod30.z.number(),
  amountCents: import_zod30.z.number(),
  stripeSessionId: import_zod30.z.string(),
  stripePaymentIntentId: import_zod30.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/djfeed/stripe_events.ts
var import_zod31 = require("zod");
var DjfeedStripeEventsSchema = import_zod31.z.strictObject({
  _id: import_zod31.z.string(),
  type: import_zod31.z.string(),
  receivedAt: bsonDate
});

// src/contract/collections/ldco/choreographers.ts
var import_zod32 = require("zod");
var LdcoChoreographersSchema = import_zod32.z.strictObject({
  _id: import_zod32.z.string(),
  name: import_zod32.z.string(),
  copperknobUrl: import_zod32.z.string().optional(),
  lastImportedAt: import_zod32.z.string().optional(),
  associatedUserId: import_zod32.z.string().optional()
});

// src/contract/collections/ldco/dance_collections.ts
var import_zod33 = require("zod");
var LdcoDanceCollectionsSchema = import_zod33.z.strictObject({
  _id: import_zod33.z.string(),
  name: import_zod33.z.string(),
  danceIds: import_zod33.z.array(import_zod33.z.string()),
  createdBy: import_zod33.z.string(),
  createdAt: bsonDate.nullable(),
  updatedAt: bsonDate.nullable(),
  isPrivate: import_zod33.z.boolean().optional(),
  archived: import_zod33.z.boolean().optional(),
  archivedAt: bsonDate.nullable().optional(),
  isArchived: import_zod33.z.boolean().optional(),
  isCopyable: import_zod33.z.boolean().optional(),
  pendingDanceIds: import_zod33.z.array(import_zod33.z.string()).optional()
});

// src/contract/collections/ldco/dance_tracks.ts
var import_zod34 = require("zod");
var LdcoDanceTracksSchema = import_zod34.z.strictObject({
  _id: import_zod34.z.string(),
  danceId: import_zod34.z.string(),
  trackId: import_zod34.z.string(),
  isPrimary: import_zod34.z.boolean(),
  createdAt: bsonDate
});

// src/contract/collections/ldco/dances.ts
var import_zod35 = require("zod");
var LdcoDancesSchema = import_zod35.z.strictObject({
  _id: import_zod35.z.string(),
  difficulty: import_zod35.z.string(),
  tracks: import_zod35.z.array(import_zod35.z.string()),
  primaryTrack: import_zod35.z.string(),
  danceName: import_zod35.z.string(),
  choreographers: import_zod35.z.array(import_zod35.z.string()),
  stepsheet: import_zod35.z.string().optional(),
  stepsheetUrls: import_zod35.z.array(import_zod35.z.string()).optional(),
  songArtists: import_zod35.z.array(import_zod35.z.strictObject({
    song: import_zod35.z.string(),
    artist: import_zod35.z.string()
  })).optional(),
  publishedAt: bsonDate.optional(),
  // declared in src/contract/declared-fields.ts
  published: import_zod35.z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/).optional(),
  // declared in src/contract/declared-fields.ts
  publishedSource: import_zod35.z.enum(["feed", "feed-archive", "sync-time", "id-estimate"]).optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco/events.ts
var import_zod36 = require("zod");
var LdcoEventsSchema = import_zod36.z.strictObject({
  _id: import_zod36.z.string(),
  venueId: import_zod36.z.string(),
  title: import_zod36.z.string(),
  description: import_zod36.z.string(),
  eventDay: import_zod36.z.string(),
  startTime: import_zod36.z.string(),
  endTime: import_zod36.z.string(),
  createdAt: bsonDate,
  updatedAt: bsonDate,
  createdBy: import_zod36.z.string()
});

// src/contract/collections/ldco/friend_requests.ts
var import_zod37 = require("zod");
var LdcoFriendRequestsSchema = import_zod37.z.strictObject({
  _id: import_zod37.z.string(),
  requesterId: import_zod37.z.string(),
  requesteeId: import_zod37.z.string(),
  createdAt: bsonDate.optional(),
  timestamp: bsonDate.optional()
});

// src/contract/collections/ldco/instructor_venues.ts
var import_zod38 = require("zod");
var LdcoInstructorVenuesSchema = import_zod38.z.strictObject({
  _id: import_zod38.z.string(),
  instructorId: import_zod38.z.string(),
  venueId: import_zod38.z.string(),
  createdAt: bsonDate.optional(),
  updatedAt: bsonDate.optional()
});

// src/contract/collections/ldco/instructors.ts
var import_zod39 = require("zod");
var LdcoInstructorsSchema = import_zod39.z.strictObject({
  _id: import_zod39.z.string(),
  name: import_zod39.z.string(),
  associatedUserId: import_zod39.z.string().optional(),
  userId: import_zod39.z.string().optional(),
  bio: import_zod39.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  image: import_zod39.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  createdAt: bsonDate.optional(),
  // declared in src/contract/declared-fields.ts
  updatedAt: bsonDate.optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco/lessons.ts
var import_zod40 = require("zod");
var LdcoLessonsSchema = import_zod40.z.strictObject({
  _id: import_zod40.z.string(),
  lessonday: import_zod40.z.string(),
  lessonstart: import_zod40.z.string(),
  instructors: import_zod40.z.array(import_zod40.z.string()),
  duration: import_zod40.z.string(),
  lessoncost: import_zod40.z.string(),
  notes: import_zod40.z.string(),
  difficulty: import_zod40.z.string(),
  venueid: import_zod40.z.string(),
  verifiedAt: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  verifiedBy: import_zod40.z.string().nullable()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco/login_events.ts
var import_zod41 = require("zod");
var LdcoLoginEventsSchema = import_zod41.z.strictObject({
  _id: objectId,
  userId: import_zod41.z.string(),
  email: import_zod41.z.string(),
  provider: import_zod41.z.string(),
  app: import_zod41.z.string(),
  ip: import_zod41.z.string().optional(),
  userAgent: import_zod41.z.string().optional(),
  createdAt: bsonDate,
  clientId: import_zod41.z.string().nullable().optional(),
  debugReturnToCookie: import_zod41.z.null().optional(),
  source: import_zod41.z.string().optional()
});

// src/contract/collections/ldco/oauth_auth_codes.ts
var import_zod42 = require("zod");
var LdcoOauthAuthCodesSchema = import_zod42.z.looseObject({ _id: import_zod42.z.union([import_zod42.z.string(), objectId]) });

// src/contract/collections/ldco/pending_dances.ts
var import_zod43 = require("zod");
var LdcoPendingDancesSchema = import_zod43.z.strictObject({
  _id: import_zod43.z.string(),
  danceName: import_zod43.z.string(),
  songTitle: import_zod43.z.string(),
  artist: import_zod43.z.string(),
  choreographer: import_zod43.z.string(),
  count: import_zod43.z.null(),
  wall: import_zod43.z.null(),
  difficulty: import_zod43.z.string(),
  stepsheetUrl: import_zod43.z.string().nullable(),
  submittedByUserId: import_zod43.z.string(),
  submittedAt: bsonDate,
  status: import_zod43.z.string()
});

// src/contract/collections/ldco/tracks.ts
var import_zod44 = require("zod");
var LdcoTracksSchema = import_zod44.z.strictObject({
  _id: import_zod44.z.string(),
  isrc: import_zod44.z.string().optional(),
  name: import_zod44.z.string(),
  artists: import_zod44.z.array(import_zod44.z.string()),
  uri: import_zod44.z.string(),
  duration_ms: import_zod44.z.number(),
  explicit: import_zod44.z.boolean(),
  preview_url: import_zod44.z.string().nullable().optional(),
  is_playable: import_zod44.z.boolean().optional(),
  url: import_zod44.z.string().optional()
});

// src/contract/collections/ldco/user_favorite_dances.ts
var import_zod45 = require("zod");
var LdcoUserFavoriteDancesSchema = import_zod45.z.strictObject({
  _id: import_zod45.z.string(),
  userId: import_zod45.z.string(),
  danceId: import_zod45.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/ldco/user_flagged_dances.ts
var import_zod46 = require("zod");
var LdcoUserFlaggedDancesSchema = import_zod46.z.strictObject({
  _id: import_zod46.z.string(),
  userId: import_zod46.z.string(),
  danceId: import_zod46.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/ldco/user_follow_collections.ts
var import_zod47 = require("zod");
var LdcoUserFollowCollectionsSchema = import_zod47.z.strictObject({
  _id: import_zod47.z.string(),
  userId: import_zod47.z.string(),
  collectionId: import_zod47.z.string(),
  followedAt: bsonDate
});

// src/contract/collections/ldco/user_follows.ts
var import_zod48 = require("zod");
var LdcoUserFollowsSchema = import_zod48.z.strictObject({
  _id: import_zod48.z.string(),
  userId: import_zod48.z.string(),
  followingId: import_zod48.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/ldco/user_friends.ts
var import_zod49 = require("zod");
var LdcoUserFriendsSchema = import_zod49.z.strictObject({
  _id: import_zod49.z.string(),
  userA: import_zod49.z.string(),
  userB: import_zod49.z.string(),
  timestamp: bsonDate
});

// src/contract/collections/ldco/user_known_dances.ts
var import_zod50 = require("zod");
var LdcoUserKnownDancesSchema = import_zod50.z.strictObject({
  _id: import_zod50.z.string(),
  userId: import_zod50.z.string(),
  danceId: import_zod50.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/ldco/user_lessons.ts
var import_zod51 = require("zod");
var LdcoUserLessonsSchema = import_zod51.z.strictObject({
  _id: import_zod51.z.string(),
  userId: import_zod51.z.string(),
  lessonId: import_zod51.z.string()
});

// src/contract/collections/ldco/user_refresh_dances.ts
var import_zod52 = require("zod");
var LdcoUserRefreshDancesSchema = import_zod52.z.strictObject({
  _id: import_zod52.z.string(),
  userId: import_zod52.z.string(),
  danceId: import_zod52.z.string(),
  createdAt: bsonDate
});

// src/contract/collections/ldco/user_venues.ts
var import_zod53 = require("zod");
var LdcoUserVenuesSchema = import_zod53.z.strictObject({
  _id: import_zod53.z.string(),
  userId: import_zod53.z.string(),
  venueId: import_zod53.z.string()
});

// src/contract/collections/ldco/users.ts
var import_zod54 = require("zod");
var LdcoUsersSchema = import_zod54.z.strictObject({
  _id: import_zod54.z.string(),
  name: import_zod54.z.string(),
  email: import_zod54.z.string(),
  image: import_zod54.z.string().optional(),
  emailVerified: import_zod54.z.null().optional(),
  bio: import_zod54.z.string().optional(),
  favorites: import_zod54.z.array(import_zod54.z.string()).optional(),
  flagged: import_zod54.z.array(import_zod54.z.string()).optional(),
  known: import_zod54.z.array(import_zod54.z.string()).optional(),
  refresh: import_zod54.z.array(import_zod54.z.string()).optional(),
  collections: import_zod54.z.array(import_zod54.z.strictObject({
    name: import_zod54.z.string(),
    danceIds: import_zod54.z.array(import_zod54.z.string())
  })).optional(),
  password: import_zod54.z.string().optional(),
  createdAt: bsonDate.optional(),
  googleId: import_zod54.z.string().optional()
});

// src/contract/collections/ldco/user_roles.ts
var import_zod55 = require("zod");
var LdcoUserRolesSchema = import_zod55.z.strictObject({
  _id: import_zod55.z.string(),
  // declared in src/contract/declared-fields.ts
  roles: import_zod55.z.array(import_zod55.z.enum(["owner", "admin"])),
  // declared in src/contract/declared-fields.ts
  grantedBy: import_zod55.z.string(),
  // declared in src/contract/declared-fields.ts
  grantedAt: bsonDate
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco/subscriptions.ts
var import_zod56 = require("zod");
var LdcoSubscriptionsSchema = import_zod56.z.strictObject({
  _id: import_zod56.z.string(),
  // declared in src/contract/declared-fields.ts
  stripeCustomerId: import_zod56.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  stripeSubscriptionId: import_zod56.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  priceId: import_zod56.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  status: import_zod56.z.enum(["incomplete", "incomplete_expired", "trialing", "active", "past_due", "canceled", "unpaid", "paused"]).nullable(),
  // declared in src/contract/declared-fields.ts
  currentPeriodEnd: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  cancelAtPeriodEnd: import_zod56.z.boolean(),
  // declared in src/contract/declared-fields.ts
  freeUntil: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  freeReason: import_zod56.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  freeGrantedBy: import_zod56.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  updatedAt: bsonDate
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco/stripe_events.ts
var import_zod57 = require("zod");
var LdcoStripeEventsSchema = import_zod57.z.strictObject({
  _id: import_zod57.z.string(),
  // declared in src/contract/declared-fields.ts
  type: import_zod57.z.string(),
  // declared in src/contract/declared-fields.ts
  receivedAt: bsonDate
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco/venue_checkins.ts
var import_zod58 = require("zod");
var LdcoVenueCheckinsSchema = import_zod58.z.strictObject({
  _id: import_zod58.z.string(),
  userId: import_zod58.z.string(),
  venueId: import_zod58.z.string(),
  dateKey: import_zod58.z.string(),
  status: import_zod58.z.string()
});

// src/contract/collections/ldco/venue_users.ts
var import_zod59 = require("zod");
var LdcoVenueUsersSchema = import_zod59.z.strictObject({
  _id: import_zod59.z.string(),
  userId: import_zod59.z.string(),
  venueId: import_zod59.z.string(),
  requestedBy: import_zod59.z.string()
});

// src/contract/collections/ldco/venues.ts
var import_zod60 = require("zod");
var LdcoVenuesSchema = import_zod60.z.strictObject({
  _id: import_zod60.z.string(),
  venuename: import_zod60.z.string(),
  venueaddress: import_zod60.z.string(),
  geolocation: import_zod60.z.array(import_zod60.z.number()),
  phone: import_zod60.z.string(),
  website: import_zod60.z.string(),
  timeZone: import_zod60.z.string(),
  verifiedAt: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  verifiedBy: import_zod60.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  city: import_zod60.z.string().optional(),
  state: import_zod60.z.string().optional()
});

// src/contract/collections/ldco-events/event_registrations.ts
var import_zod61 = require("zod");
var LdcoEventsEventRegistrationsSchema = import_zod61.z.strictObject({
  _id: objectId,
  address: import_zod61.z.string().nullable(),
  agreedToWaiver: import_zod61.z.boolean(),
  attendeeStatus: import_zod61.z.string().optional(),
  createdAt: bsonDate,
  email: import_zod61.z.string(),
  emails: import_zod61.z.array(import_zod61.z.strictObject({
    templateId: import_zod61.z.string(),
    subject: import_zod61.z.string(),
    sentAt: import_zod61.z.string()
  })).optional(),
  event: import_zod61.z.string(),
  name: import_zod61.z.string(),
  paidAt: bsonDate.nullable().optional(),
  paymentMethod: import_zod61.z.string(),
  paymentStatus: import_zod61.z.string(),
  phone: import_zod61.z.string().nullable(),
  requestToken: import_zod61.z.string(),
  waiverSignature: import_zod61.z.string(),
  waiverSignedAt: import_zod61.z.string(),
  requests: import_zod61.z.array(import_zod61.z.strictObject({
    text: import_zod61.z.string(),
    danceId: import_zod61.z.string().nullable()
  })).optional(),
  updatedAt: bsonDate.optional(),
  catering: import_zod61.z.boolean().optional(),
  stripeSessionId: import_zod61.z.null().optional(),
  addOns: import_zod61.z.array(import_zod61.z.string()).optional(),
  // declared in src/contract/declared-fields.ts
  amountCents: import_zod61.z.number().int().nonnegative().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-events/events.ts
var import_zod62 = require("zod");
var LdcoEventsEventsSchema = import_zod62.z.strictObject({
  _id: objectId,
  slug: import_zod62.z.string(),
  active: import_zod62.z.boolean(),
  createdAt: bsonDate,
  shortTitle: import_zod62.z.string(),
  title: import_zod62.z.string(),
  // When and where are this special event's (decision 24); the old date / time / venue text was removed by 0019.
  lessonEventId: import_zod62.z.string(),
  // declared in src/contract/declared-fields.ts
  guaranteedList: import_zod62.z.array(import_zod62.z.strictObject({ key: import_zod62.z.string(), danceId: import_zod62.z.string().nullable(), displayName: import_zod62.z.string(), count: import_zod62.z.number(), requestors: import_zod62.z.array(import_zod62.z.string()), difficulty: import_zod62.z.string().nullable(), songName: import_zod62.z.string().nullable(), songArtist: import_zod62.z.string().nullable(), durationMs: import_zod62.z.number().nullable(), weightedScore: import_zod62.z.number().optional() })).nullable().optional(),
  // declared in src/contract/declared-fields.ts
  playlistFinalized: import_zod62.z.boolean().optional(),
  // declared in src/contract/declared-fields.ts
  series: import_zod62.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  description: import_zod62.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  priceCents: import_zod62.z.number().int().nonnegative().optional(),
  // declared in src/contract/declared-fields.ts
  addOns: import_zod62.z.array(import_zod62.z.strictObject({ id: import_zod62.z.string(), name: import_zod62.z.string(), priceCents: import_zod62.z.number().int().nonnegative(), description: import_zod62.z.string().optional() })).optional(),
  // declared in src/contract/declared-fields.ts
  salesEnd: bsonDate.optional(),
  // declared in src/contract/declared-fields.ts
  onWebsite: import_zod62.z.boolean().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-lessons/event_instructor_requests.ts
var import_zod63 = require("zod");
var LdcoLessonsEventInstructorRequestsSchema = import_zod63.z.looseObject({ _id: import_zod63.z.union([import_zod63.z.string(), objectId]) });

// src/contract/collections/ldco-lessons/event_instructors.ts
var import_zod64 = require("zod");
var LdcoLessonsEventInstructorsSchema = import_zod64.z.strictObject({
  _id: import_zod64.z.string(),
  instructorId: import_zod64.z.string(),
  eventTypeId: import_zod64.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  eventId: import_zod64.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  createdAt: bsonDate,
  role: import_zod64.z.string()
});

// src/contract/collections/ldco-lessons/event_templates.ts
var import_zod65 = require("zod");
var LdcoLessonsEventTemplatesSchema = import_zod65.z.strictObject({
  _id: import_zod65.z.string(),
  createdAt: bsonDate,
  eventTypeId: import_zod65.z.string(),
  isDefault: import_zod65.z.boolean(),
  lessons: import_zod65.z.array(import_zod65.z.strictObject({
    time: import_zod65.z.string(),
    dance: import_zod65.z.string().nullable(),
    level: import_zod65.z.string().nullable(),
    link: import_zod65.z.string().nullable()
    // declared in src/contract/declared-fields.ts
  })),
  name: import_zod65.z.string(),
  updatedAt: bsonDate
});

// src/contract/collections/ldco-lessons/event_types.ts
var import_zod66 = require("zod");
var LdcoLessonsEventTypesSchema = import_zod66.z.strictObject({
  _id: import_zod66.z.string(),
  createdAt: bsonDate,
  createdBy: import_zod66.z.string(),
  defaultDurationMinutes: import_zod66.z.number(),
  defaultStartTime: import_zod66.z.string().nullable(),
  isActive: import_zod66.z.boolean(),
  level: import_zod66.z.string(),
  price: import_zod66.z.string(),
  title: import_zod66.z.string(),
  updatedAt: bsonDate,
  venueId: import_zod66.z.string(),
  verifiedAt: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  verifiedBy: import_zod66.z.string().nullable()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-lessons/events.ts
var import_zod67 = require("zod");
var LdcoLessonsEventsSchema = import_zod67.z.strictObject({
  _id: import_zod67.z.string(),
  cancelNote: import_zod67.z.string().nullable(),
  createdAt: bsonDate,
  date: import_zod67.z.string(),
  endAt: bsonDate,
  eventTypeId: import_zod67.z.string().nullable().optional(),
  // declared in src/contract/declared-fields.ts
  isCancelled: import_zod67.z.boolean(),
  lessons: import_zod67.z.array(import_zod67.z.strictObject({
    _id: import_zod67.z.string(),
    startAt: bsonDate,
    dance: import_zod67.z.string().nullable(),
    danceId: import_zod67.z.string().nullable(),
    level: import_zod67.z.string().nullable(),
    link: import_zod67.z.string().nullable(),
    committed: import_zod67.z.boolean(),
    skipped: import_zod67.z.boolean()
  })),
  specialNote: import_zod67.z.string().nullable(),
  startAt: bsonDate,
  substitute: import_zod67.z.string().nullable(),
  substituteInstructorId: import_zod67.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  timeZone: import_zod67.z.string(),
  updatedAt: bsonDate,
  verifiedAt: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  verifiedBy: import_zod67.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  title: import_zod67.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  venueId: import_zod67.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  createdBy: import_zod67.z.string().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-lessons/frequencies.ts
var import_zod68 = require("zod");
var LdcoLessonsFrequenciesSchema = import_zod68.z.strictObject({
  _id: import_zod68.z.string(),
  byDay: import_zod68.z.array(import_zod68.z.string()).optional(),
  createdAt: bsonDate,
  durationMinutes: import_zod68.z.number(),
  eventTypeId: import_zod68.z.string(),
  isActive: import_zod68.z.boolean().optional(),
  kind: import_zod68.z.string(),
  startDate: import_zod68.z.string().optional(),
  startTime: import_zod68.z.string(),
  updatedAt: bsonDate,
  endDate: import_zod68.z.string().optional(),
  nth: import_zod68.z.number().optional(),
  weekday: import_zod68.z.string().optional()
});

// src/contract/collections/ldco-lessons/lessons.ts
var import_zod69 = require("zod");
var LdcoLessonsLessonsSchema = import_zod69.z.strictObject({
  _id: import_zod69.z.string(),
  danceId: import_zod69.z.string().optional(),
  date: bsonDate,
  eventId: import_zod69.z.string().nullable(),
  instructorId: import_zod69.z.string(),
  lessonId: import_zod69.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  venue: import_zod69.z.string(),
  venueId: import_zod69.z.string(),
  danceName: import_zod69.z.string().optional()
});

// src/contract/collections/ldco-lessons/instructor_settings.ts
var import_zod70 = require("zod");
var LdcoLessonsInstructorSettingsSchema = import_zod70.z.strictObject({
  _id: import_zod70.z.string(),
  // declared in src/contract/declared-fields.ts
  displayName: import_zod70.z.string(),
  // declared in src/contract/declared-fields.ts
  contactEmail: import_zod70.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  signature: import_zod70.z.string(),
  // declared in src/contract/declared-fields.ts
  website: import_zod70.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  timeZone: import_zod70.z.string(),
  // declared in src/contract/declared-fields.ts
  updatedAt: bsonDate,
  // declared in src/contract/declared-fields.ts
  updatedBy: import_zod70.z.string()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-reviews/choreographers.ts
var import_zod71 = require("zod");
var LdcoReviewsChoreographersSchema = import_zod71.z.looseObject({ _id: import_zod71.z.union([import_zod71.z.string(), objectId]) });

// src/contract/collections/ldco-reviews/dances.ts
var import_zod72 = require("zod");
var LdcoReviewsDancesSchema = import_zod72.z.strictObject({
  _id: import_zod72.z.string(),
  // declared in src/contract/declared-fields.ts
  danceName: import_zod72.z.string(),
  // declared in src/contract/declared-fields.ts
  choreographers: import_zod72.z.array(import_zod72.z.string()),
  // declared in src/contract/declared-fields.ts
  difficulty: import_zod72.z.string(),
  // declared in src/contract/declared-fields.ts
  stepsheet: import_zod72.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  stepsheetUrls: import_zod72.z.array(import_zod72.z.string()).optional(),
  // declared in src/contract/declared-fields.ts
  primaryTrack: import_zod72.z.string(),
  // declared in src/contract/declared-fields.ts
  tracks: import_zod72.z.array(import_zod72.z.string()),
  // declared in src/contract/declared-fields.ts
  songArtists: import_zod72.z.array(import_zod72.z.strictObject({ song: import_zod72.z.string(), artist: import_zod72.z.string() })).optional(),
  // declared in src/contract/declared-fields.ts
  reviewKind: import_zod72.z.enum(["unpublished"]).optional(),
  // declared in src/contract/declared-fields.ts
  unresolvedChoreographers: import_zod72.z.array(import_zod72.z.string()).optional(),
  // declared in src/contract/declared-fields.ts
  sourceEvent: import_zod72.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  createdBy: import_zod72.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  createdAt: bsonDate.optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-reviews/instructor_venues.ts
var import_zod73 = require("zod");
var LdcoReviewsInstructorVenuesSchema = import_zod73.z.strictObject({
  _id: import_zod73.z.string(),
  // declared in src/contract/declared-fields.ts
  instructorId: import_zod73.z.string(),
  // declared in src/contract/declared-fields.ts
  venueId: import_zod73.z.string(),
  // declared in src/contract/declared-fields.ts
  createdAt: bsonDate,
  // declared in src/contract/declared-fields.ts
  updatedAt: bsonDate
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-reviews/instructors.ts
var import_zod74 = require("zod");
var LdcoReviewsInstructorsSchema = import_zod74.z.strictObject({
  _id: import_zod74.z.string(),
  // declared in src/contract/declared-fields.ts
  name: import_zod74.z.string(),
  // declared in src/contract/declared-fields.ts
  bio: import_zod74.z.string(),
  // declared in src/contract/declared-fields.ts
  image: import_zod74.z.string(),
  // declared in src/contract/declared-fields.ts
  userId: import_zod74.z.string(),
  // declared in src/contract/declared-fields.ts
  createdAt: bsonDate,
  // declared in src/contract/declared-fields.ts
  updatedAt: bsonDate
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-reviews/join_choreographer_appeals.ts
var import_zod75 = require("zod");
var LdcoReviewsJoinChoreographerAppealsSchema = import_zod75.z.looseObject({ _id: import_zod75.z.union([import_zod75.z.string(), objectId]) });

// src/contract/collections/ldco-reviews/lessons.ts
var import_zod76 = require("zod");
var LdcoReviewsLessonsSchema = import_zod76.z.strictObject({
  _id: objectId,
  lessonday: import_zod76.z.string(),
  lessonstart: import_zod76.z.string(),
  instructors: import_zod76.z.array(import_zod76.z.string()),
  duration: import_zod76.z.string(),
  lessoncost: import_zod76.z.string(),
  notes: import_zod76.z.string(),
  difficulty: import_zod76.z.string(),
  venueid: import_zod76.z.string()
});

// src/contract/collections/ldco-reviews/reports.ts
var import_zod77 = require("zod");
var LdcoReviewsReportsSchema = import_zod77.z.looseObject({ _id: import_zod77.z.union([import_zod77.z.string(), objectId]) });

// src/contract/collections/ldco-reviews/tracks.ts
var import_zod78 = require("zod");
var LdcoReviewsTracksSchema = import_zod78.z.looseObject({ _id: import_zod78.z.union([import_zod78.z.string(), objectId]) });

// src/contract/collections/ldco-reviews/venue_users.ts
var import_zod79 = require("zod");
var LdcoReviewsVenueUsersSchema = import_zod79.z.strictObject({
  _id: import_zod79.z.string(),
  userId: import_zod79.z.string(),
  venueId: import_zod79.z.string(),
  createdAt: bsonDate,
  requestedBy: import_zod79.z.string()
});

// src/contract/collections/ldco-reviews/venues.ts
var import_zod80 = require("zod");
var LdcoReviewsVenuesSchema = import_zod80.z.strictObject({
  _id: import_zod80.z.string(),
  venuename: import_zod80.z.string(),
  venueaddress: import_zod80.z.string(),
  geolocation: import_zod80.z.array(import_zod80.z.number()),
  phone: import_zod80.z.string(),
  website: import_zod80.z.string(),
  contactName: import_zod80.z.string(),
  contactEmail: import_zod80.z.string(),
  contactPhone: import_zod80.z.string(),
  createdAt: bsonDate,
  timeZone: import_zod80.z.string(),
  verifiedAt: import_zod80.z.null(),
  verifiedBy: import_zod80.z.null(),
  submittedBy: import_zod80.z.string().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/ldco-reviews/verify_user_instructor.ts
var import_zod81 = require("zod");
var LdcoReviewsVerifyUserInstructorSchema = import_zod81.z.strictObject({
  _id: import_zod81.z.union([import_zod81.z.string(), objectId]),
  // declared in src/contract/declared-fields.ts
  userId: import_zod81.z.string(),
  instructorId: import_zod81.z.string(),
  createdAt: bsonDate,
  resolved: import_zod81.z.boolean(),
  resolution: import_zod81.z.enum(["approve", "deny"]).optional(),
  // declared in src/contract/declared-fields.ts
  resolvedAt: bsonDate.optional(),
  // declared in src/contract/declared-fields.ts
  resolvedBy: import_zod81.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  kind: import_zod81.z.enum(["claim", "new-profile"]).optional(),
  // declared in src/contract/declared-fields.ts
  provisionalInstructorId: import_zod81.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  requestedName: import_zod81.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  note: import_zod81.z.string().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/linedance/choreographer_pair_reviews.ts
var import_zod82 = require("zod");
var LinedanceChoreographerPairReviewsSchema = import_zod82.z.looseObject({ _id: import_zod82.z.union([import_zod82.z.string(), objectId]) });

// src/contract/collections/linedance/choreographers.ts
var import_zod83 = require("zod");
var LinedanceChoreographersSchema = import_zod83.z.strictObject({
  _id: import_zod83.z.string(),
  name: import_zod83.z.string(),
  nameKey: import_zod83.z.string(),
  aliases: import_zod83.z.array(import_zod83.z.string()),
  countries: import_zod83.z.array(import_zod83.z.string()),
  nameWords: import_zod83.z.array(import_zod83.z.string()).optional(),
  // declared in src/contract/declared-fields.ts
  ldcoIds: import_zod83.z.array(import_zod83.z.string()).optional(),
  mergedAt: bsonDate.optional(),
  mergedInto: import_zod83.z.string().optional(),
  splitInto: import_zod83.z.array(import_zod83.z.string()).optional()
});

// src/contract/collections/linedance/dance_merge_undos.ts
var import_zod84 = require("zod");
var LinedanceDanceMergeUndosSchema = import_zod84.z.looseObject({ _id: import_zod84.z.union([import_zod84.z.string(), objectId]) });

// src/contract/collections/linedance/dance_merges.ts
var import_zod85 = require("zod");
var LinedanceDanceMergesSchema = import_zod85.z.strictObject({
  _id: import_zod85.z.string(),
  into: import_zod85.z.string(),
  rule: import_zod85.z.string(),
  doc: import_zod85.z.record(import_zod85.z.string(), import_zod85.z.unknown()),
  // declared in src/contract/declared-fields.ts
  at: bsonDate,
  by: import_zod85.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  candidateId: import_zod85.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  gained: import_zod85.z.strictObject({ stepsheets: import_zod85.z.array(import_zod85.z.string()), ids: import_zod85.z.array(import_zod85.z.string()), filled: import_zod85.z.record(import_zod85.z.string(), import_zod85.z.unknown()), before: import_zod85.z.record(import_zod85.z.string(), import_zod85.z.unknown()) }).optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/linedance/dances.ts
var import_zod86 = require("zod");
var LinedanceDancesSchema = import_zod86.z.strictObject({
  _id: import_zod86.z.string(),
  danceName: import_zod86.z.string(),
  nameKey: import_zod86.z.string(),
  count: import_zod86.z.number().nullable(),
  wall: import_zod86.z.number().nullable(),
  levels: import_zod86.z.array(import_zod86.z.string()),
  levelQualifier: import_zod86.z.enum(["easy", "high", "low"]).nullable(),
  // declared in src/contract/declared-fields.ts
  phrased: import_zod86.z.boolean(),
  danceType: import_zod86.z.enum(["line", "partner", "contra", "circle", "chair"]),
  // declared in src/contract/declared-fields.ts
  levelRaw: import_zod86.z.string().nullable(),
  choreographerIds: import_zod86.z.array(import_zod86.z.string()),
  credit: import_zod86.z.string().nullable(),
  songArtists: import_zod86.z.array(import_zod86.z.strictObject({
    song: import_zod86.z.string(),
    artist: import_zod86.z.string()
  })),
  musicRaw: import_zod86.z.string().nullable(),
  bpm: import_zod86.z.number().nullable().optional(),
  introCounts: import_zod86.z.number().nullable().optional(),
  hasTags: import_zod86.z.boolean().nullable().optional(),
  hasRestarts: import_zod86.z.boolean().nullable().optional(),
  hasBridge: import_zod86.z.boolean().nullable().optional(),
  choreographedIn: import_zod86.z.string().nullable().optional(),
  published: import_zod86.z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/).nullable(),
  // declared in src/contract/declared-fields.ts
  publishedSource: import_zod86.z.enum(["feed", "feed-archive", "sync-time", "id-estimate", "id-neighbours"]).nullable(),
  // declared in src/contract/declared-fields.ts
  stepsheets: import_zod86.z.array(import_zod86.z.strictObject({
    url: import_zod86.z.string(),
    lang: import_zod86.z.string().nullable(),
    title: import_zod86.z.string().optional()
  })),
  tracks: import_zod86.z.array(import_zod86.z.strictObject({ trackId: import_zod86.z.string(), versionNote: import_zod86.z.string().optional(), recordingId: import_zod86.z.string().optional() })).optional(),
  // declared in src/contract/declared-fields.ts
  notStated: import_zod86.z.array(import_zod86.z.string()).optional(),
  publishedBy: import_zod86.z.string().optional(),
  rank: import_zod86.z.number().optional(),
  // declared in src/contract/declared-fields.ts
  rankSignals: import_zod86.z.strictObject({ usage: import_zod86.z.number(), views: import_zod86.z.number(), languages: import_zod86.z.number(), recency: import_zod86.z.number(), gaps: import_zod86.z.number() }).optional(),
  // declared in src/contract/declared-fields.ts
  nameWords: import_zod86.z.array(import_zod86.z.string()).optional(),
  // declared in src/contract/declared-fields.ts
  dateKey: import_zod86.z.string().nullable().optional(),
  year: import_zod86.z.number().nullable().optional(),
  yearFrom: import_zod86.z.enum(["choreographed", "published"]).nullable().optional(),
  // declared in src/contract/declared-fields.ts
  editedAt: bsonDate.optional(),
  editedBy: import_zod86.z.string().optional(),
  editedFields: import_zod86.z.array(import_zod86.z.string()).optional(),
  mergedFrom: import_zod86.z.array(import_zod86.z.string()).optional(),
  ldcoIds: import_zod86.z.array(import_zod86.z.string()).optional(),
  unpublished: import_zod86.z.boolean().optional(),
  unpublishedSource: import_zod86.z.strictObject({
    event: import_zod86.z.string(),
    createdBy: import_zod86.z.string(),
    createdAt: bsonDate
  }).optional(),
  addedFrom: import_zod86.z.strictObject({
    pendingDanceId: import_zod86.z.string(),
    submittedByUserId: import_zod86.z.string(),
    submittedAt: bsonDate
  }).optional(),
  createdAt: bsonDate.optional()
});

// src/contract/collections/linedance/levels.ts
var import_zod87 = require("zod");
var LinedanceLevelsSchema = import_zod87.z.strictObject({
  _id: import_zod87.z.string(),
  name: import_zod87.z.string(),
  rank: import_zod87.z.number(),
  aliases: import_zod87.z.array(import_zod87.z.string())
});

// src/contract/collections/linedance/merge_candidates.ts
var import_zod88 = require("zod");
var LinedanceMergeCandidatesSchema = import_zod88.z.strictObject({
  _id: import_zod88.z.string(),
  danceIds: import_zod88.z.array(import_zod88.z.string()),
  reason: import_zod88.z.string(),
  confidence: import_zod88.z.null(),
  status: import_zod88.z.string(),
  resolvedAt: bsonDate.optional(),
  resolvedBy: import_zod88.z.string().optional()
});

// src/contract/collections/linedance/recordings.ts
var import_zod89 = require("zod");
var LinedanceRecordingsSchema = import_zod89.z.strictObject({
  _id: import_zod89.z.string(),
  artist: import_zod89.z.string(),
  createdAt: bsonDate,
  disambiguation: import_zod89.z.string(),
  durationMs: import_zod89.z.number().nullable(),
  fetchedAt: bsonDate,
  isrcs: import_zod89.z.array(import_zod89.z.string()),
  releaseCount: import_zod89.z.number(),
  source: import_zod89.z.string(),
  sourceId: import_zod89.z.string(),
  title: import_zod89.z.string(),
  version: import_zod89.z.string(),
  year: import_zod89.z.number().nullable()
});

// src/contract/collections/linedance/track_aliases.ts
var import_zod90 = require("zod");
var LinedanceTrackAliasesSchema = import_zod90.z.strictObject({
  _id: import_zod90.z.string(),
  createdAt: bsonDate,
  source: import_zod90.z.string(),
  trackId: import_zod90.z.string()
});

// src/contract/collections/linedance/track_links.ts
var import_zod91 = require("zod");
var LinedanceTrackLinksSchema = import_zod91.z.strictObject({
  _id: import_zod91.z.string(),
  checkedAt: bsonDate.nullable(),
  // declared in src/contract/declared-fields.ts
  confidence: import_zod91.z.enum(["high", "probable"]),
  // declared in src/contract/declared-fields.ts
  createdAt: bsonDate,
  matchedBy: import_zod91.z.string(),
  provider: import_zod91.z.enum(["spotify", "apple"]),
  // declared in src/contract/declared-fields.ts
  providerId: import_zod91.z.string(),
  recordingId: import_zod91.z.string().nullable(),
  source: import_zod91.z.string(),
  trackId: import_zod91.z.string(),
  updatedAt: bsonDate,
  url: import_zod91.z.string(),
  confirmedBy: import_zod91.z.array(import_zod91.z.string()).optional(),
  kind: import_zod91.z.string().optional(),
  rank: import_zod91.z.number().optional(),
  movedFrom: import_zod91.z.string().optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/linedance/track_merge_candidates.ts
var import_zod92 = require("zod");
var LinedanceTrackMergeCandidatesSchema = import_zod92.z.strictObject({
  _id: import_zod92.z.string(),
  createdAt: bsonDate,
  reason: import_zod92.z.string(),
  status: import_zod92.z.string(),
  trackIds: import_zod92.z.array(import_zod92.z.string()),
  updatedAt: bsonDate
});

// src/contract/collections/linedance/track_merge_undos.ts
var import_zod93 = require("zod");
var LinedanceTrackMergeUndosSchema = import_zod93.z.looseObject({ _id: import_zod93.z.union([import_zod93.z.string(), objectId]) });

// src/contract/collections/linedance/track_merges.ts
var import_zod94 = require("zod");
var LinedanceTrackMergesSchema = import_zod94.z.strictObject({
  _id: import_zod94.z.string(),
  at: bsonDate,
  into: import_zod94.z.string(),
  key: import_zod94.z.string().nullable(),
  // declared in src/contract/declared-fields.ts
  reason: import_zod94.z.string(),
  by: import_zod94.z.string().optional(),
  // declared in src/contract/declared-fields.ts
  movedDances: import_zod94.z.array(import_zod94.z.string()).optional()
  // declared in src/contract/declared-fields.ts
});

// src/contract/collections/linedance/tracks.ts
var import_zod95 = require("zod");
var LinedanceTracksSchema = import_zod95.z.strictObject({
  _id: import_zod95.z.string(),
  artist: import_zod95.z.string(),
  createdAt: bsonDate,
  danceCount: import_zod95.z.number().optional(),
  key: import_zod95.z.string(),
  matchStatus: import_zod95.z.string().optional(),
  recordingConfidence: import_zod95.z.string().optional(),
  recordingId: import_zod95.z.string().nullable().optional(),
  songMatch: import_zod95.z.string().nullable().optional(),
  title: import_zod95.z.string(),
  updatedAt: bsonDate,
  versions: import_zod95.z.array(import_zod95.z.string()).optional(),
  mergedInto: import_zod95.z.string().optional()
});

// src/contract/collections/music_catalog/tracks.ts
var import_zod96 = require("zod");
var MusicCatalogTracksSchema = import_zod96.z.strictObject({
  _id: import_zod96.z.string(),
  artist: import_zod96.z.string(),
  createdAt: bsonDate,
  disambiguation: import_zod96.z.string(),
  durationMs: import_zod96.z.number().nullable(),
  isrcs: import_zod96.z.array(import_zod96.z.string()),
  nArtist: import_zod96.z.string(),
  nTitle: import_zod96.z.string(),
  rank: import_zod96.z.number(),
  rankedAt: bsonDate.optional(),
  source: import_zod96.z.string(),
  sourceId: import_zod96.z.string(),
  title: import_zod96.z.string(),
  updatedAt: bsonDate,
  variantKey: import_zod96.z.string(),
  words: import_zod96.z.array(import_zod96.z.string()),
  year: import_zod96.z.number().nullable()
});

// src/contract/collections/index.ts
var collections2 = {
  "bld.event_templates": { database: "bld", name: "event_templates", schema: BldEventTemplatesSchema },
  "bld.event_types": { database: "bld", name: "event_types", schema: BldEventTypesSchema },
  "bld.events": { database: "bld", name: "events", schema: BldEventsSchema },
  "bld.frequencies": { database: "bld", name: "frequencies", schema: BldFrequenciesSchema },
  "bld.lessons": { database: "bld", name: "lessons", schema: BldLessonsSchema },
  "copperknob_alert.processed_items": { database: "copperknob_alert", name: "processed_items", schema: CopperknobAlertProcessedItemsSchema },
  "copperknob_alert.sync_metadata": { database: "copperknob_alert", name: "sync_metadata", schema: CopperknobAlertSyncMetadataSchema },
  "copperknob_alert.watch_rules": { database: "copperknob_alert", name: "watch_rules", schema: CopperknobAlertWatchRulesSchema },
  "djfeed.attendee_notifications": { database: "djfeed", name: "attendee_notifications", schema: DjfeedAttendeeNotificationsSchema },
  "djfeed.beat_balances": { database: "djfeed", name: "beat_balances", schema: DjfeedBeatBalancesSchema },
  "djfeed.beat_transactions": { database: "djfeed", name: "beat_transactions", schema: DjfeedBeatTransactionsSchema },
  "djfeed.dancer_favorite_songs": { database: "djfeed", name: "dancer_favorite_songs", schema: DjfeedDancerFavoriteSongsSchema },
  "djfeed.dj_direct_messages": { database: "djfeed", name: "dj_direct_messages", schema: DjfeedDjDirectMessagesSchema },
  "djfeed.dj_messages": { database: "djfeed", name: "dj_messages", schema: DjfeedDjMessagesSchema },
  "djfeed.dj_notifications": { database: "djfeed", name: "dj_notifications", schema: DjfeedDjNotificationsSchema },
  "djfeed.dj_profiles": { database: "djfeed", name: "dj_profiles", schema: DjfeedDjProfilesSchema },
  "djfeed.dj_requester_nicknames": { database: "djfeed", name: "dj_requester_nicknames", schema: DjfeedDjRequesterNicknamesSchema },
  "djfeed.dj_requests": { database: "djfeed", name: "dj_requests", schema: DjfeedDjRequestsSchema },
  "djfeed.dj_sessions": { database: "djfeed", name: "dj_sessions", schema: DjfeedDjSessionsSchema },
  "djfeed.dj_wallet_locks": { database: "djfeed", name: "dj_wallet_locks", schema: DjfeedDjWalletLocksSchema },
  "djfeed.dj_wallet_transactions": { database: "djfeed", name: "dj_wallet_transactions", schema: DjfeedDjWalletTransactionsSchema },
  "djfeed.feed_lessons": { database: "djfeed", name: "feed_lessons", schema: DjfeedFeedLessonsSchema },
  "djfeed.free_access": { database: "djfeed", name: "free_access", schema: DjfeedFreeAccessSchema },
  "djfeed.host_dancers": { database: "djfeed", name: "host_dancers", schema: DjfeedHostDancersSchema },
  "djfeed.lesson_checks": { database: "djfeed", name: "lesson_checks", schema: DjfeedLessonChecksSchema },
  "djfeed.requester_history": { database: "djfeed", name: "requester_history", schema: DjfeedRequesterHistorySchema },
  "djfeed.session_attendance": { database: "djfeed", name: "session_attendance", schema: DjfeedSessionAttendanceSchema },
  "djfeed.session_reports": { database: "djfeed", name: "session_reports", schema: DjfeedSessionReportsSchema },
  "djfeed.session_transactions": { database: "djfeed", name: "session_transactions", schema: DjfeedSessionTransactionsSchema },
  "djfeed.stripe_events": { database: "djfeed", name: "stripe_events", schema: DjfeedStripeEventsSchema },
  "ldco.choreographers": { database: "ldco", name: "choreographers", schema: LdcoChoreographersSchema },
  "ldco.dance_collections": { database: "ldco", name: "dance_collections", schema: LdcoDanceCollectionsSchema },
  "ldco.dance_tracks": { database: "ldco", name: "dance_tracks", schema: LdcoDanceTracksSchema },
  "ldco.dances": { database: "ldco", name: "dances", schema: LdcoDancesSchema },
  "ldco.events": { database: "ldco", name: "events", schema: LdcoEventsSchema },
  "ldco.friend_requests": { database: "ldco", name: "friend_requests", schema: LdcoFriendRequestsSchema },
  "ldco.instructor_venues": { database: "ldco", name: "instructor_venues", schema: LdcoInstructorVenuesSchema },
  "ldco.instructors": { database: "ldco", name: "instructors", schema: LdcoInstructorsSchema },
  "ldco.lessons": { database: "ldco", name: "lessons", schema: LdcoLessonsSchema },
  "ldco.login_events": { database: "ldco", name: "login_events", schema: LdcoLoginEventsSchema },
  "ldco.oauth_auth_codes": { database: "ldco", name: "oauth_auth_codes", schema: LdcoOauthAuthCodesSchema },
  "ldco.pending_dances": { database: "ldco", name: "pending_dances", schema: LdcoPendingDancesSchema },
  "ldco.tracks": { database: "ldco", name: "tracks", schema: LdcoTracksSchema },
  "ldco.user_favorite_dances": { database: "ldco", name: "user_favorite_dances", schema: LdcoUserFavoriteDancesSchema },
  "ldco.user_flagged_dances": { database: "ldco", name: "user_flagged_dances", schema: LdcoUserFlaggedDancesSchema },
  "ldco.user_follow_collections": { database: "ldco", name: "user_follow_collections", schema: LdcoUserFollowCollectionsSchema },
  "ldco.user_follows": { database: "ldco", name: "user_follows", schema: LdcoUserFollowsSchema },
  "ldco.user_friends": { database: "ldco", name: "user_friends", schema: LdcoUserFriendsSchema },
  "ldco.user_known_dances": { database: "ldco", name: "user_known_dances", schema: LdcoUserKnownDancesSchema },
  "ldco.user_lessons": { database: "ldco", name: "user_lessons", schema: LdcoUserLessonsSchema },
  "ldco.user_refresh_dances": { database: "ldco", name: "user_refresh_dances", schema: LdcoUserRefreshDancesSchema },
  "ldco.user_venues": { database: "ldco", name: "user_venues", schema: LdcoUserVenuesSchema },
  "ldco.users": { database: "ldco", name: "users", schema: LdcoUsersSchema },
  "ldco.user_roles": { database: "ldco", name: "user_roles", schema: LdcoUserRolesSchema },
  "ldco.subscriptions": { database: "ldco", name: "subscriptions", schema: LdcoSubscriptionsSchema },
  "ldco.stripe_events": { database: "ldco", name: "stripe_events", schema: LdcoStripeEventsSchema },
  "ldco.venue_checkins": { database: "ldco", name: "venue_checkins", schema: LdcoVenueCheckinsSchema },
  "ldco.venue_users": { database: "ldco", name: "venue_users", schema: LdcoVenueUsersSchema },
  "ldco.venues": { database: "ldco", name: "venues", schema: LdcoVenuesSchema },
  "ldco-events.event_registrations": { database: "ldco-events", name: "event_registrations", schema: LdcoEventsEventRegistrationsSchema },
  "ldco-events.events": { database: "ldco-events", name: "events", schema: LdcoEventsEventsSchema },
  "ldco-lessons.event_instructor_requests": { database: "ldco-lessons", name: "event_instructor_requests", schema: LdcoLessonsEventInstructorRequestsSchema },
  "ldco-lessons.event_instructors": { database: "ldco-lessons", name: "event_instructors", schema: LdcoLessonsEventInstructorsSchema },
  "ldco-lessons.event_templates": { database: "ldco-lessons", name: "event_templates", schema: LdcoLessonsEventTemplatesSchema },
  "ldco-lessons.event_types": { database: "ldco-lessons", name: "event_types", schema: LdcoLessonsEventTypesSchema },
  "ldco-lessons.events": { database: "ldco-lessons", name: "events", schema: LdcoLessonsEventsSchema },
  "ldco-lessons.frequencies": { database: "ldco-lessons", name: "frequencies", schema: LdcoLessonsFrequenciesSchema },
  "ldco-lessons.lessons": { database: "ldco-lessons", name: "lessons", schema: LdcoLessonsLessonsSchema },
  "ldco-lessons.instructor_settings": { database: "ldco-lessons", name: "instructor_settings", schema: LdcoLessonsInstructorSettingsSchema },
  "ldco-reviews.choreographers": { database: "ldco-reviews", name: "choreographers", schema: LdcoReviewsChoreographersSchema },
  "ldco-reviews.dances": { database: "ldco-reviews", name: "dances", schema: LdcoReviewsDancesSchema },
  "ldco-reviews.instructor_venues": { database: "ldco-reviews", name: "instructor_venues", schema: LdcoReviewsInstructorVenuesSchema },
  "ldco-reviews.instructors": { database: "ldco-reviews", name: "instructors", schema: LdcoReviewsInstructorsSchema },
  "ldco-reviews.join_choreographer_appeals": { database: "ldco-reviews", name: "join_choreographer_appeals", schema: LdcoReviewsJoinChoreographerAppealsSchema },
  "ldco-reviews.lessons": { database: "ldco-reviews", name: "lessons", schema: LdcoReviewsLessonsSchema },
  "ldco-reviews.reports": { database: "ldco-reviews", name: "reports", schema: LdcoReviewsReportsSchema },
  "ldco-reviews.tracks": { database: "ldco-reviews", name: "tracks", schema: LdcoReviewsTracksSchema },
  "ldco-reviews.venue_users": { database: "ldco-reviews", name: "venue_users", schema: LdcoReviewsVenueUsersSchema },
  "ldco-reviews.venues": { database: "ldco-reviews", name: "venues", schema: LdcoReviewsVenuesSchema },
  "ldco-reviews.verify_user_instructor": { database: "ldco-reviews", name: "verify_user_instructor", schema: LdcoReviewsVerifyUserInstructorSchema },
  "linedance.choreographer_pair_reviews": { database: "linedance", name: "choreographer_pair_reviews", schema: LinedanceChoreographerPairReviewsSchema },
  "linedance.choreographers": { database: "linedance", name: "choreographers", schema: LinedanceChoreographersSchema },
  "linedance.dance_merge_undos": { database: "linedance", name: "dance_merge_undos", schema: LinedanceDanceMergeUndosSchema },
  "linedance.dance_merges": { database: "linedance", name: "dance_merges", schema: LinedanceDanceMergesSchema },
  "linedance.dances": { database: "linedance", name: "dances", schema: LinedanceDancesSchema },
  "linedance.levels": { database: "linedance", name: "levels", schema: LinedanceLevelsSchema },
  "linedance.merge_candidates": { database: "linedance", name: "merge_candidates", schema: LinedanceMergeCandidatesSchema },
  "linedance.recordings": { database: "linedance", name: "recordings", schema: LinedanceRecordingsSchema },
  "linedance.track_aliases": { database: "linedance", name: "track_aliases", schema: LinedanceTrackAliasesSchema },
  "linedance.track_links": { database: "linedance", name: "track_links", schema: LinedanceTrackLinksSchema },
  "linedance.track_merge_candidates": { database: "linedance", name: "track_merge_candidates", schema: LinedanceTrackMergeCandidatesSchema },
  "linedance.track_merge_undos": { database: "linedance", name: "track_merge_undos", schema: LinedanceTrackMergeUndosSchema },
  "linedance.track_merges": { database: "linedance", name: "track_merges", schema: LinedanceTrackMergesSchema },
  "linedance.tracks": { database: "linedance", name: "tracks", schema: LinedanceTracksSchema },
  "music_catalog.tracks": { database: "music_catalog", name: "tracks", schema: MusicCatalogTracksSchema }
};

// src/contract/scope.ts
function inScope(key, scope) {
  const [database] = key.split(".", 1);
  return scope.some((entry) => entry === "*" || entry === key || entry === `${database}.*`);
}
function unmatchedEntries(scope, keys) {
  return scope.filter((entry) => !keys.some((key) => inScope(key, [entry])));
}
function scopeFromPackageJson(pkg) {
  const uses = pkg?.ldco?.uses;
  if (uses === void 0) return void 0;
  if (!Array.isArray(uses) || !uses.every((u) => typeof u === "string" && u.length > 0)) {
    throw new Error('"ldco.uses" in package.json must be a list of strings like "djfeed.*" or "ldco.dances".');
  }
  return uses;
}

// src/catalogue/keys.ts
var keyOf = (s) => String(s ?? "").normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/&/g, " and ").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function nameKeyOf(name) {
  const latin = String(name ?? "").replace(
    /[([]([^)\]]*)[)\]]/g,
    (all, inner) => /[^\p{Script=Latin}\p{N}\p{P}\p{S}\p{Z}]/u.test(inner) ? " " : all
  );
  return keyOf(latin) || keyOf(name);
}
var nameWordsOf = (nameKey) => [...new Set(String(nameKey ?? "").split(" ").filter(Boolean))];

// src/catalogue/resolve.ts
var byAnyId = (ids) => ({ $or: [{ _id: { $in: ids } }, { ldcoIds: { $in: ids } }] });
function matchIds(ids, docs) {
  const own = new Map(docs.map((d) => [String(d._id), d]));
  const old = /* @__PURE__ */ new Map();
  for (const d of docs) for (const x of d.ldcoIds ?? []) if (!old.has(String(x))) old.set(String(x), d);
  return new Map(ids.map((id) => [id, own.get(id) ?? old.get(id) ?? null]));
}
var unique = (ids) => [...new Set(ids.filter((x) => typeof x === "string" && x))];
async function resolveDances(db, ids, projection) {
  const want = unique(ids);
  if (!want.length) return /* @__PURE__ */ new Map();
  const docs = await db.collection("dances").find(byAnyId(want), projection ? { projection: { ...projection, ldcoIds: 1 } } : {}).toArray();
  return matchIds(want, docs);
}
async function resolveChoreographers(db, ids, projection) {
  const want = unique(ids);
  if (!want.length) return /* @__PURE__ */ new Map();
  const people = db.collection("choreographers");
  const proj = projection ? { projection: { ...projection, ldcoIds: 1, mergedInto: 1 } } : {};
  const out = matchIds(want, await people.find(byAnyId(want), proj).toArray());
  for (let hop = 0; hop < 5; hop++) {
    const next = unique([...out.values()].map((d) => d?.mergedInto ?? "").filter(Boolean));
    if (!next.length) break;
    const kept = new Map((await people.find({ _id: { $in: next } }, proj).toArray()).map((d) => [String(d._id), d]));
    for (const [id, d] of out) if (d?.mergedInto) out.set(id, kept.get(String(d.mergedInto)) ?? null);
  }
  return out;
}

// src/catalogue/search.ts
var SEARCH_PAGE_SIZE = 50;
var TIER_LIMIT = 2e3;
var esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var MATCH_POINTS = { id: 1e3, name: 300, start: 200, word: 150, choreographer: 100, song: 80 };
var LISTED_DANCES = { unpublished: { $ne: true } };
var wordStarts = (w) => ({ $or: [{ nameWords: new RegExp(`^${esc(w)}`) }, { nameWords: null, nameKey: new RegExp(`(^| )${esc(w)}`) }] });
async function searchDances(db, options = {}) {
  const { q: q2 = "", filter = {}, page: rawPage = 0, pageSize = SEARCH_PAGE_SIZE, projection, trace } = options;
  const points = { ...MATCH_POINTS, ...options.matchPoints };
  const dances = db.collection("dances");
  const note = (t) => trace?.push(t);
  const text = q2.trim();
  const page = Math.max(0, Math.floor(rawPage));
  const skip = page * pageSize;
  const sort = { rank: -1, nameKey: 1 };
  let ids = [];
  let total = 0;
  let more = false;
  const kindOf = /* @__PURE__ */ new Map();
  if (!text) {
    note({ label: "count", collection: "dances", kind: "count", filter });
    note({ label: "page by rank", collection: "dances", kind: "find", filter, sort, skip, limit: pageSize, projection: { _id: 1 } });
    const [n, docs2] = await Promise.all([
      dances.countDocuments(filter),
      dances.find(filter, { projection: { _id: 1 } }).sort(sort).skip(skip).limit(pageSize).toArray()
    ]);
    total = n;
    ids = docs2.map((d) => String(d._id));
  } else {
    const kinds = [];
    if (/^https?:\/\//i.test(text)) kinds.push(["id", { "stepsheets.url": text }]);
    else if (/^[0-9a-f]{24}$/i.test(text)) kinds.push(["id", { $or: [{ _id: text }, { ldcoIds: text }] }]);
    else {
      const key = nameKeyOf(text);
      if (key) {
        const words = key.split(" ").filter(Boolean);
        kinds.push(["name", { nameKey: key }]);
        kinds.push(["start", { nameKey: new RegExp(`^${esc(key)}`) }]);
        kinds.push(["word", words.length > 1 ? { $and: words.map(wordStarts) } : wordStarts(key)]);
        const pk = keyOf(text);
        const peopleFilter = { mergedInto: { $exists: false }, ...pk.includes(" ") ? { nameKey: new RegExp(`(^| )${esc(pk)}`), ...wordStarts(pk.split(" ")[0]) } : wordStarts(pk) };
        note({ label: "choreographers named", collection: "choreographers", kind: "find", filter: peopleFilter, limit: 300, projection: { _id: 1 } });
        const people2 = await db.collection("choreographers").find(peopleFilter, { projection: { _id: 1 } }).limit(300).toArray();
        if (people2.length) kinds.push(["choreographer", { choreographerIds: { $in: people2.map((p) => String(p._id)) } }]);
        const trackFilter = { key: new RegExp(`^${esc(pk)}`) };
        note({ label: "songs titled", collection: "tracks", kind: "find", filter: trackFilter, limit: 1e3, projection: { _id: 1 } });
        const tracks = await db.collection("tracks").find(trackFilter, { projection: { _id: 1 } }).limit(1e3).toArray();
        if (tracks.length) kinds.push(["song", { "tracks.trackId": { $in: tracks.map((t) => String(t._id)) } }]);
      }
    }
    const score = /* @__PURE__ */ new Map();
    for (const [kind, match] of kinds) {
      const hint = kind === "name" || kind === "start" ? { nameKey: 1 } : void 0;
      const q22 = { $and: [match, filter] };
      note({ label: `match: ${kind}`, collection: "dances", kind: "find", filter: q22, sort, limit: TIER_LIMIT, projection: { _id: 1, rank: 1 }, hint });
      let cursor = dances.find(q22, { projection: { _id: 1, rank: 1 } });
      if (hint) cursor = cursor.hint(hint);
      const found = await cursor.sort(sort).limit(TIER_LIMIT).toArray();
      if (found.length === TIER_LIMIT) more = true;
      for (const d of found) {
        const id = String(d._id);
        const scored = points[kind] + (d.rank ?? 0);
        if ((score.get(id) ?? -1) < scored) {
          score.set(id, scored);
          kindOf.set(id, kind);
        }
      }
    }
    const ranked = [...score].sort((a, b) => b[1] - a[1]).map(([id]) => id);
    total = ranked.length;
    ids = ranked.slice(skip, skip + pageSize);
  }
  note({ label: "the page's dances", collection: "dances", kind: "find", filter: { _id: { $in: ids } }, projection });
  const docs = new Map(
    (await dances.find({ _id: { $in: ids } }, projection ? { projection: { ...projection, choreographerIds: 1 } } : {}).toArray()).map((d) => [String(d._id), d])
  );
  const list = ids.map((id) => docs.get(id)).filter((d) => !!d);
  const people = [...new Set(list.flatMap((d) => d.choreographerIds ?? []))];
  note({ label: "their choreographers' names", collection: "choreographers", kind: "find", filter: { _id: { $in: people } }, projection: { name: 1 } });
  const names = people.length ? Object.fromEntries((await db.collection("choreographers").find({ _id: { $in: people } }, { projection: { name: 1 } }).toArray()).map((c) => [String(c._id), String(c.name)])) : {};
  return { total, more, page, pageSize, choreographers: names, dances: list.map((d) => ({ ...d, match: kindOf.get(String(d._id)) ?? null })) };
}

// src/catalogue/edit.ts
var LEVEL_QUALIFIERS = ["easy", "high", "low"];
var DANCE_TYPES = ["line", "partner", "contra", "circle", "chair"];
var PUBLISHED = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
var CHOREOGRAPHED = /^\d{4}(-(0[1-9]|1[0-2]))?$/;
var STATABLE = ["level", "count", "wall", "choreographer", "choreographedIn"];
var GAPS = [
  { id: "level", label: "No level", core: true, filter: { levels: { $size: 0 }, notStated: { $ne: "level" } } },
  { id: "count", label: "No count", core: true, filter: { count: null, notStated: { $ne: "count" } } },
  { id: "wall", label: "No wall", core: true, filter: { wall: null, notStated: { $ne: "wall" } } },
  { id: "choreographer", label: "No choreographer", core: true, filter: { choreographerIds: { $size: 0 }, notStated: { $ne: "choreographer" } } },
  // When it was choreographed, from the credit ("- August 2021"); a credit that gives no date is "not stated"
  { id: "choreographedIn", label: "No choreographed date", core: true, filter: { choreographedIn: null, notStated: { $ne: "choreographedIn" } } },
  { id: "song", label: "No song", core: true, filter: { songArtists: { $size: 0 } } },
  { id: "stepsheet", label: "No stepsheet", core: true, filter: { stepsheets: { $size: 0 }, unpublished: { $ne: true } } },
  { id: "published", label: "No publish date", core: true, filter: { published: null } },
  { id: "estimated", label: "Estimated date", core: false, filter: { publishedSource: "id-estimate" } },
  { id: "yearOnly", label: "Year-only date", core: false, filter: { published: /^\d{4}$/ } },
  { id: "translationOnly", label: "Translations only", core: false, filter: { "stepsheets.0": { $exists: true }, stepsheets: { $not: { $elemMatch: { lang: null } } } } },
  { id: "notStated", label: "Not stated on the stepsheet", core: false, filter: { "notStated.0": { $exists: true } } },
  { id: "unpublished", label: "Not on copperknob yet", core: false, filter: { unpublished: true } },
  { id: "edited", label: "Edited by hand", core: false, filter: { "editedFields.0": { $exists: true } } }
];
function gapsOf(d) {
  const gaps = [];
  const stated = (f) => !d.notStated?.includes(f);
  if (!d.levels?.length && stated("level")) gaps.push("level");
  if (d.count == null && stated("count")) gaps.push("count");
  if (d.wall == null && stated("wall")) gaps.push("wall");
  if (!d.choreographerIds?.length && stated("choreographer")) gaps.push("choreographer");
  if (!d.choreographedIn && stated("choreographedIn")) gaps.push("choreographedIn");
  if (!d.songArtists?.length) gaps.push("song");
  if (!d.stepsheets?.length && !d.unpublished) gaps.push("stepsheet");
  if (!d.published) gaps.push("published");
  return gaps;
}
var escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function danceFilter({ gaps = [], q: q2, lang, level, danceType, choreographerId }) {
  const and = [];
  for (const id of gaps) {
    const gap = GAPS.find((g) => g.id === id);
    if (gap) and.push(gap.filter);
  }
  const text = q2?.trim();
  if (text) {
    if (/^https?:\/\//i.test(text)) and.push({ "stepsheets.url": text });
    else {
      const key = nameKeyOf(text);
      if (key) and.push({ nameKey: new RegExp(`^${escapeRegex(key)}`) });
    }
  }
  if (lang) and.push({ "stepsheets.lang": lang });
  if (level) and.push({ levels: level });
  if (danceType) and.push({ danceType });
  if (choreographerId) and.push({ choreographerIds: choreographerId });
  return and.length ? { $and: and } : {};
}
var CATALOGUE_PAGE_SIZE = 50;
async function listDances(db, query, page) {
  const dances = db.collection("dances");
  const filter = danceFilter(query);
  const [total, docs] = await Promise.all([
    dances.countDocuments(filter),
    dances.find(filter).sort({ nameKey: 1 }).skip(Math.max(0, page) * CATALOGUE_PAGE_SIZE).limit(CATALOGUE_PAGE_SIZE).toArray()
  ]);
  const ids = [...new Set(docs.flatMap((d) => d.choreographerIds ?? []))];
  const choreographers = await db.collection("choreographers").find({ _id: { $in: ids } }).project({ name: 1 }).toArray();
  return {
    total,
    pageSize: CATALOGUE_PAGE_SIZE,
    choreographers: Object.fromEntries(choreographers.map((c) => [c._id, c.name])),
    dances: docs.map((d) => ({ ...d, gaps: gapsOf(d) }))
  };
}
async function catalogueStats(db) {
  const dances = db.collection("dances");
  const total = await dances.countDocuments();
  const [gaps, complete, byLanguage, byLevel, candidates, choreographers, levels] = await Promise.all([
    Promise.all(GAPS.map(async (g) => ({ id: g.id, label: g.label, core: g.core, count: await dances.countDocuments(g.filter) }))),
    dances.countDocuments({ $nor: GAPS.filter((g) => g.core).map((g) => g.filter) }),
    dances.aggregate([{ $unwind: "$stepsheets" }, { $match: { "stepsheets.lang": { $ne: null } } }, { $group: { _id: "$stepsheets.lang", n: { $sum: 1 } } }, { $sort: { n: -1 } }]).toArray(),
    dances.aggregate([{ $unwind: "$levels" }, { $group: { _id: "$levels", n: { $sum: 1 } } }]).toArray(),
    db.collection("merge_candidates").countDocuments({ status: "open" }),
    db.collection("choreographers").countDocuments({ mergedInto: { $exists: false } }),
    db.collection("levels").find({}).sort({ rank: 1 }).toArray()
  ]);
  return {
    total,
    complete,
    gaps,
    openMergeCandidates: candidates,
    choreographers,
    languages: byLanguage.map((l) => ({ id: l._id, count: l.n })),
    levels: levels.map((l) => ({ id: l._id, name: l.name, aliases: l.aliases, count: byLevel.find((x) => x._id === l._id)?.n ?? 0 }))
  };
}
var wholeOrNull = (v, min, max) => v === null || Number.isInteger(v) && v >= min && v <= max;
function cleanDancePatch(body, levelIds) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, error: "Nothing to save." };
  const set = {};
  for (const [field, value] of Object.entries(body)) {
    switch (field) {
      case "danceName": {
        const name = typeof value === "string" ? value.trim() : "";
        if (!name) return { ok: false, error: "A dance needs a name." };
        set.danceName = name;
        set.nameKey = nameKeyOf(name);
        set.nameWords = nameWordsOf(set.nameKey);
        break;
      }
      case "count":
        if (!wholeOrNull(value, 0, 2e3)) return { ok: false, error: "Count must be a whole number, or blank." };
        set.count = value;
        break;
      case "wall":
        if (!wholeOrNull(value, 0, 8)) return { ok: false, error: "Wall must be a whole number from 0 to 8, or blank." };
        set.wall = value;
        break;
      case "introCounts":
        if (!wholeOrNull(value, 0, 999)) return { ok: false, error: "Intro must be a whole number, or blank." };
        set.introCounts = value;
        break;
      case "levels":
        if (!Array.isArray(value) || !value.every((l) => levelIds.includes(l))) return { ok: false, error: "Unknown level." };
        set.levels = [...new Set(value)].sort((a, b) => levelIds.indexOf(a) - levelIds.indexOf(b));
        break;
      case "levelQualifier":
        if (value !== null && !LEVEL_QUALIFIERS.includes(value)) return { ok: false, error: "Unknown level qualifier." };
        set.levelQualifier = value;
        break;
      case "phrased":
        if (typeof value !== "boolean") return { ok: false, error: "Phrased must be yes or no." };
        set.phrased = value;
        break;
      case "danceType":
        if (!DANCE_TYPES.includes(value)) return { ok: false, error: "Unknown dance type." };
        set.danceType = value;
        break;
      case "hasTags":
      case "hasRestarts":
      case "hasBridge":
        if (value !== null && typeof value !== "boolean") return { ok: false, error: `${field} must be yes, no or unknown.` };
        set[field] = value;
        break;
      case "choreographerIds":
        if (!Array.isArray(value) || !value.every((c) => typeof c === "string" && c)) return { ok: false, error: "Bad choreographer list." };
        set.choreographerIds = [...new Set(value)];
        break;
      case "songArtists": {
        if (!Array.isArray(value)) return { ok: false, error: "Bad song list." };
        const songs = value.map((s) => ({ song: String(s?.song ?? "").trim(), artist: String(s?.artist ?? "").trim() }));
        if (songs.some((s) => !s.song || !s.artist)) return { ok: false, error: "A song needs a title and an artist." };
        set.songArtists = songs;
        break;
      }
      case "choreographedIn":
        if (value === null || value === "") set.choreographedIn = null;
        else if (typeof value === "string" && CHOREOGRAPHED.test(value.trim())) set.choreographedIn = value.trim();
        else return { ok: false, error: "Choreographed date must be YYYY or YYYY-MM." };
        break;
      case "published":
        if (value === null || value === "") {
          set.published = null;
          set.publishedSource = null;
        } else {
          if (typeof value !== "string" || !PUBLISHED.test(value.trim())) return { ok: false, error: "Publish date must be YYYY, YYYY-MM or YYYY-MM-DD." };
          set.published = value.trim();
          set.publishedSource = "manual";
        }
        break;
      case "stepsheets": {
        if (!Array.isArray(value)) return { ok: false, error: "Bad stepsheet list." };
        const sheets = [];
        for (const s of value) {
          const url = String(s?.url ?? "").trim();
          if (!/^https?:\/\/\S+$/i.test(url)) return { ok: false, error: `Not a web address: ${url || "(blank)"}` };
          const lang = s?.lang ? String(s.lang).trim().toLowerCase() : null;
          if (lang && !/^[a-z]{2}$/.test(lang)) return { ok: false, error: `Language must be a two-letter code: ${lang}` };
          if (sheets.some((x) => x.url === url)) return { ok: false, error: `Listed twice: ${url}` };
          sheets.push({ url, lang, ...s?.title ? { title: String(s.title) } : {} });
        }
        set.stepsheets = sheets;
        break;
      }
      default:
        return { ok: false, error: `${field} can't be edited here.` };
    }
  }
  return Object.keys(set).length ? { ok: true, set } : { ok: false, error: "Nothing to save." };
}
function yearFields(d) {
  const pick = d.choreographedIn ? ["choreographed", d.choreographedIn] : d.published ? ["published", d.published] : null;
  const m = pick && /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(pick[1]);
  if (!pick || !m) return { year: null, yearFrom: null, dateKey: null };
  return { year: Number(m[1]), yearFrom: pick[0], dateKey: m[3] ? `${m[1]}-${m[2]}-${m[3]}` : m[2] ? `${m[1]}-${m[2]}-31` : `${m[1]}-12-31` };
}
var sameValue = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
function filledStatable(changed) {
  const filled = [];
  if (changed.levels?.length) filled.push("level");
  if (changed.count != null) filled.push("count");
  if (changed.wall != null) filled.push("wall");
  if (changed.choreographerIds?.length) filled.push("choreographer");
  if (changed.choreographedIn) filled.push("choreographedIn");
  return filled;
}
async function updateDance(db, id, body, by) {
  const dances = db.collection("dances");
  const current = await dances.findOne({ _id: id });
  if (!current) return { status: 404, error: "That dance doesn't exist." };
  const levelIds = (await db.collection("levels").find({}).sort({ rank: 1 }).toArray()).map((l) => l._id);
  const clean = cleanDancePatch(body, levelIds);
  if (!clean.ok) return { status: 400, error: clean.error };
  const changed = Object.fromEntries(Object.entries(clean.set).filter(([k, v]) => !sameValue(v, current[k])));
  if (!("published" in changed)) delete changed.publishedSource;
  if (!("danceName" in changed)) {
    delete changed.nameKey;
    delete changed.nameWords;
  }
  if (!Object.keys(changed).length) return { status: 200, dance: { ...current, gaps: gapsOf(current) }, changed: [] };
  if (changed.choreographerIds?.length) {
    const found = await db.collection("choreographers").countDocuments({ _id: { $in: changed.choreographerIds } });
    if (found !== changed.choreographerIds.length) return { status: 400, error: "One of those choreographers doesn't exist." };
  }
  if (changed.stepsheets?.length) {
    const urls = changed.stepsheets.map((s) => s.url);
    const other = await dances.findOne({ _id: { $ne: id }, "stepsheets.url": { $in: urls } }, { projection: { danceName: 1 } });
    if (other) return { status: 409, error: `Another dance already has that stepsheet: ${other.danceName}` };
  }
  const fields = Object.keys(changed).filter((f) => f !== "nameKey" && f !== "nameWords" && f !== "publishedSource");
  const filled = filledStatable(changed);
  const dates = "choreographedIn" in changed || "published" in changed ? yearFields({ ...current, ...changed }) : {};
  const res = await dances.updateOne(
    { _id: id },
    { $set: { ...changed, ...dates, editedAt: /* @__PURE__ */ new Date(), editedBy: by }, $addToSet: { editedFields: { $each: fields } }, ...filled.length ? { $pull: { notStated: { $in: filled } } } : {} }
  );
  const updated = res.matchedCount ? await dances.findOne({ _id: id }) : null;
  if (!updated) return { status: 404, error: "That dance doesn't exist." };
  return { status: 200, dance: { ...updated, gaps: gapsOf(updated) }, changed: fields };
}
async function searchChoreographers(db, q2) {
  const key = keyOf(q2);
  if (!key) return [];
  return db.collection("choreographers").find({ mergedInto: { $exists: false }, $or: [{ nameKey: new RegExp(`^${escapeRegex(key)}`) }, { aliases: new RegExp(`^${escapeRegex(q2.trim())}`, "i") }] }).sort({ nameKey: 1 }).limit(15).project({ name: 1, aliases: 1 }).toArray();
}
async function findOrCreateChoreographer(db, rawName, newId) {
  const name = typeof rawName === "string" ? rawName.replace(/\s+/g, " ").trim() : "";
  const nameKey = keyOf(name);
  if (!nameKey) return { error: "A choreographer needs a name." };
  const col = db.collection("choreographers");
  let known = await col.findOne({ $or: [{ nameKey }, { aliases: name }] });
  for (let hops = 0; known?.mergedInto && hops < 5; hops++) known = await col.findOne({ _id: known.mergedInto });
  if (known) return { choreographer: { _id: known._id, name: known.name }, created: false };
  await col.insertOne({ _id: newId, name, nameKey, aliases: [], countries: [] });
  return { choreographer: { _id: newId, name }, created: true };
}

// src/catalogue/review.ts
var FILL = ["count", "wall", "credit", "musicRaw", "bpm", "introCounts", "hasTags", "hasRestarts", "hasBridge", "choreographedIn", "published", "publishedSource", "publishedBy"];
var LEVEL = ["levels", "levelQualifier", "phrased", "danceType", "levelRaw"];
var STATED = {
  count: (d) => d.count != null,
  wall: (d) => d.wall != null,
  level: (d) => !!d.levels?.length,
  choreographer: (d) => !!d.choreographerIds?.length,
  choreographedIn: (d) => !!d.choreographedIn
};
var blank = (v) => v == null || Array.isArray(v) && !v.length || v === "";
var facts = (d) => ["count", "wall", "published", "credit", "bpm"].filter((f) => d[f] != null).length + (d.levels?.length ? 1 : 0) + (d.songArtists?.length ? 1 : 0);
var sheetId = (u) => /stepsheets\/([^/?#]+)/i.exec(u ?? "")?.[1] ?? "";
function suggestKeep(dances) {
  const sorted = [...dances].sort((a, b) => Number(b.stepsheets?.some((s) => !s.lang) ?? false) - Number(a.stepsheets?.some((s) => !s.lang) ?? false) || facts(b) - facts(a) || (/^\d+$/.test(sheetId(b.stepsheets?.[0]?.url)) ? 1 : 0) - (/^\d+$/.test(sheetId(a.stepsheets?.[0]?.url)) ? 1 : 0) || Number(sheetId(a.stepsheets?.[0]?.url)) - Number(sheetId(b.stepsheets?.[0]?.url)) || String(a._id).localeCompare(String(b._id)));
  return sorted[0] ? String(sorted[0]._id) : null;
}
function planCatalogueMerge(keep, others) {
  const set = {};
  const urls = new Set((keep.stepsheets ?? []).map((s) => s.url));
  const stepsheets = [...keep.stepsheets ?? []];
  for (const o of others) for (const s of o.stepsheets ?? []) if (!urls.has(s.url)) {
    urls.add(s.url);
    stepsheets.push(s);
  }
  if (stepsheets.length !== (keep.stepsheets ?? []).length) set.stepsheets = stepsheets;
  const k = keep;
  for (const f of FILL) if (blank(k[f])) {
    const from = others.find((o) => !blank(o[f]));
    if (from) set[f] = from[f];
  }
  if (!keep.levels?.length) {
    const from = others.find((o) => o.levels?.length);
    if (from) for (const f of LEVEL) set[f] = from[f] ?? null;
  }
  if (!keep.songArtists?.length) {
    const from = others.find((o) => o.songArtists?.length);
    if (from) set.songArtists = from.songArtists;
  }
  if (!keep.tracks?.length) {
    const from = others.find((o) => o.tracks?.length);
    if (from) set.tracks = from.tracks;
  }
  if (!keep.choreographerIds?.length) {
    const from = others.find((o) => o.choreographerIds?.length);
    if (from) {
      set.choreographerIds = from.choreographerIds;
      if (keep.unpublished && !from.unpublished && !blank(from.credit)) set.credit = from.credit;
    }
  }
  if (keep.unpublished && others.some((o) => !o.unpublished)) set.unpublished = false;
  if ("choreographedIn" in set || "published" in set) Object.assign(set, yearFields({ ...keep, ...set }));
  const after = { ...keep, ...set };
  const notStated = [...new Set([keep, ...others].flatMap((d) => d.notStated ?? []))].filter((f) => STATED[f] && !STATED[f](after)).sort();
  if (JSON.stringify(notStated) !== JSON.stringify([...keep.notStated ?? []].sort())) set.notStated = notStated;
  const ids = [...new Set(others.flatMap((o) => [o._id, ...o.ldcoIds ?? [], ...o.mergedFrom ?? []]).map(String))];
  return { set, addIds: ids };
}
function gainedBy(keep, { set, addIds }) {
  const k = keep;
  const filledKeys = Object.keys(set).filter((f) => !["stepsheets", "notStated"].includes(f));
  return {
    stepsheets: (set.stepsheets ?? []).map((s) => s.url).filter((u) => !(keep.stepsheets ?? []).some((s) => s.url === u)),
    ids: addIds,
    filled: Object.fromEntries(filledKeys.map((f) => [f, set[f]])),
    before: Object.fromEntries(filledKeys.map((f) => [f, k[f] ?? null]))
  };
}
var summary = { danceName: 1, count: 1, wall: 1, levels: 1, levelQualifier: 1, danceType: 1, choreographerIds: 1, songArtists: 1, choreographedIn: 1, published: 1, publishedSource: 1, publishedBy: 1, stepsheets: 1, unpublished: 1, notStated: 1, credit: 1, editedFields: 1 };
async function listDanceCandidates(db, { reason, page = 0, size = 20 }) {
  const col = db.collection("merge_candidates");
  const filter = { status: "open", ...reason ? { reason } : {} };
  const [reasons, total, rows] = await Promise.all([
    col.aggregate([{ $match: { status: "open" } }, { $group: { _id: "$reason", n: { $sum: 1 } } }, { $sort: { n: -1 } }]).toArray(),
    col.countDocuments(filter),
    col.find(filter).sort({ _id: 1 }).skip(page * size).limit(size).toArray()
  ]);
  const dances = new Map((await db.collection("dances").find({ _id: { $in: rows.flatMap((r) => r.danceIds) } }, { projection: summary }).toArray()).map((d) => [String(d._id), d]));
  const names = Object.fromEntries((await db.collection("choreographers").find({ _id: { $in: [...dances.values()].flatMap((d) => d.choreographerIds ?? []) } }, { projection: { name: 1 } }).toArray()).map((c) => [String(c._id), c.name]));
  return {
    reasons: reasons.map((r) => ({ reason: r._id, n: r.n })),
    total,
    pageSize: size,
    candidates: rows.map((r) => {
      const ds = r.danceIds.map((id) => dances.get(String(id))).filter((d) => !!d);
      return {
        _id: r._id,
        reason: r.reason,
        missing: r.danceIds.filter((id) => !dances.has(String(id))),
        suggestedKeep: suggestKeep(ds),
        dances: ds.map((d) => ({ ...d, choreographers: (d.choreographerIds ?? []).map((c) => names[String(c)] ?? c) }))
      };
    })
  };
}
async function keepApart(db, candidateId, by) {
  const r = await db.collection("merge_candidates").updateOne({ _id: candidateId, status: "open" }, { $set: { status: "rejected", resolvedAt: /* @__PURE__ */ new Date(), resolvedBy: by } });
  return r.matchedCount ? { status: 200 } : { status: 404, error: "That candidate isn't open any more." };
}
async function mergeCandidate(db, candidateId, keepId, mergeIds, by) {
  const candidates = db.collection("merge_candidates");
  const cand = await candidates.findOne({ _id: candidateId, status: "open" });
  if (!cand) return { status: 404, error: "That candidate isn't open any more." };
  const ids = cand.danceIds.map(String);
  const merge = [...new Set(mergeIds.map(String))].filter((id) => id !== keepId);
  if (!ids.includes(keepId) || !merge.length || merge.some((id) => !ids.includes(id))) return { status: 400, error: "Pick the record to keep and at least one other from this group." };
  const dances = db.collection("dances");
  const keep = await dances.findOne({ _id: keepId });
  const others = await dances.find({ _id: { $in: merge } }).toArray();
  if (!keep || others.length !== merge.length) return { status: 409, error: "One of these dances has changed or gone. Reload and try again." };
  const now = await mergeDanceRecords(db, keep, others, by, "reviewed: same dance", candidateId);
  const into = new Map(merge.map((id) => [id, keepId]));
  const rest = [...new Set(ids.map((id) => into.get(id) ?? id))];
  if (rest.length < 2) await candidates.updateOne({ _id: candidateId }, { $set: { status: "merged", resolvedAt: now, resolvedBy: by } });
  return { status: 200, kept: keepId, merged: merge.length, remaining: rest.length };
}
async function mergeDanceRecords(db, keep, others, by, rule, candidateId) {
  const dances = db.collection("dances");
  const candidates = db.collection("merge_candidates");
  const keepId = String(keep._id);
  const merge = others.map((o) => String(o._id));
  const plan = planCatalogueMerge(keep, others);
  const { set, addIds } = plan;
  const now = /* @__PURE__ */ new Date();
  const gained = gainedBy(keep, plan);
  await db.collection("dance_merges").bulkWrite(others.map((o) => ({ replaceOne: { filter: { _id: o._id }, replacement: { into: keep._id, rule, ...candidateId ? { candidateId } : {}, by, doc: o, gained, at: now }, upsert: true } })));
  await dances.updateOne({ _id: keepId }, { ...Object.keys(set).length ? { $set: { ...set, editedAt: now, editedBy: by } } : {}, $addToSet: { ldcoIds: { $each: addIds }, mergedFrom: { $each: addIds } } });
  await dances.deleteMany({ _id: { $in: merge } });
  const into = new Map(merge.map((id) => [id, keepId]));
  for (const c of await candidates.find({ status: "open", danceIds: { $in: merge } }).toArray()) {
    const list = [...new Set(c.danceIds.map((id) => into.get(String(id)) ?? String(id)))];
    await candidates.updateOne({ _id: c._id }, { $set: list.length < 2 ? { danceIds: list, status: "merged", resolvedAt: now, resolvedBy: by } : { danceIds: list } });
  }
  return now;
}

// src/catalogue/rank.ts
var RANK_WEIGHTS = { usage: 0.4, views: 0.3, languages: 0.12, recency: 0.12, complete: 0.06 };
var RANK_USAGE_POINTS = { lesson: 3, feedLesson: 3, requested: 1, played: 1, known: 1, favorite: 2, refresh: 1, interested: 1, collection: 1 };
var RANK_RECENT_MONTHS = 18;
var RANK_CORE_FACTS = ["level", "count", "wall", "choreographer", "song", "stepsheet"];
var RANK_CAP_QUANTILE = 0.995;
var RANK_LANGUAGES_CAP_MIN = 5;
var clamp = (x) => Math.max(0, Math.min(1, x));
var logScale = (n, cap) => n && n > 0 && cap > 0 ? clamp(Math.log1p(n) / Math.log1p(cap)) : 0;
function capOf(values, q2 = RANK_CAP_QUANTILE) {
  const pos = values.filter((v) => v > 0).sort((a, b) => a - b);
  return pos.length ? pos[Math.min(pos.length - 1, Math.floor(q2 * (pos.length - 1)))] : 0;
}
function monthsOld(dateKey, now = /* @__PURE__ */ new Date()) {
  const t = Date.parse(dateKey ?? "");
  return Number.isNaN(t) ? null : Math.max(0, (now.getTime() - t) / (30.44 * 864e5));
}
var recencyOf = (months, recentMonths = RANK_RECENT_MONTHS) => months == null ? 0 : clamp(1 - months / Math.max(1, recentMonths));
function coreGaps(d) {
  const stated = (f) => !(d.notStated ?? []).includes(f);
  const gaps = [];
  if (!d.levels?.length && stated("level")) gaps.push("level");
  if (d.count == null && stated("count")) gaps.push("count");
  if (d.wall == null && stated("wall")) gaps.push("wall");
  if (!d.choreographerIds?.length && stated("choreographer")) gaps.push("choreographer");
  if (!d.songArtists?.length) gaps.push("song");
  if (!d.stepsheets?.length && !d.unpublished) gaps.push("stepsheet");
  return gaps;
}
var languagesOf = (d) => new Set((d.stepsheets ?? []).map((s) => s.lang).filter(Boolean)).size;
function rankOf(signals, caps, weights = RANK_WEIGHTS, recentMonths = RANK_RECENT_MONTHS) {
  const parts = {
    usage: logScale(signals.usage, caps.usage),
    views: logScale(signals.views, caps.views),
    languages: logScale(signals.languages, caps.languages),
    recency: recencyOf(signals.monthsOld, recentMonths),
    complete: clamp(1 - (signals.gaps ?? 0) / RANK_CORE_FACTS.length)
  };
  const score = Object.keys(weights).reduce((sum, k) => sum + weights[k] * parts[k], 0);
  return { rank: Math.round(score * 1e3), parts };
}
async function rankCaps(db) {
  const one = async (f) => {
    const [r] = await db.collection("dances").aggregate([
      { $match: { [`rankSignals.${f}`]: { $gt: 0 } } },
      { $group: { _id: null, p: { $percentile: { input: `$rankSignals.${f}`, p: [RANK_CAP_QUANTILE], method: "approximate" } } } }
    ]).toArray();
    return r?.p?.[0] ?? 0;
  };
  return { usage: await one("usage"), views: await one("views"), languages: Math.max(RANK_LANGUAGES_CAP_MIN, await one("languages")) };
}
var partExpr = (field, cap) => cap > 0 ? { $min: [1, { $divide: [{ $ln: { $add: [1, { $ifNull: [`$rankSignals.${field}`, 0] }] } }, Math.log1p(cap)] }] } : 0;
function rankExpressions(caps, weights = RANK_WEIGHTS, recentMonths = RANK_RECENT_MONTHS, now = /* @__PURE__ */ new Date()) {
  const months = {
    $divide: [{ $dateDiff: { startDate: { $dateFromString: { dateString: "$dateKey", onError: null, onNull: null } }, endDate: now, unit: "day" } }, 30.44]
  };
  const parts = {
    usage: partExpr("usage", caps.usage),
    views: partExpr("views", caps.views),
    languages: partExpr("languages", caps.languages),
    recency: {
      $let: {
        vars: { m: months },
        in: { $cond: [{ $eq: ["$$m", null] }, 0, { $max: [0, { $min: [1, { $subtract: [1, { $divide: [{ $max: [0, "$$m"] }, Math.max(1, recentMonths)] }] }] }] }] }
      }
    },
    complete: { $max: [0, { $subtract: [1, { $divide: [{ $ifNull: ["$rankSignals.gaps", 0] }, RANK_CORE_FACTS.length] }] }] }
  };
  const rank = { $round: [{ $multiply: [1e3, { $add: Object.keys(weights).map((k) => ({ $multiply: [weights[k], `$_rankParts.${k}`] })) }] }, 0] };
  return { parts, rank };
}

// src/catalogue/appDances.ts
var CATALOGUE_DB = "linedance";
var APP_DANCE_FIELDS = { danceName: 1, choreographerIds: 1, stepsheets: 1, levels: 1, levelQualifier: 1, levelRaw: 1, tracks: 1, songArtists: 1, unpublished: 1 };
var LEVEL_NAMES = { "absolute-beginner": "Absolute Beginner", beginner: "Beginner", improver: "Improver", intermediate: "Intermediate", advanced: "Advanced" };
var MAX_RESULTS = 50;
var esc2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var levelIdOf = (name) => String(name ?? "").trim().toLowerCase().replace(/\s+/g, "-");
function difficultyOf(d) {
  if (d.levelRaw) return d.levelRaw;
  const levels = (d.levels ?? []).map((l) => LEVEL_NAMES[l] ?? l).join(" / ");
  return levels && d.levelQualifier ? `${d.levelQualifier[0].toUpperCase()}${d.levelQualifier.slice(1)} ${levels}` : levels;
}
function trackIdOf(d) {
  const tracks = d.tracks ?? [];
  return String((tracks.find((t) => t.versionNote === "chosen in the apps") ?? tracks[0])?.trackId ?? "");
}
async function trackDetails(client, trackIds) {
  const ids = [...new Set(trackIds.filter(Boolean))];
  const out = /* @__PURE__ */ new Map();
  if (!ids.length) return out;
  const db = client.db(CATALOGUE_DB);
  const [tracks, links] = await Promise.all([
    db.collection("tracks").find({ _id: { $in: ids } }, { projection: { title: 1, artist: 1, recordingId: 1 } }).toArray(),
    db.collection("track_links").find({ trackId: { $in: ids }, provider: "spotify" }, { projection: { providerId: 1, trackId: 1, kind: 1, confidence: 1 } }).toArray()
  ]);
  const order = { high: 0, probable: 1 };
  const spotifyOf = /* @__PURE__ */ new Map();
  for (const l of links.filter((l2) => l2.kind !== "album").sort((a, b) => (order[a.confidence] ?? 2) - (order[b.confidence] ?? 2))) {
    if (!spotifyOf.has(String(l.trackId))) spotifyOf.set(String(l.trackId), String(l.providerId));
  }
  const recordingIds = [...new Set(tracks.map((t) => t.recordingId).filter(Boolean))];
  const spotifyIds = [...new Set(spotifyOf.values())];
  const [recordings, spotifyTracks] = await Promise.all([
    recordingIds.length ? db.collection("recordings").find({ _id: { $in: recordingIds } }, { projection: { isrcs: 1, durationMs: 1 } }).toArray() : [],
    spotifyIds.length ? client.db("ldco").collection("tracks").find({ _id: { $in: spotifyIds } }, { projection: { duration_ms: 1, isrc: 1 } }).toArray() : []
  ]);
  const recordingById = new Map(recordings.map((r) => [String(r._id), r]));
  const spotifyById = new Map(spotifyTracks.map((t) => [String(t._id), t]));
  for (const t of tracks) {
    const rec = t.recordingId ? recordingById.get(String(t.recordingId)) : null;
    const spotify = spotifyOf.get(String(t._id)) ?? null;
    const known = spotify ? spotifyById.get(spotify) : null;
    out.set(String(t._id), {
      title: t.title ?? "",
      artist: t.artist ?? "",
      spotifyUri: spotify ? `spotify:track:${spotify}` : null,
      isrc: rec?.isrcs?.[0] ?? (known?.isrc ? String(known.isrc).toUpperCase() : null),
      duration_ms: rec?.durationMs ?? known?.duration_ms ?? null
    });
  }
  return out;
}
async function toAppDances(client, docs) {
  if (!docs.length) return [];
  const people = [...new Set(docs.flatMap((d) => d.choreographerIds ?? []).map(String))];
  const [names, tracks] = await Promise.all([
    people.length ? client.db(CATALOGUE_DB).collection("choreographers").find({ _id: { $in: people } }, { projection: { name: 1 } }).toArray() : [],
    trackDetails(client, docs.map(trackIdOf))
  ]);
  const nameOf = new Map(names.map((c) => [String(c._id), String(c.name)]));
  return docs.map((d) => {
    const trackId = trackIdOf(d);
    const track = tracks.get(trackId) ?? null;
    const song = track ? null : d.songArtists?.[0] ?? null;
    const choreographerIds = (d.choreographerIds ?? []).map(String);
    return {
      id: String(d._id),
      currentId: String(d._id),
      danceName: d.danceName ?? "",
      difficulty: difficultyOf(d),
      levels: d.levels ?? [],
      stepsheet: (d.stepsheets ?? []).find((s) => !s.lang)?.url ?? d.stepsheets?.[0]?.url ?? "",
      primaryTrack: trackId,
      songName: track?.title ?? song?.song ?? "",
      artist: track?.artist ?? song?.artist ?? "",
      duration_ms: track?.duration_ms ?? null,
      spotifyUri: track?.spotifyUri ?? null,
      isrc: track?.isrc ?? null,
      choreographers: choreographerIds.map((id) => nameOf.get(id)).filter((n) => !!n),
      choreographerIds
    };
  });
}
async function byArtist(client, text, limit) {
  const key = keyOf(text);
  if (!key) return [];
  const db = client.db(CATALOGUE_DB);
  const tracks = await db.collection("tracks").find({ key: new RegExp(`\\|(?:.* )?${esc2(key)}`), mergedInto: { $exists: false } }, { projection: { _id: 1 } }).limit(1e3).toArray();
  if (!tracks.length) return [];
  return db.collection("dances").find({ ...LISTED_DANCES, "tracks.trackId": { $in: tracks.map((t) => String(t._id)) } }, { projection: APP_DANCE_FIELDS }).sort({ rank: -1 }).limit(limit).toArray();
}
async function searchAppDances(client, q2, { field = "danceName", limit = 20 } = {}) {
  const text = String(q2 ?? "").trim().slice(0, 100);
  if (!text) return [];
  const n = Math.max(1, Math.min(MAX_RESULTS, Number(limit) || 20));
  const docs = field === "artist" ? await byArtist(client, text, n) : (await searchDances(client.db(CATALOGUE_DB), { q: text, filter: LISTED_DANCES, pageSize: n, projection: APP_DANCE_FIELDS })).dances;
  return toAppDances(client, docs);
}
async function appDancesByIds(client, ids) {
  const wanted = [...new Set((ids ?? []).map(String).filter(Boolean))].slice(0, 1e3);
  if (!wanted.length) return [];
  const found = await resolveDances(client.db(CATALOGUE_DB), wanted, APP_DANCE_FIELDS);
  const docs = [...new Map([...found.values()].filter(Boolean).map((d) => [String(d._id), d])).values()];
  const app = new Map((await toAppDances(client, docs)).map((d) => [d.id, d]));
  return wanted.flatMap((id) => {
    const d = found.get(id);
    const dance = d && app.get(String(d._id));
    return dance ? [{ ...dance, id }] : [];
  });
}
async function danceExists(client, id) {
  return (await resolveDances(client.db(CATALOGUE_DB), [String(id)], { _id: 1 })).get(String(id)) != null;
}
async function sampleCommunityDances(client, { levels = [], choreographerIds = [], count = 5 } = {}) {
  const match = { ...LISTED_DANCES, "rankSignals.usage": { $gt: 0 } };
  if (levels.length) match.levels = { $in: levels };
  if (choreographerIds.length) match.choreographerIds = { $in: choreographerIds };
  const size = Math.min(Math.max(1, Math.floor(count) || 5), 50);
  const docs = await client.db(CATALOGUE_DB).collection("dances").aggregate([{ $match: match }, { $sample: { size } }, { $project: APP_DANCE_FIELDS }]).toArray();
  return toAppDances(client, docs);
}

// src/dances/merge.ts
var q = (filter) => filter;
function normalizeName(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/['‘’`´]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
function nameKeys(name) {
  const keys = [normalizeName(name), normalizeName(name.replace(/\([^)]*\)/g, " "))].filter(Boolean);
  return [...new Set(keys)];
}
function findUnpublishedMatch(dance, candidates) {
  const keys = new Set(nameKeys(dance.title));
  const ids = new Set(dance.choreographerIds);
  const names = new Set(dance.choreographerNames.map(normalizeName));
  const matches = candidates.filter(
    (c) => nameKeys(c.danceName).some((k) => keys.has(k)) && ((c.choreographers ?? []).some((id) => ids.has(id)) || (c.unresolvedChoreographers ?? []).some((n) => names.has(normalizeName(n))))
  );
  return matches.length === 1 ? matches[0] : void 0;
}
var strings = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string" && x !== "") : [];
function mergedDance(keep, other) {
  const location = keep.location === "ldco" || other.location === "ldco" ? "ldco" : "ldco-reviews";
  const [base, fill] = keep.location === "ldco-reviews" && other.location === "ldco" ? [other.doc, keep.doc] : [keep.doc, other.doc];
  const stepsheet = base.stepsheet || fill.stepsheet || "";
  const stepsheetUrls = [.../* @__PURE__ */ new Set([...strings([base.stepsheet]), ...strings(base.stepsheetUrls), ...strings([fill.stepsheet]), ...strings(fill.stepsheetUrls)])].filter((u) => u !== stepsheet);
  const hasTrack = Boolean(base.primaryTrack);
  const doc = {
    _id: keep.doc._id,
    danceName: base.danceName || fill.danceName,
    difficulty: base.difficulty || fill.difficulty || "",
    choreographers: strings(base.choreographers).length ? strings(base.choreographers) : strings(fill.choreographers),
    stepsheet,
    stepsheetUrls,
    primaryTrack: hasTrack ? base.primaryTrack : fill.primaryTrack || "",
    tracks: hasTrack ? strings(base.tracks) : strings(fill.tracks)
  };
  const songArtists = base.songArtists?.length ? base.songArtists : fill.songArtists;
  if (songArtists?.length) doc.songArtists = songArtists;
  const dated = base.published ? base : fill.published ? fill : null;
  if (dated) {
    if (dated.publishedAt) doc.publishedAt = dated.publishedAt;
    doc.published = dated.published;
    if (dated.publishedSource) doc.publishedSource = dated.publishedSource;
  }
  if (location === "ldco-reviews") {
    for (const k of ["reviewKind", "sourceEvent", "createdBy", "createdAt"]) if (keep.doc[k] !== void 0) doc[k] = keep.doc[k];
    const unresolved = [.../* @__PURE__ */ new Set([...strings(keep.doc.unresolvedChoreographers), ...strings(other.doc.unresolvedChoreographers)])];
    if (unresolved.length) doc.unresolvedChoreographers = unresolved;
  }
  return { doc, location };
}
function replaceId(ids, from, to) {
  return [...new Set(ids.map((id) => id === from ? to : id))];
}
var OWNED_ROWS = [
  { db: "ldco", coll: "user_known_dances", owner: "userId" },
  { db: "ldco", coll: "user_favorite_dances", owner: "userId" },
  { db: "ldco", coll: "user_flagged_dances", owner: "userId" },
  { db: "ldco", coll: "user_refresh_dances", owner: "userId" },
  { db: "ldco", coll: "dance_tracks", owner: "trackId" },
  { db: "feed", coll: "feed_lessons", owner: "sessionId" }
];
var FLAT_REFS = [
  { db: "lessons", coll: "lessons" },
  { db: "bld", coll: "lessons" },
  { db: "feed", coll: "dj_requests" }
];
var NESTED_REFS = [
  { db: "lessons", coll: "events", array: "lessons" },
  { db: "bld", coll: "events", array: "lessons" },
  { db: "feed", coll: "requester_history", array: "requests" },
  { db: "feed", coll: "session_reports", array: "playedTracks" },
  { db: "events", coll: "event_registrations", array: "requests" }
];
var USER_ARRAYS = ["favorites", "known", "flagged", "refresh"];
async function countReferences(dbs, danceId) {
  const counts = [];
  const add = async (db, coll, filter) => {
    const count = await dbs[db].collection(coll).countDocuments(q(filter));
    if (count) counts.push({ collection: `${dbs[db].databaseName}.${coll}`, count });
  };
  await add("ldco", "dance_collections", { danceIds: danceId });
  await add("ldco", "users", { $or: [...USER_ARRAYS.map((k) => ({ [k]: danceId })), { "collections.danceIds": danceId }] });
  for (const r of OWNED_ROWS) await add(r.db, r.coll, { danceId });
  for (const r of FLAT_REFS) await add(r.db, r.coll, { danceId });
  for (const r of NESTED_REFS) await add(r.db, r.coll, { [`${r.array}.danceId`]: danceId });
  return counts;
}
async function repointReferences(dbs, fromId, keepId) {
  const changed = [];
  const note = (db, coll, count) => {
    if (count) changed.push({ collection: `${dbs[db].databaseName}.${coll}`, count });
  };
  const collections3 = dbs.ldco.collection("dance_collections");
  let n = 0;
  for (const c of await collections3.find(q({ danceIds: fromId })).toArray()) {
    await collections3.updateOne(q({ _id: c._id }), { $set: { danceIds: replaceId(strings(c.danceIds), fromId, keepId) } });
    n++;
  }
  note("ldco", "dance_collections", n);
  const users = dbs.ldco.collection("users");
  n = 0;
  for (const u of await users.find(q({ $or: [...USER_ARRAYS.map((k) => ({ [k]: fromId })), { "collections.danceIds": fromId }] })).toArray()) {
    const set = {};
    for (const k of USER_ARRAYS) if (Array.isArray(u[k]) && u[k].includes(fromId)) set[k] = replaceId(u[k], fromId, keepId);
    if (Array.isArray(u.collections) && u.collections.some((c) => strings(c.danceIds).includes(fromId))) {
      set.collections = u.collections.map((c) => ({ ...c, danceIds: replaceId(strings(c.danceIds), fromId, keepId) }));
    }
    await users.updateOne(q({ _id: u._id }), { $set: set });
    n++;
  }
  note("ldco", "users", n);
  for (const r of OWNED_ROWS) {
    const coll = dbs[r.db].collection(r.coll);
    n = 0;
    for (const row of await coll.find(q({ danceId: fromId })).toArray()) {
      const duplicate = await coll.findOne(q({ [r.owner]: row[r.owner], danceId: keepId }));
      if (duplicate) await coll.deleteOne(q({ _id: row._id }));
      else await coll.updateOne(q({ _id: row._id }), { $set: { danceId: keepId } });
      n++;
    }
    note(r.db, r.coll, n);
  }
  for (const r of FLAT_REFS) {
    const res = await dbs[r.db].collection(r.coll).updateMany(q({ danceId: fromId }), { $set: { danceId: keepId } });
    note(r.db, r.coll, res.modifiedCount);
  }
  for (const r of NESTED_REFS) {
    const res = await dbs[r.db].collection(r.coll).updateMany(
      q({ [`${r.array}.danceId`]: fromId }),
      { $set: { [`${r.array}.$[x].danceId`]: keepId } },
      { arrayFilters: [{ "x.danceId": fromId }] }
    );
    note(r.db, r.coll, res.modifiedCount);
  }
  return changed;
}
async function findDance(dbs, id) {
  const published = await dbs.ldco.collection("dances").findOne(q({ _id: id }));
  if (published) return { doc: published, location: "ldco" };
  const review = await dbs.reviews.collection("dances").findOne(q({ _id: id }));
  return review ? { doc: review, location: "ldco-reviews" } : null;
}
async function planDanceMerge(dbs, keepId, otherId) {
  if (!keepId || !otherId || keepId === otherId) throw new Error("Choose two different dances.");
  const [keep, other] = await Promise.all([findDance(dbs, keepId), findDance(dbs, otherId)]);
  if (!keep) throw new Error(`Dance ${keepId} no longer exists.`);
  if (!other) throw new Error(`Dance ${otherId} no longer exists.`);
  return { keep, other, result: mergedDance(keep, other), references: await countReferences(dbs, otherId) };
}
async function mergeDances(dbs, keepId, otherId) {
  const { keep, other, result } = await planDanceMerge(dbs, keepId, otherId);
  const target = result.location === "ldco" ? dbs.ldco : dbs.reviews;
  const stepsheetClash = other.location === "ldco" && !!result.doc.stepsheet && other.doc.stepsheet === result.doc.stepsheet && result.location === "ldco";
  await target.collection("dances").replaceOne(q({ _id: keepId }), stepsheetClash ? { ...result.doc, stepsheet: "" } : result.doc, { upsert: true });
  const repointed = await repointReferences(dbs, otherId, keepId);
  await (other.location === "ldco" ? dbs.ldco : dbs.reviews).collection("dances").deleteOne(q({ _id: otherId }));
  if (stepsheetClash) await dbs.ldco.collection("dances").updateOne(q({ _id: keepId }), { $set: { stepsheet: result.doc.stepsheet } });
  if (keep.location === "ldco-reviews" && result.location === "ldco") await dbs.reviews.collection("dances").deleteOne(q({ _id: keepId }));
  return { keepId, removedId: otherId, location: result.location, repointed };
}

// src/access/index.ts
var ROLES = ["owner", "admin"];
var PAID_STATUSES = ["trialing", "active", "past_due"];
function isPaid(sub, now = /* @__PURE__ */ new Date()) {
  if (!sub) return false;
  if (typeof sub.status === "string" && PAID_STATUSES.includes(sub.status)) return true;
  if (sub.freeReason == null || sub.freeReason === "") return false;
  return sub.freeUntil == null || sub.freeUntil instanceof Date && sub.freeUntil > now;
}
async function accessOf(client, userId, now = /* @__PURE__ */ new Date()) {
  const id = String(userId ?? "");
  const none = { userId: id, roles: [], owner: false, admin: false, instructorId: null, paid: false };
  if (!id) return none;
  const ldco = client.db("ldco");
  const [roleDocs, instructors, subs] = await Promise.all([
    ldco.collection("user_roles").find({ _id: id }, { projection: { roles: 1 } }).limit(1).toArray(),
    ldco.collection("instructors").find({ userId: id }, { projection: { _id: 1 } }).limit(1).toArray(),
    ldco.collection("subscriptions").find({ _id: id }, { projection: { status: 1, freeUntil: 1, freeReason: 1 } }).limit(1).toArray()
  ]);
  const roles = (roleDocs[0]?.roles ?? []).filter((r) => ROLES.includes(r));
  const owner = roles.includes("owner");
  return {
    userId: id,
    roles,
    owner,
    admin: owner || roles.includes("admin"),
    instructorId: instructors[0] ? String(instructors[0]._id) : null,
    paid: isPaid(subs[0], now)
  };
}
function can(access, need) {
  if (access.owner) return true;
  if (need === "admin") return access.admin;
  if (need === "instructor") return access.instructorId != null;
  return false;
}
function cleanRoles(roles) {
  const list = Array.isArray(roles) ? roles : [];
  return ROLES.filter((r) => list.includes(r));
}

// src/contract/index.ts
var CONTRACT_VERSION = version;
function computeContractHash() {
  const description = Object.entries(collections2).sort(([a], [b]) => a.localeCompare(b)).map(([key, c]) => [key, c.database, c.name, import_zod97.z.toJSONSchema(c.schema, { unrepresentable: "any" })]);
  return (0, import_node_crypto.createHash)("sha256").update(JSON.stringify(description)).digest("hex");
}
function computeCollectionHashes() {
  return Object.fromEntries(
    Object.entries(collections2).sort(([a], [b]) => a.localeCompare(b)).map(([key, c]) => [
      key,
      (0, import_node_crypto.createHash)("sha256").update(JSON.stringify([key, c.database, c.name, import_zod97.z.toJSONSchema(c.schema, { unrepresentable: "any" })])).digest("hex")
    ])
  );
}
var CONTRACT_HASH = hash;
var COLLECTION_HASHES = collections;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  APP_DANCE_FIELDS,
  BldEventTemplatesSchema,
  BldEventTypesSchema,
  BldEventsSchema,
  BldFrequenciesSchema,
  BldLessonsSchema,
  CATALOGUE_DB,
  CATALOGUE_PAGE_SIZE,
  COLLECTION_HASHES,
  CONTRACT_HASH,
  CONTRACT_VERSION,
  CopperknobAlertProcessedItemsSchema,
  CopperknobAlertSyncMetadataSchema,
  CopperknobAlertWatchRulesSchema,
  DANCE_TYPES,
  DjfeedAttendeeNotificationsSchema,
  DjfeedBeatBalancesSchema,
  DjfeedBeatTransactionsSchema,
  DjfeedDancerFavoriteSongsSchema,
  DjfeedDjDirectMessagesSchema,
  DjfeedDjMessagesSchema,
  DjfeedDjNotificationsSchema,
  DjfeedDjProfilesSchema,
  DjfeedDjRequesterNicknamesSchema,
  DjfeedDjRequestsSchema,
  DjfeedDjSessionsSchema,
  DjfeedDjWalletLocksSchema,
  DjfeedDjWalletTransactionsSchema,
  DjfeedFeedLessonsSchema,
  DjfeedFreeAccessSchema,
  DjfeedHostDancersSchema,
  DjfeedLessonChecksSchema,
  DjfeedRequesterHistorySchema,
  DjfeedSessionAttendanceSchema,
  DjfeedSessionReportsSchema,
  DjfeedSessionTransactionsSchema,
  DjfeedStripeEventsSchema,
  GAPS,
  LEVEL_QUALIFIERS,
  LISTED_DANCES,
  LdcoChoreographersSchema,
  LdcoDanceCollectionsSchema,
  LdcoDanceTracksSchema,
  LdcoDancesSchema,
  LdcoEventsEventRegistrationsSchema,
  LdcoEventsEventsSchema,
  LdcoEventsSchema,
  LdcoFriendRequestsSchema,
  LdcoInstructorVenuesSchema,
  LdcoInstructorsSchema,
  LdcoLessonsEventInstructorRequestsSchema,
  LdcoLessonsEventInstructorsSchema,
  LdcoLessonsEventTemplatesSchema,
  LdcoLessonsEventTypesSchema,
  LdcoLessonsEventsSchema,
  LdcoLessonsFrequenciesSchema,
  LdcoLessonsInstructorSettingsSchema,
  LdcoLessonsLessonsSchema,
  LdcoLessonsSchema,
  LdcoLoginEventsSchema,
  LdcoOauthAuthCodesSchema,
  LdcoPendingDancesSchema,
  LdcoReviewsChoreographersSchema,
  LdcoReviewsDancesSchema,
  LdcoReviewsInstructorVenuesSchema,
  LdcoReviewsInstructorsSchema,
  LdcoReviewsJoinChoreographerAppealsSchema,
  LdcoReviewsLessonsSchema,
  LdcoReviewsReportsSchema,
  LdcoReviewsTracksSchema,
  LdcoReviewsVenueUsersSchema,
  LdcoReviewsVenuesSchema,
  LdcoReviewsVerifyUserInstructorSchema,
  LdcoStripeEventsSchema,
  LdcoSubscriptionsSchema,
  LdcoTracksSchema,
  LdcoUserFavoriteDancesSchema,
  LdcoUserFlaggedDancesSchema,
  LdcoUserFollowCollectionsSchema,
  LdcoUserFollowsSchema,
  LdcoUserFriendsSchema,
  LdcoUserKnownDancesSchema,
  LdcoUserLessonsSchema,
  LdcoUserRefreshDancesSchema,
  LdcoUserRolesSchema,
  LdcoUserVenuesSchema,
  LdcoUsersSchema,
  LdcoVenueCheckinsSchema,
  LdcoVenueUsersSchema,
  LdcoVenuesSchema,
  LinedanceChoreographerPairReviewsSchema,
  LinedanceChoreographersSchema,
  LinedanceDanceMergeUndosSchema,
  LinedanceDanceMergesSchema,
  LinedanceDancesSchema,
  LinedanceLevelsSchema,
  LinedanceMergeCandidatesSchema,
  LinedanceRecordingsSchema,
  LinedanceTrackAliasesSchema,
  LinedanceTrackLinksSchema,
  LinedanceTrackMergeCandidatesSchema,
  LinedanceTrackMergeUndosSchema,
  LinedanceTrackMergesSchema,
  LinedanceTracksSchema,
  MATCH_POINTS,
  MusicCatalogTracksSchema,
  PAID_STATUSES,
  RANK_CAP_QUANTILE,
  RANK_CORE_FACTS,
  RANK_LANGUAGES_CAP_MIN,
  RANK_RECENT_MONTHS,
  RANK_USAGE_POINTS,
  RANK_WEIGHTS,
  ROLES,
  SEARCH_PAGE_SIZE,
  STATABLE,
  accessOf,
  appDancesByIds,
  byAnyId,
  can,
  capOf,
  catalogueStats,
  cleanDancePatch,
  cleanRoles,
  collections,
  computeCollectionHashes,
  computeContractHash,
  coreGaps,
  countReferences,
  danceExists,
  danceFilter,
  difficultyOf,
  filledStatable,
  findDance,
  findOrCreateChoreographer,
  findUnpublishedMatch,
  gainedBy,
  gapsOf,
  inScope,
  isPaid,
  keepApart,
  keyOf,
  languagesOf,
  levelIdOf,
  listDanceCandidates,
  listDances,
  logScale,
  matchIds,
  mergeCandidate,
  mergeDanceRecords,
  mergeDances,
  mergedDance,
  monthsOld,
  nameKeyOf,
  nameKeys,
  nameWordsOf,
  normalizeName,
  planCatalogueMerge,
  planDanceMerge,
  rankCaps,
  rankExpressions,
  rankOf,
  recencyOf,
  replaceId,
  resolveChoreographers,
  resolveDances,
  sampleCommunityDances,
  scopeFromPackageJson,
  searchAppDances,
  searchChoreographers,
  searchDances,
  suggestKeep,
  toAppDances,
  trackDetails,
  trackIdOf,
  unmatchedEntries,
  updateDance,
  yearFields
});

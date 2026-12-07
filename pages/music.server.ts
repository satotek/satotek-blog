import { defineHead } from "void";

import { createPageHead, withSiteName } from "#/lib/site";

export const head = defineHead(() =>
  createPageHead({
    title: withSiteName("音楽"),
    description: "Last.fm の再生記録。直近7日によく聴いた曲とアーティスト。",
    path: "/music",
  }),
);

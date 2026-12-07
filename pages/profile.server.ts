import { defineHead } from "void";

import { createPageHead, withSiteName } from "#/lib/site";

export const head = defineHead(() =>
  createPageHead({
    title: withSiteName("プロフィール"),
    description: "nosuke のプロフィール",
    path: "/profile",
    imageAlt: "satotek.dev のプロフィール",
  }),
);

import { defineHead } from "void";

import { withSiteName } from "#/lib/site";

export const head = defineHead(() => ({ title: withSiteName("ページが見つかりません") }));

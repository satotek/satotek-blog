import { defineHandler } from "void";

// 隠しゲームの入口。わざと例外を投げ、pages/_error の「バグ退治」を出す。
// 静的に書き出すとビルドが失敗するので、毎回 Worker で応答する。
export const prerender = false;

export const loader = defineHandler(() => {
  throw new Error("Intentional crash: enjoy the bug hunt.");
});

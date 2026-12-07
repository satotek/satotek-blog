import { useLayoutEffect, useRef } from "react";

import { MobileTableOfContents, TableOfContents } from "#/components/article/TableOfContents";
import { useToc } from "#/components/article/useToc";
import type { TocItem } from "#/core/posts/types";

/**
 * 記事の目次。モバイルとデスクトップで別の場所に置くので、本文は ref ではなく id で指す。
 * デスクトップの開閉は周りのグリッド幅も変えるので、外側の要素のクラスをここから切り替える。
 */
export function ArticleToc({
  items,
  variant,
}: {
  items: readonly TocItem[];
  variant: "desktop" | "mobile";
}) {
  const contentRef = useRef<HTMLElement | null>(null);
  // useToc の見出し追従（useEffect）より先に本文を掴んでおく。
  // クライアント遷移で items が差し替わった場合も本文要素を引き直す。
  useLayoutEffect(() => {
    contentRef.current = document.getElementById("post-body");
  }, [items]);
  const toc = useToc(contentRef, items);

  useLayoutEffect(() => {
    if (variant !== "desktop") return;
    document
      .querySelector(".post-layout")
      ?.classList.toggle("post-layout--toc-closed", !toc.isDesktopOpen);
  }, [variant, toc.isDesktopOpen]);

  return variant === "desktop" ? (
    <TableOfContents toc={toc} />
  ) : (
    <MobileTableOfContents toc={toc} />
  );
}

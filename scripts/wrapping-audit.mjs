// Executed inside the QA browser, never shipped to the website.
export function inspectWrapping() {
  const stranded = [];
  const overflowing = [];
  const blocks = document.querySelectorAll(
    "main p, main li, main h1, main h2, main h3, main h4, main dd, main figcaption",
  );
  for (const block of blocks) {
    if (
      block.closest('.analysis-composition, [aria-hidden="true"]') ||
      !block.getClientRects().length
    )
      continue;
    if (block.tagName === "LI" && block.querySelector("p, h3, h4")) continue;
    if (block.clientWidth && block.scrollWidth > block.clientWidth + 1)
      overflowing.push({
        tag: block.tagName,
        class: block.className,
        text: block.textContent.trim().slice(0, 100),
      });
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let flat = "",
      node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('svg, [aria-hidden="true"]')) continue;
      nodes.push({ node, start: flat.length });
      flat += node.textContent;
    }
    function rectAt(offset) {
      const item = nodes.find(
        ({ node, start }) =>
          offset >= start && offset < start + node.textContent.length,
      );
      if (!item) return null;
      const range = document.createRange();
      range.setStart(item.node, offset - item.start);
      range.setEnd(item.node, offset - item.start + 1);
      return range.getBoundingClientRect();
    }
    const pattern =
      /(^|[\s([{“‘])([aAI])([\s\u00a0]+)([\p{L}][\p{L}’'-]*)(?=[\s.,;:!?)\]”’]|$)/gu;
    for (const match of flat.matchAll(pattern)) {
      const start = match.index + match[1].length;
      const next = start + match[2].length + match[3].length;
      const firstRect = rectAt(start),
        nextRect = rectAt(next);
      if (
        firstRect?.width &&
        nextRect?.width &&
        nextRect.top > firstRect.top + 3
      ) {
        stranded.push({
          tag: block.tagName,
          class: block.className,
          word: match[2],
          next: match[4],
          text: flat
            .slice(Math.max(0, start - 35), next + 45)
            .replace(/\s+/g, " ")
            .trim(),
        });
      }
    }
  }
  return { stranded, overflowing };
}

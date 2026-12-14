import { useEffect } from "react";

/** Scrolls a sideways strip (tabs, a timeline) so its current marker stays in sight. */
function follow(strip: Element | null) {
  const current = strip?.querySelector("[aria-current='true']");
  if (!strip || !current) return;
  const left =
    current.getBoundingClientRect().left -
    strip.getBoundingClientRect().left +
    strip.scrollLeft;
  strip.scrollTo({
    left: left - 24,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

/**
 * Marks the in-page link whose section is in view with aria-current="true", which the CSS styles.
 *
 * Not :target-current with scroll-target-group: Lightning CSS, which Next runs over the stylesheet,
 * cannot parse that pseudo-class yet and fails the whole file. The current section is the last one
 * whose top has passed 40% of the viewport, or the last section once the page is scrolled to the end.
 *
 * `links` selects the anchors; `strip`, if given, is a horizontally scrolling container to keep
 * the current one visible in.
 */
export function useScrollSpy(links: string, strip?: string) {
  useEffect(() => {
    const anchors = [...document.querySelectorAll<HTMLAnchorElement>(links)];
    const sections = [...new Set(anchors.map((link) => link.hash.slice(1)))]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      // Page order, not link order: a timeline can list nested items after the last section.
      .sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1,
      );
    if (!sections.length) return;

    let current = "";
    let frame = 0;
    const update = () => {
      frame = 0;
      const atEnd =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const id = atEnd
        ? sections[sections.length - 1].id
        : (
            sections.findLast(
              (el) => el.getBoundingClientRect().top <= innerHeight * 0.4,
            ) ?? sections[0]
          ).id;
      if (id === current) return;
      current = id;
      for (const link of anchors)
        link.setAttribute("aria-current", String(link.hash === `#${id}`));
      if (strip) follow(document.querySelector(strip));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [links, strip]);
}

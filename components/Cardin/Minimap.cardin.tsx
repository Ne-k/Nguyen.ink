import { useEffect, useRef, useState, type CSSProperties } from "react";

type Bar = {
  top: number;
  height: number;
  left: number;
  width: number;
  tone?: string;
};

/**
 * VS Code's minimap: every line on the page drawn in miniature, in its syntax colour, with a
 * slider over the part in view. The slider rides a scroll timeline in CSS; clicking jumps there.
 * Decorative, since the tabs and the explorer already do the navigating.
 */
const Minimap = () => {
  const map = useRef<HTMLDivElement>(null);
  const [bars, setBars] = useState<Bar[]>([]);
  const [view, setView] = useState({ slider: 0, row: 4 });

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;

    const measure = () => {
      const height = map.current?.clientHeight ?? 0;
      if (!height) return; // hidden below xl
      const scale = height / document.documentElement.scrollHeight;
      const lines = [...main.querySelectorAll<HTMLElement>(".ln")];
      const lineHeight = parseFloat(getComputedStyle(lines[0]).lineHeight);

      setView({
        slider: innerHeight * scale,
        row: Math.max(3, lineHeight * scale),
      });
      setBars(
        lines.flatMap((line) => {
          const text = line.textContent?.trim() ?? "";
          if (!text) return [];
          const box = line.getBoundingClientRect();
          // The line's colour is its first token's: a key, a heading, a comment.
          const first = [...line.childNodes].find((n) => n.textContent?.trim());
          const tone =
            first instanceof Element
              ? first.className.match(/tk-\w+/)?.[0]
              : undefined;
          const indent = Number(line.style.getPropertyValue("--in")) || 0;
          return [
            {
              top: (box.top + scrollY) * scale,
              height: box.height * scale,
              left: 6 + indent * 4,
              width: Math.min(text.length, 70) * 0.75,
              tone,
            },
          ];
        }),
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      removeEventListener("resize", measure);
    };
  }, []);

  const jump = (event: React.MouseEvent) => {
    const box = map.current!.getBoundingClientRect();
    const fraction = (event.clientY - box.top) / box.height;
    scrollTo({
      top: fraction * document.documentElement.scrollHeight - innerHeight / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div
      aria-hidden="true"
      className="sticky top-[4.5rem] hidden h-[calc(100dvh-6rem)] self-start border-l border-od-line xl:block"
    >
      <div
        ref={map}
        onClick={jump}
        className="wb-map relative h-full cursor-pointer overflow-hidden"
        style={
          {
            "--h": `${view.slider}px`,
            "--row": `${view.row}px`,
          } as CSSProperties
        }
      >
        {bars.map((bar, i) => (
          <i
            key={i}
            className={bar.tone}
            style={{
              top: bar.top,
              height: bar.height,
              left: bar.left,
              width: bar.width,
            }}
          />
        ))}
        <span className="wb-slider" />
      </div>
    </div>
  );
};

export default Minimap;

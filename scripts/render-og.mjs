import fs from "fs/promises";
import path from "path";

import puppeteer from "puppeteer";
import sharp from "sharp";

const ROOT_DIR = path.resolve(process.cwd());
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const ASSET_DIR = path.join(PUBLIC_DIR, "assests");
const FONT_DIR = path.join(PUBLIC_DIR, "fonts");

const WIDTH = 1200;
const HEIGHT = 630;

// Embedded, because a page set with setContent sits on about:blank and will not load file:// fonts.
const fontData = async (file) =>
  `data:font/woff2;base64,${(await fs.readFile(path.join(FONT_DIR, file))).toString("base64")}`;
const MONO_500 = await fontData("ibm-plex-mono-latin-500-normal.woff2");
const SANS_600 = await fontData("ibm-plex-sans-latin-600-normal.woff2");

/**
 * Inlined, not linked: setContent leaves the document on about:blank, and
 * Chrome refuses to load file:// subresources from there.
 */
const inlineAvatar = async (px) => {
  const buffer = await sharp(path.join(ASSET_DIR, "avatar.png"))
    .resize(px, px)
    .png()
    .toBuffer();

  return `data:image/png;base64,${buffer.toString("base64")}`;
};

/** Same tokens as styles/globals.css and public/doc.css. */
const shell = (body) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: "IBM Plex Sans"; font-weight: 600; font-display: block;
    src: url("${SANS_600}") format("woff2"); }
  @font-face { font-family: "IBM Plex Mono"; font-weight: 500; font-display: block;
    src: url("${MONO_500}") format("woff2"); }

  * { box-sizing: border-box; margin: 0; }

  body {
    width: ${WIDTH}px; height: ${HEIGHT}px;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 64px 72px;
    background-color: #f2f1ec;
    background-image:
      linear-gradient(to right, rgba(20,21,19,0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(20,21,19,0.04) 1px, transparent 1px);
    background-size: 28px 28px;
    color: #4a4d46;
    font-family: "IBM Plex Sans", sans-serif;
  }

  .label {
    font-family: "IBM Plex Mono", monospace; font-weight: 500;
    font-size: 17px; letter-spacing: 0.12em; text-transform: uppercase;
  }

  .masthead {
    display: flex; align-items: center; gap: 14px;
    padding-bottom: 18px; border-bottom: 1px solid #141513; color: #141513;
  }

  .dot { width: 10px; height: 10px; background: #b4331d; }

  h1 {
    color: #141513; font-size: 78px; font-weight: 600;
    letter-spacing: -0.035em; line-height: 0.95;
  }

  .foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
  .foot .label { color: #666962; }

  .row { display: flex; align-items: center; gap: 56px; }
  .col { flex: 1; min-width: 0; }

  figure { width: 240px; flex: none; }
  figure .frame { width: 240px; height: 240px; border: 1px solid #cdc9bd; background: #e9e7df; }
  figure img { width: 100%; height: 100%; object-fit: cover; display: block; }
  figcaption { margin-top: 12px; color: #666962; font-size: 15px; white-space: nowrap; }
</style></head><body>${body}</body></html>`;

const avatar = await inlineAvatar(480);

const cards = [
  {
    output: "og-image.png",
    html: shell(`
      <div class="masthead"><span class="dot"></span><span class="label">cardin.nguyen.ink</span></div>
      <div class="row">
        <div class="col"><h1>I build backends, then take them apart.</h1></div>
        <figure>
          <div class="frame"><img src="${avatar}" alt=""></div>
          <figcaption class="label">Fig. 00 / Cardin Nguyen</figcaption>
        </figure>
      </div>
      <div class="foot">
        <span class="label">Backend developer / Cybersecurity student</span>
        <span class="label">West Linn, Oregon</span>
      </div>`),
  },
  {
    output: "og-nguyen.png",
    html: shell(`
      <div class="masthead"><span class="dot"></span><span class="label">nguyen.ink / index</span></div>
      <div class="row"><div class="col"><h1>Cardin and Dylan Nguyen.</h1></div></div>
      <div class="foot">
        <span class="label">cardin.nguyen.ink</span>
        <span class="label">dylan.nguyen.ink</span>
      </div>`),
  },
];

/*
 * One icon per host, each in its own site's language, drawn at 512 and
 * downsampled so stroke weights stay proportional:
 *
 *   cn  cardin.nguyen.ink is a VS Code window in One Dark, so its icon is
 *       "cn" in the editor face with the blue caret after it.
 *   dn  dylan.nguyen.ink is a Fusion 360 workspace, so its icon is the D
 *       from the hero sketch, extruded, on the canvas grey.
 *   n   nguyen.ink is the newsprint sheet: an ink "n" and the oxide square
 *       from the masthead.
 *
 * Two glyphs cannot hold up at 16px (the counters fill in), so the text marks
 * render a separate single-letter, heavier cut used for the 16px slot only.
 */
const MARK_PX = 512;

/*
 * Glyphs only, on a transparent ground. Centring happens after the render,
 * against the real ink bounding box: em-based nudges cannot account for side
 * bearings. `stroke` synthesises a heavier weight for the 16px cut, since a
 * 512-to-16 downsample leaves a washed-out ~1px stem.
 */
const textMarkHtml = ({ text, ink, accent, font, caret }, stroke = 0) => {
  const face =
    font === "mono"
      ? `font-family: "IBM Plex Mono"; font-weight: 500;`
      : `font-family: "IBM Plex Sans"; font-weight: 600;`;
  const tail =
    caret === "bar"
      ? `<span style="display:inline-block;width:${stroke ? 0.16 : 0.1}em;height:0.78em;margin-left:0.06em;background:${accent};vertical-align:-0.02em"></span>`
      : `<span style="display:inline-block;width:0.2em;height:0.2em;margin-left:0.05em;background:${accent}"></span>`;
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: "IBM Plex Mono"; font-weight: 500; font-display: block;
    src: url("${MONO_500}") format("woff2"); }
  @font-face { font-family: "IBM Plex Sans"; font-weight: 600; font-display: block;
    src: url("${SANS_600}") format("woff2"); }
  html, body { margin: 0; background: transparent; }
  .mark {
    width: ${MARK_PX}px; height: ${MARK_PX}px;
    display: flex; align-items: center; justify-content: center;
    color: ${ink}; ${face}
    font-size: 300px; line-height: 1; letter-spacing: -0.02em;
    -webkit-text-stroke: ${stroke}px ${ink};
    paint-order: stroke fill;
  }
</style></head>
<body><div class="mark">${text}${tail}</div></body></html>`;
};

/** Trims a glyph render to its ink, fits it to the tile fraction, and centres it on the ground. */
async function composeMark(glyphPng, ground, { widthFrac, heightFrac }) {
  const trimmed = await sharp(glyphPng).trim({ threshold: 8 }).toBuffer();
  const fitted = await sharp(trimmed)
    .resize({
      width: Math.round(MARK_PX * widthFrac),
      height: Math.round(MARK_PX * heightFrac),
      fit: "inside",
    })
    .toBuffer();
  return sharp({
    create: {
      width: MARK_PX,
      height: MARK_PX,
      channels: 4,
      background: ground,
    },
  })
    .composite([{ input: fitted, gravity: "center" }])
    .png()
    .toBuffer();
}

/*
 * The D from Dylan's hero sketch (a 25-wide stem and a radius-40 bowl), pushed
 * back along an oblique so its side shows below and to the right, the way an
 * extrude reads in the viewport. Pure geometry, so sharp rasterises it and no
 * font is involved. `edge` is the outline weight in profile units; the 16px cut
 * passes a heavier one so the outline survives the downsample.
 */
const extrudedD = (edge) => {
  const d = "M20 10 H45 A40 40 0 0 1 45 90 H20 Z";
  const [dx, dy, steps] = [14, 11, 32];
  const side = Array.from({ length: steps }, (_, i) => {
    const t = (steps - i) / steps;
    return `<path d="${d}" transform="translate(${(dx * t).toFixed(2)} ${(dy * t).toFixed(2)})" fill="#6f787f"/>`;
  }).join("");
  // content spans x 20..99, y 10..101; centre it in a square view with a little room around it
  const size = 112;
  const [cx, cy] = [59.5, 55.5];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${MARK_PX}" height="${MARK_PX}"
    viewBox="${cx - size / 2} ${cy - size / 2} ${size} ${size}">
    <rect x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" fill="#dfe3e6"/>
    <path d="${d}" transform="translate(${dx} ${dy})" fill="#6f787f" stroke="#1b1f22" stroke-width="${edge}" stroke-linejoin="round"/>
    ${side}
    <path d="${d}" fill="#f4f5f6" stroke="#1b1f22" stroke-width="${edge}" stroke-linejoin="round"/>
  </svg>`;
};

const marks = [
  {
    slug: "cn",
    ground: "#282c34",
    full: {
      text: "cn",
      ink: "#d7dae0",
      accent: "#528bff",
      font: "mono",
      caret: "bar",
    },
    small: {
      text: "c",
      ink: "#d7dae0",
      accent: "#528bff",
      font: "mono",
      caret: "bar",
    },
  },
  { slug: "dn", svg: { full: extrudedD(3), small: extrudedD(7) } },
  {
    slug: "n",
    ground: "#f2f1ec",
    full: {
      text: "n",
      ink: "#141513",
      accent: "#b4331d",
      font: "sans",
      caret: "square",
    },
    small: {
      text: "n",
      ink: "#141513",
      accent: "#b4331d",
      font: "sans",
      caret: "square",
    },
  },
];

async function main() {
  const browser = await puppeteer.launch({ headless: true });

  try {
    const page = await browser.newPage();
    await page.setViewport({
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 2,
    });

    for (const card of cards) {
      // "load" rather than networkidle0: the second card issues no requests at
      // all once the fonts are cached, and the idle watcher never settles.
      await page.setContent(card.html, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );

      const raw = await page.screenshot({ type: "png" });

      // Rendered at 2x for crisp type, then written back at the 1200x630 that
      // Open Graph actually wants, and palette-quantised to keep it small.
      const out = path.join(ASSET_DIR, card.output);
      await sharp(raw)
        .resize(WIDTH, HEIGHT)
        .png({ palette: true, quality: 90 })
        .toFile(out);

      const { size } = await fs.stat(out);
      console.log(
        `${card.output}  ${WIDTH}x${HEIGHT}  ${(size / 1024).toFixed(0)} KB`,
      );
    }

    /*
     * A portrait is unreadable at 32px, so the icons render from the mark
     * instead. Drawn at 512 and downsampled, which keeps the stroke weights
     * proportional at every size.
     */
    await page.setViewport({ width: MARK_PX, height: MARK_PX });

    const shoot = async (spec, stroke) => {
      await page.setContent(textMarkHtml(spec, stroke), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);

      return page.screenshot({ type: "png", omitBackground: true });
    };

    for (const mark of marks) {
      let full;
      let small;
      if (mark.svg) {
        full = await sharp(Buffer.from(mark.svg.full)).png().toBuffer();
        small = await sharp(Buffer.from(mark.svg.small)).png().toBuffer();
      } else {
        full = await composeMark(await shoot(mark.full, 0), mark.ground, {
          widthFrac: 0.74,
          heightFrac: 0.6,
        });
        small = await composeMark(await shoot(mark.small, 16), mark.ground, {
          widthFrac: 0.72,
          heightFrac: 0.66,
        });
      }

      for (const [size, source] of [
        [180, full],
        [32, full],
        [16, small],
      ]) {
        const name = `icon-${mark.slug}-${size}.png`;
        const out = path.join(ASSET_DIR, name);

        await sharp(source)
          .resize(size, size)
          .png({ compressionLevel: 9 })
          .toFile(out);

        const stat = await fs.stat(out);
        console.log(
          `${name}  ${size}x${size}  ${(stat.size / 1024).toFixed(1)} KB`,
        );
      }

      // The apex mark doubles as the legacy /favicon.ico fallback, since that
      // file is what any host serves before the per-page icons load.
      if (mark.slug === "n") await buildFavicon(full, small);
    }
  } finally {
    await browser.close();
  }
}

/**
 * The old .ico stored its entries as uncompressed BMP, which is how four small
 * icons reached 25 KB. ICO has allowed PNG payloads since Vista.
 */
async function buildFavicon(full, small) {
  // 16 takes the single-letter cut for the same reason the PNG set does.
  const sizes = [
    [16, small],
    [32, full],
    [48, full],
  ];
  const images = await Promise.all(
    sizes.map(([size, source]) =>
      sharp(source).resize(size, size).png({ compressionLevel: 9 }).toBuffer(),
    ),
  );

  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(sizes.length, 4);

  let offset = header.length + sizes.length * 16;
  const entries = sizes.map(([size], index) => {
    const entry = Buffer.alloc(16);
    entry[0] = size; // a 0 here would mean 256
    entry[1] = size;
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(images[index].length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += images[index].length;

    return entry;
  });

  const out = path.join(PUBLIC_DIR, "favicon.ico");
  await fs.writeFile(out, Buffer.concat([header, ...entries, ...images]));

  const { size } = await fs.stat(out);
  console.log(
    `favicon.ico  ${sizes.map(([px]) => px).join("/")}px  ${(size / 1024).toFixed(1)} KB`,
  );
}

main().catch((error) => {
  console.error("Failed to render social images:", error);
  process.exit(1);
});

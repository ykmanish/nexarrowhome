/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain <img>; next/image does not apply. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { BRAND, COURT, markDataUri } from "./brand";

/**
 * Share cards (Open Graph and X), made at build time by each route's
 * opengraph-image file: the page's own court and object, the logo, and the
 * page's label and title. The words are set by ImageResponse on a clear
 * ground, laid over the artwork, and saved as a JPEG, because the texture of
 * the courts would make a PNG too heavy for WhatsApp to preview.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/jpeg";

const LIGHT = ["sky", "lime", "mist"];

let assets;
function loadAssets() {
  // Literal paths, so the build traces these files and nothing else.
  assets ??= Promise.all([
    readFile(join(process.cwd(), "src/app/font/regular.otf")),
    readFile(join(process.cwd(), "src/app/font/satre.ttf")),
    readFile(join(process.cwd(), "public/brand/wordmark-ink.png")),
    readFile(join(process.cwd(), "public/brand/wordmark-white.png")),
  ]).then(([display, body, ink, white]) => ({
    display,
    body,
    ink: `data:image/png;base64,${ink.toString("base64")}`,
    white: `data:image/png;base64,${white.toString("base64")}`,
  }));
  return assets;
}

/** The object's place in the card, by its shape, and the width left for the title. */
const SPOTS = {
  wide: { left: 640, top: 44, box: [548, 440], words: 570 },
  tall: { left: 838, top: 36, box: [300, 558], words: 740 },
  square: { left: 700, top: 40, box: [460, 460], words: 640 },
};

async function place(sprite) {
  const file = sprite === "arrow" ? "arrow.webp" : `s_${sprite}.webp`;
  const image = sharp(await readFile(join(process.cwd(), "public/pictures", file)));
  const { width, height } = await image.metadata();
  const { left, top, box, words } = SPOTS[width === height ? "square" : width > height ? "wide" : "tall"];
  return { words, layer: { input: await image.resize(...box, { fit: "inside" }).toBuffer(), left, top } };
}

/** The court's own colour over its left side, so no white line runs through the words. */
function veil(ground) {
  const stop = (offset, opacity) => `<stop offset="${offset}" stop-color="${COURT[ground]}" stop-opacity="${opacity}"/>`;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_SIZE.width}" height="${OG_SIZE.height}"><linearGradient id="v">${stop(0.34, 0.94)}${stop(0.74, 0)}</linearGradient><path fill="url(#v)" d="M0 0h${OG_SIZE.width}v${OG_SIZE.height}H0z"/></svg>`,
  );
}

/** Shorter titles are set larger. */
function titleSize(title) {
  if (title.length <= 30) return 94;
  if (title.length <= 46) return 80;
  if (title.length <= 64) return 68;
  if (title.length <= 90) return 57;
  return 50;
}

export async function ogImage({ eyebrow, title, ground = "blue", sprite = "arrow" }) {
  const [{ display, body, ink, white }, object] = await Promise.all([loadAssets(), place(sprite)]);
  const light = LIGHT.includes(ground);

  const words = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 60px 60px",
          fontFamily: "Manrope",
          color: light ? BRAND.ink : BRAND.paper,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={markDataUri(light ? { fill: BRAND.paper } : undefined)} width={54} height={54} alt="" />
          <img src={light ? ink : white} width={201} height={28} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: "0.03em", textTransform: "uppercase" }}>{eyebrow}</div>
          <div
            style={{
              marginTop: 18,
              maxWidth: object.words,
              fontFamily: "Aeonik, Manrope",
              fontSize: titleSize(title),
              lineHeight: 1,
              letterSpacing: "-0.045em",
              // A title may carry its own line break.
              whiteSpace: "pre-wrap",
            }}
          >
            {title}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Aeonik", data: display, weight: 400, style: "normal" },
        { name: "Manrope", data: body, weight: 400, style: "normal" },
      ],
    },
  );

  const card = await sharp(await readFile(join(process.cwd(), "public/pictures", `ground-${ground}.webp`)))
    .resize(OG_SIZE.width, OG_SIZE.height, { fit: "cover" })
    // Mirrored, so the court's second colour lies behind the object and not
    // behind the words.
    .flop()
    .composite([
      { input: veil(ground), left: 0, top: 0 },
      object.layer,
      { input: Buffer.from(await words.arrayBuffer()), left: 0, top: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  return new Response(new Uint8Array(card), {
    headers: { "Content-Type": OG_TYPE, "Cache-Control": "public, max-age=86400" },
  });
}

/** A square image of the mark: the favicon family and the logo in structured data. */
export function markImage({ size, padding = 0.14, background = BRAND.paper, radius = 0 }) {
  const inner = Math.round(size * (1 - padding * 2));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background,
          borderRadius: radius,
        }}
      >
        <img src={markDataUri()} width={inner} height={inner} alt="" />
      </div>
    ),
    { width: size, height: size },
  );
}

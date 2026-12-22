/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain <img>; next/image does not apply. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { BRAND, markDataUri } from "./brand";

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

/** Shorter titles are set larger. */
function titleSize(title) {
  if (title.length <= 30) return 94;
  if (title.length <= 46) return 80;
  if (title.length <= 64) return 68;
  if (title.length <= 90) return 57;
  return 50;
}

export async function ogImage({ eyebrow, title, ground = "blue", sprite = "arrow" }) {
  const { display, body, ink, white } = await loadAssets();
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
              maxWidth: 660,
              fontFamily: "Aeonik, Manrope",
              fontSize: titleSize(title),
              lineHeight: 1,
              letterSpacing: "-0.045em",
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

  const art = join(process.cwd(), "public/art");
  const object = await sharp(await readFile(join(art, `s_${sprite}.webp`))).resize(500, 500).toBuffer();
  const card = await sharp(await readFile(join(art, `ground-${ground}.webp`)))
    .resize(OG_SIZE.width, OG_SIZE.height, { fit: "cover" })
    // Mirrored, so the court's second colour lies behind the object and not
    // behind the words.
    .flop()
    .composite([
      { input: object, left: 700, top: 48 },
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

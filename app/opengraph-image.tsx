import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Image d'aperçu quand le lien est partagé (WhatsApp, Instagram, LinkedIn…).
// Elle est générée une seule fois, au moment du build.

export const alt =
  "AMATOS. Besoin de matériel d’études ? Achetez ou louez livres et matériel d’études. Vendez ou louez ce que vous n’utilisez plus.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const polices = join(process.cwd(), "assets/fonts");
const interMedium = await readFile(join(polices, "inter-latin-500-normal.woff"));
const interExtraBold = await readFile(join(polices, "inter-latin-800-normal.woff"));
// Logo de l'en-tête (397 × 108 px)
const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/logo.png"))).toString("base64")}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px 0 96px",
          background: "#FDFCF9",
          color: "#000000",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendu par next/og, pas par le navigateur */}
          <img src={logo} alt="" width={221} height={60} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 44,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -3,
            }}
          >
            <span>Besoin de</span>
            <span>matériel d’études&nbsp;?</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 36,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#383522",
            }}
          >
            <span>Achetez ou louez livres et matériel d’études.</span>
            <span>Vendez ou louez ce que vous n’utilisez plus.</span>
          </div>
        </div>
        <svg width="230" height="230" viewBox="0 0 64 64">
          <g stroke="#5D1739" strokeWidth="7" strokeLinecap="round">
            <path d="M32 15v34" />
            <path d="m17.28 23.5 29.44 17" />
            <path d="m17.28 40.5 29.44-17" />
          </g>
        </svg>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interMedium, weight: 500, style: "normal" },
        { name: "Inter", data: interExtraBold, weight: 800, style: "normal" },
      ],
    },
  );
}

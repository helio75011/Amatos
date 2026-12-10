import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Image d'aperçu quand le lien est partagé (WhatsApp, Instagram, LinkedIn…).
// Elle est générée une seule fois, au moment du build.

export const alt = "AMATOS : loue le matos de tes études au lieu de l’acheter";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const polices = join(process.cwd(), "assets/fonts");
const interMedium = await readFile(join(polices, "inter-latin-500-normal.woff"));
const interExtraBold = await readFile(join(polices, "inter-latin-800-normal.woff"));

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          background: "#1B4332",
          color: "#FFFFFF",
          fontFamily: "Inter",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#52B788" }} />
          AMATOS
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 74,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -2,
          }}
        >
          Loue le matos de tes études au lieu de l’acheter
        </div>
        <div style={{ marginTop: 36, fontSize: 30, fontWeight: 500, color: "#D8F3DC" }}>
          Caméras, tablettes, livres… entre étudiants d’Île-de-France
        </div>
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

import { ImageResponse } from "next/og";

// Icône utilisée quand on ajoute le site à l'écran d'accueil d'un iPhone (même dessin que app/icon.svg).

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#5D1739",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <g stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round">
            <path d="M32 15v34" />
            <path d="m17.28 23.5 29.44 17" />
            <path d="m17.28 40.5 29.44-17" />
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}

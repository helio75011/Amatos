import { ImageResponse } from "next/og";

// Icône utilisée quand on ajoute le site à l'écran d'accueil d'un iPhone.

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
          background: "#1B4332",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path
            fill="#FFFFFF"
            fillRule="evenodd"
            d="M13 51 27.5 13h9L51 51h-8.6l-3-8H24.6l-3 8ZM27.3 36h9.4L32 23.8Z"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}

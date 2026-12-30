import React from "react";

export type TechIconKey =
  | "php"
  | "laravel"
  | "mysql"
  | "javascript"
  | "react"
  | "nextjs"
  | "html"
  | "css"
  | "tailwind"
  | "bootstrap"
  | "nodejs"
  | "python"
  | "flask"
  | "oracle"
  | "git"
  | "github"
  | "vscode"
  | "wordpress"
  | "excel"
  | "powerbi";

export function TechIcon({
  name,
  className = "h-7 w-7",
}: {
  name: TechIconKey;
  className?: string;
}) {
  switch (name) {
    case "php":
      return (
        <svg viewBox="0 0 36 24" className={className} fill="none">
          <ellipse cx="18" cy="12" rx="17" ry="10.5" fill="#777BB4" />
          <text
            x="18"
            y="15.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M3 5.5 6 4l3 1.5v7.2l6-3V6.8L18 5.3l3 1.5v4.4l-6 3v3.3l-6 3-6-3V5.5Z"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M3 5.5 6 7l3-1.5M6 7v7.5l3 1.5m0 4.5v-4.5l6-3m0-5.2 3 1.5 3-1.5M18 8.3v4.4m-9 3.3L6 14.5"
            stroke="#FF2D20"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" stroke="#4479A1" strokeWidth="1.7" />
          <path
            d="M4.5 6.2v5.4c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.2"
            stroke="#4479A1"
            strokeWidth="1.7"
          />
          <path
            d="M4.5 11.6V17c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-5.4"
            stroke="#F29111"
            strokeWidth="1.7"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <text
            x="14.5"
            y="18.5"
            textAnchor="middle"
            fill="#0C0A09"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10" fill="#111111" stroke="#FFFFFF" strokeWidth="1.4" />
          <path
            d="M8.5 16V8.2l8.8 10.6M15.5 8.2v5.3"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "html":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#E34F26" />
          <path
            d="M16 7.5H8.5l.3 3.2h6.9l-.5 5.1-3.2 1-3.2-1-.2-2.2"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "css":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#1572B6" />
          <path
            d="M8 7.5h8l-.4 3.3H9.5m6 0-.4 4.8-3.1 1-3.1-1-.2-2"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.12-2.15-4.6-2.15Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="2.5" y="3" width="19" height="18" rx="4.5" fill="#7952B3" />
          <text
            x="12"
            y="16.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            B
          </text>
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
            fill="#5FA04E"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.6H6.5S4 6.4 4 9.9c0 3.5 2.2 3.4 2.2 3.4h1.3v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.8S15.9 3 11.9 3Zm-1.7 1.2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.6h5.5S20 17.6 20 14.1c0-3.5-2.2-3.4-2.2-3.4h-1.3v1.7s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v2.6S8.1 21 12.1 21Zm1.7-1.2a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "flask":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M9 3h6M10 3v5.2L5.2 17.6A2.2 2.2 0 0 0 7.2 20.5h9.6a2.2 2.2 0 0 0 2-2.9L14 8.2V3"
            stroke="#FAF7F2"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.5 15h9" stroke="#E88C5D" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "oracle":
      return (
        <svg viewBox="0 0 36 24" className={className} fill="none">
          <rect
            x="2.5"
            y="6"
            width="31"
            height="12"
            rx="6"
            stroke="#F80000"
            strokeWidth="3.2"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="2.2"
            transform="rotate(45 12 2.2)"
            fill="#F05032"
          />
          <circle cx="10" cy="9.5" r="1.4" fill="#FFFFFF" />
          <circle cx="10" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="1.4" fill="#FFFFFF" />
          <path
            d="M10 10.9v3.2m0-4.6 3.8 2"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#FFFFFF">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );

    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M17.5 3.2 21 4.9v14.2l-3.5 1.7L9 13.4l-4.2 3.3L3 15.6l4-3.6-4-3.6L4.8 7.3 9 10.6l8.5-7.4Z"
            fill="#007ACC"
          />
          <path d="M17.5 7.4 11.4 12l6.1 4.6V7.4Z" fill="#0C0A09" opacity="0.45" />
        </svg>
      );

    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10" fill="#21759B" />
          <path
            d="M6.8 8.6 9.3 16l2.1-5.5 2.2 5.5 2.6-7.4"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "excel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="4" y="3" width="16" height="18" rx="3" fill="#217346" />
          <path
            d="M12 3h5a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-5V3Z"
            fill="#33C481"
            opacity="0.28"
          />
          <path
            d="M8.7 8.7 15.3 15.3m0-6.6-6.6 6.6"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "powerbi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect x="4.5" y="12" width="4" height="8.5" rx="1.2" fill="#C88A00" />
          <rect x="10" y="8" width="4" height="12.5" rx="1.2" fill="#E6AD10" />
          <rect x="15.5" y="3.8" width="4" height="16.7" rx="1.2" fill="#F2C811" />
        </svg>
      );
  }
}

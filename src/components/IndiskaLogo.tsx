import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface IndiskaLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const sizes = {
  sm: { icon: 28, font: "1rem", text: "1.05rem" },
  md: { icon: 36, font: "1.15rem", text: "1.25rem" },
  lg: { icon: 48, font: "1.5rem", text: "1.65rem" },
};

export default function IndiskaLogo({ variant = "dark", size = "md", showText = true }: IndiskaLogoProps) {
  const s = sizes[size];
  const textColor = variant === "light" ? "#fff" : "#0f172a";

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: size === "sm" ? 0.75 : 1.25 }}>
      <Box sx={{ width: s.icon, height: s.icon, flexShrink: 0 }}>
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          width={s.icon}
          height={s.icon}
        >
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0d7377" />
            </linearGradient>
            <linearGradient id="accentGrad" x1="60" y1="20" x2="60" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#e0f2f1" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Rounded square background */}
          <rect x="4" y="4" width="112" height="112" rx="26" fill="url(#logoGrad)" />

          {/* Subtle inner shadow / depth */}
          <rect x="4" y="4" width="112" height="112" rx="26" fill="url(#logoGrad)" opacity="0.15" />

          {/* Decorative circuit lines — top-left */}
          <circle cx="28" cy="28" r="3.5" fill="#ffffff" opacity="0.3" />
          <line x1="28" y1="31.5" x2="28" y2="44" stroke="#ffffff" strokeWidth="1.5" opacity="0.2" />
          <line x1="31.5" y1="28" x2="44" y2="28" stroke="#ffffff" strokeWidth="1.5" opacity="0.2" />

          {/* Decorative circuit lines — bottom-right */}
          <circle cx="92" cy="92" r="3.5" fill="#ffffff" opacity="0.3" />
          <line x1="92" y1="88.5" x2="92" y2="76" stroke="#ffffff" strokeWidth="1.5" opacity="0.2" />
          <line x1="88.5" y1="92" x2="76" y2="92" stroke="#ffffff" strokeWidth="1.5" opacity="0.2" />

          {/* "I" letterform — bold central pillar */}
          <rect x="46" y="26" width="28" height="68" rx="4" fill="url(#accentGrad)" />

          {/* Top serif / cap */}
          <rect x="32" y="26" width="56" height="12" rx="4" fill="url(#accentGrad)" />

          {/* Bottom serif / base */}
          <rect x="32" y="82" width="56" height="12" rx="4" fill="url(#accentGrad)" />

          {/* Diamond accent on the pillar */}
          <rect
            x="52"
            y="48"
            width="16"
            height="16"
            rx="2"
            transform="rotate(45 60 56)"
            fill="#0d9488"
            opacity="0.45"
          />
        </svg>
      </Box>
      {showText && (
        <Typography
          sx={{
            fontWeight: 800,
            color: textColor,
            fontSize: s.text,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          Indiska
        </Typography>
      )}
    </Box>
  );
}

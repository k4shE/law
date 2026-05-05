import { useState } from "react";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/lib/theme-store";
import { useIsMobile } from "@/lib/useMediaQuery";

export const FONT_INTER = '"Inter", "DM Sans", sans-serif';

export type AuthPalette = ReturnType<typeof getPalette>;

export function getPalette(theme: "light" | "dark") {
  if (theme === "dark") {
    return {
      mode: "dark" as const,
      bgGradient:
        "radial-gradient(ellipse at 30% 20%, #1a2a4d 0%, #11192f 40%, #0a1124 70%, #060b1a 100%)",
      cardBg: "rgba(20, 30, 56, 0.7)",
      cardBorder: "rgba(60, 80, 130, 0.35)",
      cardShadow:
        "0 24px 64px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.25)",
      brandPanelBg:
        "linear-gradient(135deg, rgba(28,42,75,0.6) 0%, rgba(18,28,52,0.6) 100%)",
      heading: "#e9efff",
      subtitle: "#8aa0ce",
      label: "#b3c2e0",
      paragraph: "#8aa0ce",
      inputBg: "rgba(13,21,40,0.55)",
      inputBgFocus: "rgba(13,21,40,0.85)",
      inputBorder: "rgba(60,80,130,0.45)",
      inputBorderFocus: "#3b82f6",
      inputColor: "#e9efff",
      iconIdle: "#5d72a0",
      iconFocus: "#60a5fa",
      brandTitle: "#7aa8ff",
      brandDesc: "#9ab0d6",
      footnote: "rgba(125, 150, 204, 0.45)",
      footer: "rgba(125, 150, 204, 0.45)",
      ghostBg: "transparent",
      ghostBgHover: "rgba(60, 80, 130, 0.18)",
      ghostBorder: "rgba(60, 80, 130, 0.5)",
      ghostText: "#9ab0d6",
      errorBg: "rgba(220, 38, 38, 0.12)",
      errorBorder: "rgba(220, 38, 38, 0.35)",
      errorText: "#fca5a5",
      blob1: "rgba(59, 130, 246, 0.10)",
      blob2: "rgba(59, 130, 246, 0.07)",
      blob3: "rgba(59, 130, 246, 0.05)",
      themeBtnBg: "rgba(60, 80, 130, 0.30)",
      themeBtnBorder: "transparent",
      themeBtnIcon: "#fbbf24",
      primary: "#3b82f6",
      primaryHover: "#2563eb",
    };
  }
  return {
    mode: "light" as const,
    bgGradient:
      "radial-gradient(ellipse at 30% 20%, #bfdbff 0%, #dceeff 40%, #e8f4ff 70%, #f0f7ff 100%)",
    cardBg: "rgba(255,255,255,.92)",
    cardBorder: "rgba(255,255,255,.95)",
    cardShadow:
      "0 24px 64px rgba(37,99,235,.13), 0 2px 8px rgba(0,0,0,.06)",
    brandPanelBg: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
    heading: "#0f172a",
    subtitle: "#64748b",
    label: "#374151",
    paragraph: "#64748b",
    inputBg: "#f8faff",
    inputBgFocus: "#ffffff",
    inputBorder: "#d1d5db",
    inputBorderFocus: "#2563eb",
    inputColor: "#0f172a",
    iconIdle: "#9BAABB",
    iconFocus: "#2563eb",
    brandTitle: "#2563eb",
    brandDesc: "#3d5a8a",
    footnote: "rgba(0,0,0,.3)",
    footer: "rgba(0,0,0,.35)",
    ghostBg: "transparent",
    ghostBgHover: "#f8faff",
    ghostBorder: "#e2e8f0",
    ghostText: "#64748b",
    errorBg: "#fef2f2",
    errorBorder: "#fca5a5",
    errorText: "#dc2626",
    blob1: "rgba(147,197,253,.45)",
    blob2: "rgba(147,197,253,.30)",
    blob3: "rgba(147,197,253,.20)",
    themeBtnBg: "#eef3ff",
    themeBtnBorder: "transparent",
    themeBtnIcon: "#2563eb",
    primary: "#2563eb",
    primaryHover: "#1d4ed8",
  };
}

export function ThemeToggle({ palette }: { palette: AuthPalette }) {
  const toggle = useThemeStore((s) => s.toggle);
  const [hovered, setHovered] = useState(false);
  const isDark = palette.mode === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={isDark ? "Гэрлэн горим" : "Харанхуй горим"}
      style={{
        width: 36,
        height: 36,
        borderRadius: 8,
        border: `1px solid ${palette.themeBtnBorder}`,
        background: hovered
          ? isDark
            ? "rgba(60,80,130,0.45)"
            : "#dbeafe"
          : palette.themeBtnBg,
        color: palette.themeBtnIcon,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 150ms",
      }}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

export function FieldLabel({
  palette,
  children,
}: {
  palette: AuthPalette;
  children: React.ReactNode;
}) {
  return (
    <label
      style={{
        display: "block",
        fontSize: 13,
        fontWeight: 500,
        color: palette.label,
        fontFamily: FONT_INTER,
        lineHeight: 1.4,
        marginBottom: 6,
        letterSpacing: 0,
      }}
    >
      {children}
    </label>
  );
}

export function TextInput({
  icon,
  palette,
  type,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactNode;
  palette: AuthPalette;
}) {
  const [focused, setFocused] = useState(false);
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";
  const effectiveType = isPassword ? (shown ? "text" : "password") : type;
  return (
    <div style={{ position: "relative" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            color: focused ? palette.iconFocus : palette.iconIdle,
            pointerEvents: "none",
            display: "flex",
            transition: "color 150ms",
          }}
        >
          {icon}
        </span>
      )}
      <input
        {...props}
        type={effectiveType}
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: `10px ${isPassword ? "40px" : "14px"} 10px ${icon ? "36px" : "14px"}`,
          border: `1px solid ${focused ? palette.inputBorderFocus : palette.inputBorder}`,
          borderRadius: 8,
          fontSize: 14,
          lineHeight: 1.4,
          color: palette.inputColor,
          background: focused ? palette.inputBgFocus : palette.inputBg,
          outline: "none",
          fontFamily: FONT_INTER,
          fontWeight: 400,
          transition: "border-color 150ms, background 150ms",
          ...props.style,
        }}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
      />
      {isPassword && (
        <button
          type="button"
          tabIndex={-1}
          aria-label={shown ? "Нууц үг нуух" : "Нууц үг харуулах"}
          onClick={() => setShown((s) => !s)}
          style={{
            position: "absolute",
            right: 8,
            top: "50%",
            transform: "translateY(-50%)",
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            color: focused ? palette.iconFocus : palette.iconIdle,
            transition: "color 150ms",
          }}
        >
          {shown ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      )}
    </div>
  );
}

export function PrimaryButton({
  children,
  loading,
  palette,
  style,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  palette: AuthPalette;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "11px 0",
        background: hovered ? palette.primaryHover : palette.primary,
        color: "#fff",
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 600,
        letterSpacing: 0,
        lineHeight: 1.4,
        border: "none",
        cursor: loading ? "default" : "pointer",
        fontFamily: FONT_INTER,
        opacity: loading ? 0.7 : 1,
        transition: "background 150ms, opacity 150ms",
        width: "100%",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  palette,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { palette: AuthPalette }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      {...props}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "10px 0",
        background: hovered ? palette.ghostBgHover : palette.ghostBg,
        color: palette.ghostText,
        border: `1px solid ${palette.ghostBorder}`,
        borderRadius: 8,
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 500,
        lineHeight: 1.4,
        letterSpacing: 0,
        fontFamily: FONT_INTER,
        transition: "background 150ms",
        width: "100%",
      }}
    >
      {children}
    </button>
  );
}

export function ErrorBanner({
  palette,
  children,
}: {
  palette: AuthPalette;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: palette.errorBg,
        border: `1px solid ${palette.errorBorder}`,
        borderRadius: 8,
        padding: "10px 14px",
        fontSize: 13,
        color: palette.errorText,
        fontFamily: FONT_INTER,
        lineHeight: 1.4,
        marginBottom: 16,
      }}
    >
      {children}
    </div>
  );
}

export function BrandPanel({ palette }: { palette: AuthPalette }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div
      style={{
        background: palette.brandPanelBg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 40px",
        gap: 24,
      }}
    >
      {logoError ? (
        <div
          style={{
            width: 110,
            height: 110,
            borderRadius: 16,
            background: "#1B3A6B",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 28px rgba(27,58,107,.28)",
          }}
        >
          <span
            style={{
              color: "#fff",
              fontSize: 30,
              fontWeight: 800,
              fontFamily: FONT_INTER,
            }}
          >
            ХЗ
          </span>
        </div>
      ) : (
        <img
          src="/logo.png"
          alt="Монгол Улсын Засгийн Газар"
          width={130}
          height={130}
          onError={() => setLogoError(true)}
          style={{ objectFit: "contain", borderRadius: 8 }}
        />
      )}

      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: palette.brandTitle,
            marginBottom: 12,
            lineHeight: 1.3,
            fontFamily: FONT_INTER,
            letterSpacing: 0,
          }}
        >
          ХЗДХ Хяналт
        </div>
        <div
          style={{
            fontSize: 14,
            color: palette.brandDesc,
            lineHeight: 1.8,
            fontFamily: FONT_INTER,
            fontWeight: 400,
          }}
        >
          Дотоод хяналт шалгалтын
          <br />
          үйл ажиллагааг нэгдсэн
          <br />
          системээр удирдан зохицуулна.
        </div>
      </div>

      <div
        style={{
          fontSize: 12,
          color: palette.footnote,
          textAlign: "center",
          fontFamily: FONT_INTER,
          marginTop: 4,
          lineHeight: 1.6,
        }}
      >
        Монгол Улсын Засгийн Газар
        <br />© 2026 он
      </div>
    </div>
  );
}

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: (palette: AuthPalette) => React.ReactNode;
}) {
  const theme = useThemeStore((s) => s.theme);
  const palette = getPalette(theme);
  const isMobile = useIsMobile();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: palette.bgGradient,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        fontFamily: FONT_INTER,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          top: "-15%",
          left: "-10%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.blob1} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          top: "40%",
          right: "-8%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.blob2} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          bottom: "5%",
          left: "30%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.blob3} 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: isMobile ? 16 : 24,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: isMobile ? 440 : 860,
            background: palette.cardBg,
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: 20,
            border: `1px solid ${palette.cardBorder}`,
            boxShadow: palette.cardShadow,
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: isMobile ? "28px 24px" : "44px 48px", position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: 20,
                right: 20,
              }}
            >
              <ThemeToggle palette={palette} />
            </div>

            <div style={{ marginBottom: 28 }}>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: palette.heading,
                  margin: 0,
                  marginBottom: 8,
                  lineHeight: 1.4,
                  letterSpacing: 0,
                  fontFamily: FONT_INTER,
                }}
              >
                {title}
              </h2>
              <p
                style={{
                  fontSize: 13,
                  color: palette.paragraph,
                  fontFamily: FONT_INTER,
                  lineHeight: 1.5,
                  margin: 0,
                  fontWeight: 400,
                }}
              >
                {subtitle}
              </p>
            </div>

            {children(palette)}
          </div>

          {!isMobile && <BrandPanel palette={palette} />}
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          padding: "10px 0 20px",
          fontSize: 12,
          color: palette.footer,
          position: "relative",
          zIndex: 1,
          fontFamily: FONT_INTER,
          lineHeight: 1.5,
        }}
      >
        © Бүх эрх хуулиар хамгаалагдсан 2026 он.
      </div>
    </div>
  );
}

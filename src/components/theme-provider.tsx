"use client";

import * as React from "react";

type Theme = "light" | "dark" | "system";

type ThemeProviderProps = {
  children: React.ReactNode;
  attribute?: string;
  defaultTheme?: Theme;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
};

const ThemeContext = React.createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
  mounted: boolean;
  systemTheme: Theme;
}>({
  theme: "light",
  setTheme: () => {},
  mounted: false,
  systemTheme: "light",
});

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  enableSystem = true,
  disableTransitionOnChange = true,
}: ThemeProviderProps) {
  const initialTheme = React.useMemo<Theme>(() => {
    if (typeof window === "undefined") {
      return defaultTheme;
    }

    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }

    return defaultTheme;
  }, [defaultTheme]);

  const [theme, setThemeState] = React.useState<Theme>(initialTheme);
  const [systemTheme, setSystemTheme] = React.useState<Theme>(
    () => (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  const setTheme = React.useCallback(
    (nextTheme: Theme) => {
      setThemeState(nextTheme);
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", nextTheme);
      }

      const html = document.documentElement;
      if (attribute === "class") {
        const resolved =
          nextTheme === "system" ? systemTheme : nextTheme;
        html.classList.remove("light", "dark");
        html.classList.add(resolved);
      } else {
        html.setAttribute(attribute, nextTheme);
      }

      if (disableTransitionOnChange) {
        html.classList.add("theme-transition-off");
        setTimeout(() => {
          html.classList.remove("theme-transition-off");
        }, 50);
      }
    },
    [attribute, systemTheme, disableTransitionOnChange]
  );

  React.useEffect(() => {
    if (typeof window === "undefined" || !enableSystem) {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      setSystemTheme(mediaQuery.matches ? "dark" : "light");
      if (theme === "system") {
        const html = document.documentElement;
        if (attribute === "class") {
          html.classList.remove("light", "dark");
          html.classList.add(mediaQuery.matches ? "dark" : "light");
        }
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [enableSystem, attribute, theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, mounted: typeof window !== "undefined", systemTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return React.useContext(ThemeContext);
}

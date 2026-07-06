"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * next-themes with class strategy: respects system preference by default and
 * writes the choice to <html class> before hydration, so there is no flash
 * of the wrong theme.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemesProvider>
  );
}

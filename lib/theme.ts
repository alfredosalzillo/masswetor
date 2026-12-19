"use client";

import { createTheme, type Theme } from "@mui/material/styles";

export const christmasTheme: Theme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: "var(--font-body), Arial, sans-serif",
    h1: {
      fontFamily: "var(--font-display), Georgia, serif",
      fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
      fontWeight: 700,
      lineHeight: 1.02,
      letterSpacing: "-0.045em",
    },
    h2: {
      fontFamily: "var(--font-display), Georgia, serif",
      fontSize: "2rem",
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
    },
    h3: {
      fontFamily: "var(--font-display), Georgia, serif",
      fontSize: "1.35rem",
      fontWeight: 700,
      lineHeight: 1.2,
    },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  palette: {
    primary: { main: "#1F5A46", dark: "#123B30", contrastText: "#F4FBF6" },
    secondary: { main: "#C43D4B", dark: "#9E2938", contrastText: "#FFF8F6" },
    warning: { main: "#F2C14E", contrastText: "#10231F" },
    background: { default: "#F3F8F4", paper: "#FFFFFF" },
    text: { primary: "#17352D", secondary: "#53685F" },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          boxShadow: "none",
          paddingInline: 20,
          "&:hover": { boxShadow: "none" },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { backgroundImage: "none", boxShadow: "none" },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
  },
});

export default christmasTheme;

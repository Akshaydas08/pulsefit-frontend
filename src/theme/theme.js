import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#B7F34A", contrastText: "#10130A" },
    secondary: { main: "#8EA64A" },
    background: { default: "#0B0D0B", paper: "#151815" },
    text: { primary: "#F3F5EF", secondary: "#9AA198" },
    divider: "#292E29",
    success: { main: "#B7F34A" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Roboto, Arial, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.04em" },
    h2: { fontWeight: 750, letterSpacing: "-0.03em" },
    h3: { fontWeight: 700, letterSpacing: "-0.025em" },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiCard: { styleOverrides: { root: { backgroundImage: "none", border: "1px solid #292E29" } } },
    MuiButton: { styleOverrides: { root: { borderRadius: 10 } } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 10 } } },
  },
});
export default theme;

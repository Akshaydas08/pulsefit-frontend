
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { AuthProvider } from "react-oauth2-code-pkce";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import { authConfig } from "./authConfig";

import App from "./App.jsx";
import { store } from "./store/store";

// Temporary default theme
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#00e676",
    },
    background: {
      default: "#0b0f0e",
      paper: "#151b18",
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider authConfig={authConfig}>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </Provider>
    </AuthProvider>
  </React.StrictMode>
);

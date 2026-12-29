import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import { buildId } from "./pendo-build";
import "./styles.css";

// Boot Novus by Pendo exactly once, before the app renders. The empty visitor id lets the
// agent pick up the previous visitor from its cookies or localStorage, or start a new
// anonymous visitor. AuthProvider identifies the signed-in user with pendo.identify.
pendo.initialize({
  buildId,
  visitor: { id: "" },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);

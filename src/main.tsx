import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

// Only initialize tempo devtools in development
if (import.meta.env.DEV) {
  import("tempo-devtools").then(({ TempoDevtools }) => {
    /* TempoDevtools.init() [deprecated] */;
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

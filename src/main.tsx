// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "animate.css";
import "../src/css/styles.css";
import "../src/css/genral.css";
import "../src/css/responsive.css";
import { App } from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
  </Provider>,
);

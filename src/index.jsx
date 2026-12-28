import React from "react";

import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "react-query";

import initializeAxios from "./apis/axios";
import App from "./App";
import "./commons/i18next";
import "./index.css";
import reportWebVitals from "./reportWebVitals";
import queryClient from "./utils/queryClient";

initializeAxios();

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);

reportWebVitals();

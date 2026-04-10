import ReactDom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";
// import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { StrictMode } from "react";

ReactDom.createRoot(document.getElementById("root")).render(
  <StrictMode>
  <BrowserRouter>
    {/* <ToastContainer /> */}
    <App />
  </BrowserRouter>
  </StrictMode>
);

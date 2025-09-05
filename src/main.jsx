import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import HomePage from './HomePage.jsx' //default import
// import {Abc} from './Header.jsx' // named import
import TicTacGame from "./TicTacGame.jsx"; //default import
import Practice from "./Practice.jsx";
import "./assets/style.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TicTacGame />
  </StrictMode>
);

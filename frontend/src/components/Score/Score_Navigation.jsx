/* die 3 Felder Gesamt, Gruppe, Gesellschaft */
"use client";
import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "../main.module.css";

export function ScoreNavigation() {
  const location = useLocation();
  const currentPath = location.pathname;
  const getBoxClass = (path) => `flex flex-row justify-center  py-5 w-full   ${
      currentPath === path ? "bg-[#C7DB00]" : "bg-[#D9D9D9] hover:bg-[#C7DB00]"
    }`;
return (
    <nav data-component="TippNav" className={styles.tippChoice}>
      
      {/* Gesamt */}
      <Link to="/score_gesamt" className={getBoxClass("/score_gesamt")}>
        <div>Gesamt</div>
      </Link>

      {/* Gruppe */}
      <Link to="/score_group" className={getBoxClass("/score_group")}>
        <div>Gruppe</div>
      </Link>

      {/* Gesellschaft */}
      <Link to="/score_company" className={`${getBoxClass("/score_company")}`}>

        <div>Gesellschaft</div>
      </Link>
    </nav>
  );
}

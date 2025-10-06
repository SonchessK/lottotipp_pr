"use client";

import React, { useEffect, useState } from "react";
import styles from "../main.module.css";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

export function TippNavigation() {
  const location = useLocation();
  const currentPath = location.pathname;
  const getBoxClass = (path) => `flex flex-row justify-center  py-5 w-full   ${
      currentPath === path ? "bg-[#C7DB00]" : "bg-[#D9D9D9] hover:bg-[#C7DB00]"
    }`;
return (
    <nav data-component="TippNav" className={styles.tippChoice}>
      
      {/* Gesamt */}
      <Link to="/tipps_gesamt" className={getBoxClass("/tipps_gesamt")}>
        <div>Gesamt</div>
      </Link>

      {/* Gruppe */}
      <Link to="/tipps_group" className={getBoxClass("/tipps_group")}>
        <div>Gruppe</div>
      </Link>

      {/* Gesellschaft */}
      <Link to="/tipps_company" className={`${getBoxClass("/tipps_company")}`}>

        <div>Gesellschaft</div>
      </Link>
    </nav>
  );
}



export default TippNavigation;
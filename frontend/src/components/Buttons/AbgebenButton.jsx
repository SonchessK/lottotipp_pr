"use client";


import React, { useState } from "react";

import styles from "./main.module.css";

function AbgebenButton() {
 const [clicked, setClicked] = useState(false);

const handleClick = () => {
    setClicked(true); 
};

return (
  <div className={styles.submitButton}>
    <button
      onClick={handleClick}
      disabled={clicked}
      className={`${styles.confButton} ${clicked ? styles.clicked : ""}`}
    >
      {clicked ? 'Abgegeben' : 'Abgeben'}
    </button>
  </div>
);
}

export default AbgebenButton;
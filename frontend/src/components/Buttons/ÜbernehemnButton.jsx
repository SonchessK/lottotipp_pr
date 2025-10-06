


import React, { useState } from "react";

import styles from "../main.module.css";

function UeberButton() {
const [clicked, setClicked] = useState(false);
const [isHovered, setIsHovered] = useState(false);
const handleClick = () => {
    setClicked(true); 
    setTimeout(() => setClicked(false), 2000)
};

return (
  
    <button
      onClick={handleClick}
      
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}

      className={styles.ueberButton}
    >
        <img  
                
        src={
        clicked
            ? "/icons/hack_light.svg"
            : isHovered
            ? "/icons/swap_light.svg"
            : "/icons/swap.svg"
        }

        alt="Übernehmen Icon" 
        className="inline w-5 h-5 mr-2 mb-1"/>
         {clicked ? "Übernommen!" : "Für alle übernehmen"}
      
    </button>
  
);
}

export default UeberButton;
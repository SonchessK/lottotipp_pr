import React, { useEffect, useState } from "react";
import styles from "../main.module.css";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import Popup from '../Buttons/InfoIcon';


function ResultHeader () {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  return (
 <div className={styles.tippContainer}>

      <div className={styles.headerTipp}>
        <h2 className={styles.spielplanTitle}>
          Spielergebnisse
        </h2>
        <button  onClick={() => setIsPopupOpen(true)} className="cursor-pointer">
        <img
          src="https://api.builder.io/api/v1/image/assets/13317e098190470a8014cfdf2190309d/4ea943d1a69c72a56fc4662cd82451c9bfc5de89?placeholderIfAbsent=true"
          alt="Score info icon"
          className="object-contain shrink-0 self-stretch my-auto w-6 aspect-square"
          
        />
       
        </button>
       <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)}></Popup>
      </div>
      <p className={styles.spielplanSubtitleOhne}>Auf dieser Seite findest Du die Ergebnisse
      und deine Tipps zu den gelaufenen Spielen. </p>
     <div className={styles.eventLine}>Fussbalfahrt 2026</div>
      </div>
  )
};

export default ResultHeader;
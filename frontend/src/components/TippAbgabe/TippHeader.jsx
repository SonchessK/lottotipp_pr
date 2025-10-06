import React, { useEffect, useState } from "react";
import styles from "../main.module.css";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import TippNav, { TippNavigation } from "./TippAbgabeNav";
import Popup from '../Buttons/InfoIcon';
import subtitleTexts from "../../assets/subtitleText";
import UeberButton from "../Buttons/ÜbernehemnButton";

function TippHeader({ children }) {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const text = subtitleTexts[location.pathname] || subtitleTexts['default'];
  return (
 <div className={styles.tippContainer}>

      <div className={styles.headerTipp}>
        <h2 className={styles.spielplanTitle}>
          Tippabgabe
        </h2>
        <button  onClick={() => setIsPopupOpen(true)} className="cursor-pointer mr-2">
        <img
          src="https://api.builder.io/api/v1/image/assets/13317e098190470a8014cfdf2190309d/4ea943d1a69c72a56fc4662cd82451c9bfc5de89?placeholderIfAbsent=true"
          alt="Score info icon"
          className="object-contain shrink-0 self-stretch my-auto w-6 aspect-square"
          
        />
       
        </button>
       <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)}></Popup>
      </div>
      <TippNavigation />
       <div className={styles.subtitleTexts}>
          <p className={styles.spielplanSubtitle}>
            {text.split('\n').map((line, index) => (
          <React.Fragment key={index}>
            {line}
            <br />
          </React.Fragment>
          ))}
        </p>
        <div className="sticky top-0 bg-white z-50 "> 
        <UeberButton />
        </div>
          {children}
          
        </div>
      
      </div>
  )
};

export default TippHeader;

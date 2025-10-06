import React, { useEffect, useState } from "react";
import styles from "../main.module.css";
import { useLocation } from "react-router-dom";
import infoTexts from "../../assets/infotext.jsx"; 
const Popup =({isOpen, onClose, children}) => {
 if (!isOpen) return null;
 const location = useLocation();
  
const text = infoTexts[location.pathname] || infoTexts['default'];

  return (
    <>

      <div className={styles.infoPopUp}>
        <div className={styles.titleCont}>
       <h1 className={styles.infoTitle}>Info</h1>
       <button className={styles.closeButton} onClick={onClose}>
        <img src="/icons/closeIcon.png" alt="Close Icon" />
       </button>
        </div>
         <div className={styles.infoText}>
          <p className={styles.infoTextContent}>
          {text.split('\n').map((line, index) => (
          <React.Fragment key={index}>
          {line}
          <br />
          </React.Fragment>
          ))}
        </p>
        {children}
      </div>

      </div>
     


        
    
    </>
  );
}

export default Popup; 

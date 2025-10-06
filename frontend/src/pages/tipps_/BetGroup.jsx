import React, { useEffect, useState } from "react";
import axios from 'axios';
import  BetDisplay, { AbgebenButton } from '../../components/TippAbgabe/TippAbgabe';
import styles from "../../components/main.module.css";
import TippHeader from '../../components/TippAbgabe/TippHeader';
import TippGroup from "../../components/TippAbgabe/TippAbgabeGroup";
function BetGroup() {
  return (
        <div className={styles.betDisplayContainer}>
    <TippHeader  />
    
   <TippGroup groupId = "1002" /> {/* Temporär, ohne Nutzerauthentifizierung */}
    <TippGroup groupId = "1003" /> {/* Temporär, ohne Nutzerauthentifizierung */}
   
 
      </div>
);
}
export default BetGroup;
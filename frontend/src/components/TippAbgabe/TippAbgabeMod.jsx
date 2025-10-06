"use client";

import React, { useState } from "react";
import styles from "../main.module.css";
import axios from "axios";

function ScoreDisplayMod() {
  const [leftInput, setLeftInput] = useState('');
  const [rightInput, setRightInput] = useState('');

  const [userID, setUserID] = useState('');
  const [clicked, setClicked] = useState(false);

  const token = localStorage.getItem('authToken');

  const handleLeftChange = (e) => {
    setLeftInput(e.target.value);
  };

  const handleRightChange = (e) => {
    setRightInput(e.target.value);
  };

  const handleUserChange = (e) => {
    setUserID(e.target.value);
  };
  /* const getTeamName = (teamId) => {
    try {
      const teamNames = await axios.get(
        "http://
    */

 
  const handleSaveScore = async () => {
    try {
      const response = await axios.post(
        "http://10.33.7.91:8000/api/bet/bet_post/",
        {
          predicted_team1_score: leftInput,
          predicted_team2_score: rightInput,
          user: userID, // Hier wird die Benutzer-ID verwendet
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        console.log("Score erfolgreich gespeichert!");
      } else {
        console.error("Fehler beim Speichern:", response.status);
      }
    } catch (error) {
      console.error("API-Fehler:", error);
    }
  };

  const handleClick = async () => {
    setClicked(true);
    await handleSaveScore();
  };

  return (
    <div className={styles.modscoreContainer}>
      <div className={styles.modscoreBackground}>
        <div className={styles.logo_left}>
          <img src="/pictures/bayern_logo.png" alt="Left Team Logo" />
        </div>
        <div className={styles.logo_right}>
          <img src="/pictures/Westlotto_logo.png" alt="Right Team Logo" />
        </div>

        <div className={styles.leftTeamSection}>
          <p className={styles.teamName_left}>
            Lotto Bayern
          </p>
          <input
            type="number"
            onChange={handleLeftChange}
            value={leftInput}
            placeholder="-"
            min="0"
            max="99"
            className={styles.modinputBox_left}
          />
        </div>

        <div className={styles.rightTeamSection}>
          <p className={styles.teamName_right}>WestLotto</p>
          <input
            type="number"
            onChange={handleRightChange}
            value={rightInput}
            placeholder="-"
            min="0"
            max="99"
            className={styles.modinputBox_right}
          />
        </div>
      </div>
      
      <div className={styles.matchInfo}>
        <p>Freitag, 26.09.2026</p>
        <p>Fußballplatz 1</p>
      </div>

      
      <div className={styles.userLabel}> { /*Eingabefeld für die Benutzer-ID temporär */ }
        <input
          type="text"
          name="user"
          placeholder="Benutzer-ID"
          value={userID}
          onChange={handleUserChange}
          required
        />
        </div>
      <AbgebenButton onClick={handleClick} clicked={clicked} />
      
    </div>
  );
}

function AbgebenButton({ onClick, clicked }) {
  return (
    <div className={styles.submitButton}>
      <button
        onClick={onClick}
        disabled={clicked}
        className={`${styles.confButton} ${clicked ? styles.clicked : ""}`}
      >
        {clicked ? "Abgegeben" : "Abgeben"}
      </button>
    </div>
  );
}

// ✅ Nur EIN default export erlaubt
export default ScoreDisplayMod;

// ✅ Named export für zusätzliche Komponenten
export { AbgebenButton };

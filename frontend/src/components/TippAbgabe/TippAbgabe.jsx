"use client";

import React, { useEffect, useState } from "react";
import styles from "../main.module.css";
import axios from "axios";
import { useResolvedPath } from "react-router-dom";

function BetDisplay({ gameId}) {
  const [leftInput, setLeftInput] = useState('');
  const [rightInput, setRightInput] = useState('');
  const [date, setDate] = useState('');
  const [pitch, setPitch] = useState('');
  const [userId, setUserID] = useState('');
  const [clicked, setClicked] = useState(false);
  const [game, setGame] = useState(null);
  const [team1, setTeam1] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
  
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

 
  const [isLocked, setIsLocked] = useState(false);

 

useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://10.33.7.91:8000/api/game/games/${gameId}/`, {
        headers: { 'Authorization': 'Token ' + token },
      });
      if (!res.ok) throw new Error('Fehler beim Laden der Spieldaten');
      const gameData = await res.json();
      setGame(gameData);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
  if (gameId) {
    fetchData();
  }
}, [gameId]);

useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://10.33.7.91:8000/api/team/team_get/${game?.team1}/`, {
        headers: { 'Authorization': 'Token ' + token },
      });
      if (!res.ok) throw new Error('Fehler beim Laden der Spieldaten');
      const team1 = await res.json();
      setTeam1(team1);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
 
  if (game?.team1) {
    fetchData();
  }
}, [game?.team1]);

const handleSaveScore = async () => {
  
    try {
      const response = await axios.post(
        "http://10.33.7.91:8000/api/bet/bet_post/",
        {
          leftScore: leftInput,
          rightScore: rightInput,
          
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


  if (loading) return <div>Lädt...</div>;
  if (error) return <div>{error}</div>;

  const handleClick = async () => {
    setClicked(true);// Sperrt das Button nach dem Klick
    setIsLocked(true); // Sperrt das Feld nach dem Klick
    await handleSaveScore();
  };

  // Format date (e.g., "2024-06-10T15:00:00Z" → "10.06.2024, 17:00")
  const formatDate = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={styles.scoreContainer}>
       {team1?.mixed === false && (
      <div className={styles.herrenTeam}>
      Herren
        </div>
      )}
      {team1?.mixed === true && (
      <div className={styles.mixedTeam}>
      Mixed
        </div>
      )}
      <div className={styles.scoreBackground}>
        <div className={styles.logo_left}>
          <img src={`/pictures/${game?.team1_name}.png`} alt="Left Team Logo" />
        </div>
        <div className={styles.logo_right}>
          <img src={`/pictures/${game?.team2_name}.png`} alt="Right Team Logo" />
        </div>

        <div
          className={
          team1?.mixed
            ? `${styles.leftTeamSection} ${styles.mixedBackgroundleft}`
            : styles.leftTeamSection
          }
        >
          <p
  className={
    game?.team1_name?.split(" ").length === 1
      ? `${styles.teamName_left} ${styles.teamName_left_single}`
      : styles.teamName_left
  }
>
  {game?.team1_name?.split(" ").map((word, index) => (
    <React.Fragment key={index}>
      {word}
      <br />
    </React.Fragment>
  ))}
</p>
          <input
            type="number"
            onChange={handleLeftChange}
            disabled={isLocked} // Deaktiviert das Eingabefeld, wenn gesperrt
            value={leftInput}
            placeholder="-"
            min="0"
            max="99"
            className={
          team1?.mixed
            ? `${styles.inputBox_left} ${styles.inputBox_mixed_left}`
            : styles.inputBox_left
          }
          />
        </div>

        <div className={
          team1?.mixed
            ? `${styles.rightTeamSection} ${styles.mixedBackgroundright}`
            : styles.rightTeamSection
          }>
          <p
  className={
    game?.team2_name?.split(" ").length === 1
      ? `${styles.teamName_right} ${styles.teamName_right_single}`
      : styles.teamName_right
  }
>
  {game?.team2_name?.split(" ").map((word, index) => (
    <React.Fragment key={index}>
      {word}
      <br />
    </React.Fragment>
  ))}
</p>

          <input
            type="number"
            onChange={handleRightChange}
            value={rightInput}
            disabled={isLocked} 
            placeholder="-"
            min="0"
            max="99"
            className={
          team1?.mixed
            ? `${styles.inputBox_right} ${styles.inputBox_mixed_right}`
            : styles.inputBox_right
          }
          />
        </div>
      </div>
      
      <div className={styles.matchInfo}>
        <p>{formatDate(game?.start_time)}</p>
        <p>Fußballplatz {game?.pitch_number}</p>
      </div>

      <AbgebenButton onClick={handleClick} clicked={clicked} />
    </div>
  );
}

function AbgebenButton({ onClick, clicked, isLocked }) {
  return (
    <div className={styles.submitButton}>
      <button
        onClick={() => {
        onClick(); 
      }}
        disabled={clicked || isLocked}
        className={`${styles.confButton} ${clicked ? styles.clicked : ""}`}
      >
        {clicked ? "Abgegeben" : "Abgeben"}
      </button>
    </div>
  );
}

// ✅ Nur EIN default export erlaubt
export default BetDisplay;

// ✅ Named export für zusätzliche Komponenten
export { AbgebenButton };

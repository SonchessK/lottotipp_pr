"use client";

import React, { useState, useEffect } from "react";
import styles from "../main.module.css";

function Result({ gameId }) {
  const [team1, setTeam1] = useState(null);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        let token = localStorage.getItem("authToken");
        if (!token) {
          const response = await fetch("http://10.33.7.91:8000/api-token-auth/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: "Admin", password: "WestLotto2025" }),
          });
          if (!response.ok) throw new Error("Authentifizierung fehlgeschlagen");
          const data = await response.json();
          token = data.token;
          localStorage.setItem("authToken", token);
        }

        const gameRes = await fetch(`http://10.33.7.91:8000/api/game/games/${gameId}/`, {
          headers: { Authorization: "Token " + token },
        });
        if (!gameRes.ok) throw new Error("Fehler beim Laden der Spieldaten");
        const gameData = await gameRes.json();
        setGame(gameData);

        if (gameData.team1) {
          const teamRes = await fetch(`http://10.33.7.91:8000/api/team/team_get/${gameData.team1}/`, {
            headers: { Authorization: "Token " + token },
          });
          if (!teamRes.ok) throw new Error("Fehler beim Laden der Teamdaten");
          const teamData = await teamRes.json();
          setTeam1(teamData);
        }

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [gameId]);

  if (loading) return <div>Lädt...</div>;
  if (error) return <div>{error}</div>;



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
          <label className={
                    team1?.mixed
                      ? `${styles.label_left} ${styles.inputBox_mixed_left}`
                      : styles.label_left
                    }>{game?.team1_score}</label>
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
          <label className={
                    team1?.mixed
                      ? `${styles.label_right} ${styles.inputBox_mixed_right}`
                      : styles.label_right
                    }>{game?.team2_score}</label>
        </div>
      </div>
      
      <div className={styles.matchInfo}>
        <p>{formatDate(game?.start_time)}</p>
        <p className={styles.deinTipp}>Dein Tipp: 2:1 "TODO"</p>
      </div>
    </div>
  );
}

export default Result;



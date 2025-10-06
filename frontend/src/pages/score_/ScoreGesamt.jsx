/* die besten Scores und Spielernamen werden aufgelistet */
"use client";
import * as React from "react";
import { ScoreNavigation } from "../../components/Score/Score_Navigation";
import { UserScoreEntry } from "../../components/Score/Score_UserScoreEntry";
import { LeaderboardItem } from "../../components/Score/Score_rankedUsers";
import axios from "axios";
import styles from "../../components/main.module.css";
import Popup from '../../components/Buttons/InfoIcon';
import ScoreHeader from "../../components/Score/ScoreHeader";

function ScoreGesamt() {
  const [ score, setScore ] = React.useState([]);
  const [isPopupOpen, setIsPopupOpen] = React.useState(false);

  // fetch the scores from the API
  React.useEffect(() => {
    const token = localStorage.getItem('authToken');
    axios.get("http://10.33.7.91:8000/api/score/score", {
      headers: { 'Authorization': 'Token ' + token },})
    .then((response) => { setScore(response.data);})
    .catch((error) => {console.error("Fehler beim Abrufen der Scores:", error);});
  }, [] );

  return (
    <div className={styles.betDisplayContainer}>
    <ScoreHeader />

    
    {/* Aktuellen User laden */}
      <UserScoreEntry name="tester02" score="200" isCurrentUser={true} />

      {/* Scores laden */}
      <section data-component="rankedUserScore" className="w-full">
       {/*} {score.map((score_score, index) => (
          <LeaderboardItem
            key={index}
            name={score_score.username}
            score={score_score.score}
            maxWidth="max-w-[326px]"
          />
        ))}*/}
        <LeaderboardItem name="Spieler1" score="1500" company="Lotto Bayern" maxWidth="max-w-[326px]" />
        <LeaderboardItem name="Spieler2" score="1400" company="WestLotto" maxWidth="max-w-[326px]" />
        <LeaderboardItem name="Spieler3" score="1300" company="Lotto Sachsen" maxWidth="max-w-[326px]" />
        <LeaderboardItem name="Spieler4" score="1200" company="WestLotto" maxWidth="max-w-[326px]" />
      </section>
    </div>
  );
}

export default ScoreGesamt;


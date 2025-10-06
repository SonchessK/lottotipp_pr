/* die zB 10 besten Scores und Spielernamen werden aufgelistet */
"use client";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams  } from "react-router-dom";
import { UserScoreEntry } from "../../components/Score/Score_UserScoreEntry";
import { LeaderboardItem } from "../../components/Score/Score_rankedUsers";
import ScoreGroup from "../../components/Score/Score_NavigationDropdownGroup";
import styles from "../../components/main.module.css";
import ScoreHeader from "../../components/Score/ScoreHeader";


function ScoreGroupPageSpec() {
  /*const [selectedGroupname, setSelectedGroupname] = React.useState("Gruppenname1");*/
    const [group, setGroup] = useState(null);
       const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);
      const { groupId } = useParams();
      const token = localStorage.getItem('authToken');
    
useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://10.33.7.91:8000/api/group/group/${groupId}/`, {
        headers: { 'Authorization': 'Token ' + token },
      });
      if (!res.ok) throw new Error('Fehler beim Laden der Spieldaten');
      const groupData = await res.json();
      setGroup(groupData);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };
  if (groupId) {
    fetchData();
  }
}, [groupId]);
  return (
    <div className={styles.betDisplayContainer}>
    <ScoreHeader />
    <div className={styles.groupTitleScore}> <div className={styles.groupName}>{group?.name} </div>
       <button className={styles.backButton} onClick={() => window.history.back()}>
               <img 
               src="/icons/pfeil_back.svg"
               className={styles.backIcon}
               alt="Back"
               >
     
               </img>
             </button>
    </div>
      <UserScoreEntry name="tester02" score="50" isCurrentUser={true} />
      <section data-component="rankedUserScore" className="w-full">
        <LeaderboardItem name="Florian Wirtz" score="20" maxWidth="max-w-[326px]" />
         <LeaderboardItem name="Florian 2" score="16" maxWidth="max-w-[326px]" />
          <LeaderboardItem name="Florian 3" score="13" maxWidth="max-w-[326px]" />
           <LeaderboardItem name="Florian 4" score="10" maxWidth="max-w-[326px]" />
      </section>
    </div>
  );
}

export default ScoreGroupPageSpec;


/* die zB 10 besten Scores und Spielernamen werden aufgelistet */
"use client";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams  } from "react-router-dom";
import { UserScoreEntry } from "../../components/Score/Score_UserScoreEntry";
import { LeaderboardItem } from "../../components/Score/Score_rankedUsers";
import ScoreGroup from "../../components/Score/Score_NavigationDropdownGroup";
import styles from "../../components/main.module.css";
import ScoreHeader from "../../components/Score/ScoreHeader";


function ScoreGroupPage() {
  /*const [selectedGroupname, setSelectedGroupname] = React.useState("Gruppenname1");*/
const { groupId } = useParams();
const [group, setGroup] = useState(null);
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

    {/* Navigation */}

      <ScoreGroup /*selectedGroupname={selectedGroupname} setSelectedGroupname={setSelectedGroupname}*/ groupId="1002" />
      <ScoreGroup groupId="1003" />
      
    </div>
  );
}

export default ScoreGroupPage;


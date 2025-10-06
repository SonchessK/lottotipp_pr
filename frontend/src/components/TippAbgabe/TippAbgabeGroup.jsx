import React, { useEffect, useState } from "react";
import axios from 'axios';
import  BetDisplay, { AbgebenButton } from './TippAbgabe';
import styles from "../main.module.css";
import TippHeader from './TippHeader';
import { Route } from "react-router-dom";
function TippGroup({ groupId}) {
    const [group, setGroup] = useState(null);
       const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);
      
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
        
     
          <button className={styles.groupBlock} onClick={Route => window.location.href=`/tipps_group/${groupId}`}>
            {group?.name}
          </button>
   
     
  
);
}
export default TippGroup;
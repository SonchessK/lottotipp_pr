import React, { useState, useEffect } from 'react';
import axios from 'axios';
import  BetDisplay, { AbgebenButton } from '../../components/TippAbgabe/TippAbgabe';
import styles from "../../components/main.module.css";
import TippHeader from '../../components/TippAbgabe/TippHeader';

function BetCompany() {
const [gameIds, setGameIds] = useState([]);

useEffect(() => {
    const token = localStorage.getItem('authToken');
 const fetchGameIds = async () => {
      try {
        const response = await axios.get('http://10.33.7.91:8000/api/game/games/', {
          headers: {
            Authorization: `Token ${token}`
          }
        });

        const ids = response.data.map(game => game.id);
        setGameIds(ids);
      } catch (error) {
        console.error('Fehler beim Laden der Game-IDs:', error);
      }
    };


    fetchGameIds();

  }, []);

  return (
    
     

<div className={styles.betDisplayContainer}>
      <TippHeader />
      {gameIds.map(id => (
        <BetDisplay key={id} gameId={id.toString()} />
      ))}
    </div>


  
);
}
export default BetCompany;
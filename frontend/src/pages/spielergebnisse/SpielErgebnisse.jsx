
import Result from '../../components/SpielErgebnisse/Result';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from "../../components/main.module.css";
import ResultHeader from '../../components/SpielErgebnisse/ResultHeader';



function SpielErgebnisse() {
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
        const status = response.data.map(game => game.status);
        setGameIds(ids);
      } catch (error) {
        console.error('Fehler beim Laden der Game-IDs:', error);
      }
    };


    fetchGameIds();

  }, []);

  return (
    
     

<div className={styles.betDisplayContainer}>
      <ResultHeader />
      {gameIds.map(id => (
        <Result key={id} gameId={id.toString()} />
      ))}
    </div>


  
);
}


export default SpielErgebnisse;
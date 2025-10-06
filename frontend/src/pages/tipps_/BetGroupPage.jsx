import React, { useEffect, useState } from "react";
import styles from "../../components/main.module.css";
import axios from "axios";
import { Link, useLocation, useParams  } from "react-router-dom";
import Popup from '../../components/Buttons/InfoIcon';
import BetDisplay from "../../components/TippAbgabe/TippAbgabe";

function TippsGroupPage() {
  const { groupId } = useParams();
  const location = useLocation();
  const currentPath = location.pathname;
  const [isPopupOpen, setIsPopupOpen] = useState(false);
      const [group, setGroup] = useState(null);
         const [loading, setLoading] = useState(true);
          const [error, setError] = useState(null);
        
        const token = localStorage.getItem('authToken');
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
    <div>
       <div className={styles.tippContainer}>

      <div className={styles.headerTipp}>
        <h2 className={styles.spielplanTitle}>
          Tippabgabe
        </h2>
        <button  onClick={() => setIsPopupOpen(true)} className="cursor-pointer">
        <img
          src="https://api.builder.io/api/v1/image/assets/13317e098190470a8014cfdf2190309d/4ea943d1a69c72a56fc4662cd82451c9bfc5de89?placeholderIfAbsent=true"
          alt="Score info icon"
          className="object-contain shrink-0 self-stretch my-auto w-6 aspect-square"
          
        />
       
        </button>
       <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)}></Popup>
      </div>
      </div>
      <div className={styles.groupBlockPage}> 
        <button className={styles.backButton} onClick={() => window.history.back()}>
          <img 
          src="/icons/pfeil_back.svg"
          className={styles.backIcon}
          alt="Back"
          >

          </img>
        </button>
        {group?.name}
        </div>
        <div className={styles.betDisplayContainer}>
      
      {gameIds.map(id => (
        <BetDisplay key={id} gameId={id.toString()} />
      ))}
    </div>
    </div>
  );
}

export default TippsGroupPage;

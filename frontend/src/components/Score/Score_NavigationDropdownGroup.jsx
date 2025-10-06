/* die 3 Felder Gesamt, Gruppe, Gesellschaft mit DropDown Menü für Gruppe*/
"use client";

import { Link, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../main.module.css";

{/*export function ScoreNavigationDropdownGroup({ selectedGroupname, setSelectedGroupname }) {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isOpen, setIsOpen] = React.useState(false);
  //const [groupNames, setGroupNames] = React.useState([]);

  const getBoxClass = (path) => `flex flex-col justify-center px-10 py-5 flex-1 ${
      currentPath === path ? "bg-[#C7DB00]" : "bg-[#D9D9D9] hover:bg-[#C7DB00]"
    }`;

  {/*
  React.useEffect(() => {
    const token = localStorage.getItem('authToken');
    axios.get("http://10.33.7.91:8000/api/userGroupMapping/userGroupMapping/", {
      headers: { 'Authorization': 'Token ' + token },})
    .then((response) => { 
      //extract group names from the response
      const groupnames = response.data.map(item => item.groupname);
      setGroupNames(groupnames);
    })
    .catch((error) => {console.error("Fehler beim Abrufen der Gruppennamen:", error);});
  }, [] ); 

  return (
    <div data-component="ScoreNavbar" className={"flex flex-col items-start w-full justify-start mx-auto"}>
     

      
      <div data-component="DropdownMenu" className="relative mt-2 w-[232px]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-3xl bg-[#D9D9D9] h-[39px] w-full flex items-center justify-between px-4 ml-5 font-bold"
        >
          {selectedGroupname}
          <span className="ml-2">&#9660;</span>
        </button>

        {isOpen && (
          <ul className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg  overflow-y-auto max-h-15">
            {["Gruppenname1", "Gruppenname2", "Gruppenname3"].map((name) => (
              <li
                key={name}
                onClick={() => {
                  setSelectedGroupname(name);
                  setIsOpen(false);
                }}
                className="px-4 py-2 hover:bg-[#C7DB00] cursor-pointer"
              >
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
*/}
function ScoreGroup({ groupId}) {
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
        
     
          <button className={styles.groupBlock} onClick={Route => window.location.href=`/score_group/${groupId}`}>
            {group?.name}
          </button>
   
     
  
);
}
export default ScoreGroup;


/* die 3 Felder Gesamt, Gruppe, Gesellschaft mit DropDown Menü für Gesellschaft*/
"use client";
import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import styles from "../main.module.css";

export function ScoreNavigationDropdownTeam({ selectedCompanyname, setSelectedCompanyname }) {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isOpen, setIsOpen] = React.useState(false);
  const [companyName, setCompanyName] = React.useState([]);

  const getBoxClass = (path) => `flex flex-col justify-center px-10 py-5 flex-1 ${
      currentPath === path ? "bg-[#C7DB00]" : "bg-[#D9D9D9] hover:bg-[#C7DB00]"
    }`;

  // Fetch companyname from the API
  React.useEffect(() => {
    const token = localStorage.getItem('authToken');
    axios.get("http://10.33.7.91:8000/api/company/company", {
      headers: { 'Authorization': 'Token ' + token },})
    .then((response) => { 
      const names = response.data.map(company => company.name);
      setCompanyName(names);
    })
    .catch((error) => {console.error("Fehler beim Abrufen der Gesellschaften:", error);});
  }, [] );

  return (
    <div data-component="ScoreNavbar" className="flex flex-col items-start w-full text-center font-bold">
       
      {/* Dropdown Menü */}
      <div data-component="DropdownMenu" className="relative mt-2 w-[232px]">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-3xl bg-[#D9D9D9] h-[39px] w-full flex items-center justify-between px-4 ml-5 font-bold"
        >
          {selectedCompanyname}
          <span className="ml-2">&#9660;</span>
        </button>

        {isOpen && (
          <ul className="absolute z-10 w-full mt-1 bg-white border rounded shadow-lg overflow-y-auto max-h-60">
            {companyName.map((name) => (
              <li
                key={name}
                onClick={() => {
                  setSelectedCompanyname(name);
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



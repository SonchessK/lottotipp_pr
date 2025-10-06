import { styled } from "@mui/material/styles";
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "../main.module.css";

function Navbar() {
    const location = useLocation();
  const path = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const hideButtons = path === '/' || path === '/login' || path === '/signup';
  const menuRef = useRef(null);
  const userRef = useRef(null);

  // Klick außerhalb schließt Menüs
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header data-component="Navbar" className="bg-[#C7DB00] shadow-md relative z-50">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Hamburger-Menü */}
        <div data-component="HamburgerMenu" className="relative"
          ref={menuRef}
        >
          {!hideButtons && (
         
          
        <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
            >
              <span className={`${styles.line} ${styles.top}`}></span>
              <span className={`${styles.line} ${styles.middle}`}></span>
              <span className={`${styles.line} ${styles.bottom}`}></span>
        </button>

        )}
          {menuOpen &&  (
            <div className="absolute top-12 left-0 bg-[#C7DB00] text-[#00391E] font-bold shadow-lg rounded-md w-48">
              <ul className="flex flex-col p-2 space-y-2 text-center">
                <li><Link to="/homepage" className="hover:text-white " onClick={() => setMenuOpen(false)}>Homepage</Link></li>
                <li><Link to="/tipps_gesamt" className="hover:text-white" onClick={() => setMenuOpen(false)}>Tippabgabe</Link></li>
                <li><Link to="/spielergebnisse" className="hover:text-white" onClick={() => setMenuOpen(false)}>Spielergebnisse</Link></li>
                <li><Link to="/matchSchedule" className="hover:text-white" onClick={() => setMenuOpen(false)}>Spielplan</Link></li>
                <li><Link to="/score_gesamt" className="hover:text-white" onClick={() => setMenuOpen(false)}>Mein Score</Link></li>
              </ul>
            </div>
          )}
        </div>

        {/* Titel */}
        <Link to="/" data-component="Titel" className={styles.lottotipp}>LottoTipp</Link>

        {/* Benutzer-Menü */}
        <div data-component="UserMenu" className="relative align-items-center justify-cernte margin-bottom-0"
          ref={userRef}
        >

           {!hideButtons && (
           <button onClick={() => setUserMenuOpen(true)} className="cursor-pointer">
            <img
              src="/icons/accounticon.svg"
              alt="Benutzerprofil"
              className="w-6 h-6 "
            />
          </button>
          )}
          {userMenuOpen && (
            <div className="absolute top-12 right-0 bg-[#C7DB00] text-[#00391E] font-bold shadow-lg rounded-md w-56">
              <ul className="flex flex-col p-2 space-y-2 text-center">
                <li><Link to="/profil" className="hover:text-white" onClick={() => setUserMenuOpen(false)}>Mein Profil</Link></li>
                <li><Link to="/score_gesamt" className="hover:text-white" onClick={() => setUserMenuOpen(false)}>Mein Score</Link></li>
                <li><Link to="/nachrichten" className="hover:text-white" onClick={() => setUserMenuOpen(false)}>Meine Nachrichten</Link></li>
                <li><Link to="/logout" className="hover:text-red-600" onClick={() => setUserMenuOpen(false)}>Abmelden</Link></li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;





//import React from 'react';
//import { Link } from 'react-router-dom';

//function Navbar() {
//  return (
    //<nav className="bg-green-500 p-4">
//      <div className="container mx-auto flex justify-between">
        //<Link to="/" className="text-white text-lg font-bold">Home</Link>
        //<Link to="/about" className="text-white text-lg font-bold">About</Link>
      //</div>
    //</nav>
  //);
//}
//
//export default Navbar;
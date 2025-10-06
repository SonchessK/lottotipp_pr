import React from 'react';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ReactKeycloakProvider, useKeycloak } from '@react-keycloak/web';
import LandingPage from './pages/LandingPage';
import About from './pages/Archiv/About';
import NotFound from './pages/NotFound';
import Navbar from './components/Navigation/Navbar';
import Footer from './components/Navigation/Footer';
import Bet from './pages/tipps_/Bet';
import Result from './pages/spielergebnisse/SpielErgebnisse'
import LoginForm from './components/Login/LoginWindow'; 
import Login from './pages/login/Login';
import SignForm from './pages/signup/Sign'; 
import ScoreDisplayMod from './components/TippAbgabe/TippAbgabeMod';
import "@fontsource/tilt-warp"; // Standard: 400 weight
import ScoreGroup from './pages/score_/ScoreGroup';
import ScoreGesellschaft from './pages/score_/ScoreGesellschaft';
import ScoreGesamt from './pages/score_/ScoreGesamt';
import MatchTable from './pages/matchSchedule/matchSchedule';
import BetGroup from './pages/tipps_/BetGroup';
import BetCompany from './pages/tipps_/BetCompany';
import TippGroupPage from './pages/tipps_/BetGroupPage';
import ScoreGroupPageSpec from './pages/score_/ScoreGroupPage';
function App() {
  /*const { keycloak, initialized } = useKeycloak();

  if (!initialized) return <div>Lade...</div>;

  if (!keycloak.authenticated) {
    keycloak.login(); // Optional: automatische Weiterleitung zur Login-Seite
    return <div>Weiterleitung zur Anmeldung...</div>;
  }
*/
  return (
    <div className="flex flex-col min-h-screen">
      


      <Router>
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/tipps_gesamt" element={<Bet />} />
            <Route path="/spielergebnisse" element={<Result />} />
            <Route path="/signup" element={<SignForm />} />
            <Route path="/mod/tipps" element={<ScoreDisplayMod />} />
            <Route path="/score_gesamt" element={<ScoreGesamt />} />
            <Route path="/login" element={<Login />} />
            <Route path="/score_group" element={<ScoreGroup />} />
            <Route path="/score_company" element={<ScoreGesellschaft />} />
            <Route path="/matchSchedule" element={<MatchTable />} />
            <Route path="/tipps_group" element={<BetGroup />} />
            <Route path="/tipps_company" element={<BetCompany />} />
            <Route path="/tipps_group/:groupId" element={<TippGroupPage />} />
            <Route path="/score_group/:groupId" element={<ScoreGroupPageSpec />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
}


export default App;
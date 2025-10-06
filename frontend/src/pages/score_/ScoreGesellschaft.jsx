/* die zB 10 besten Scores und Spielernamen werden aufgelistet */
"use client";
import * as React from "react";
import { UserScoreEntry } from "../../components/Score/Score_UserScoreEntry";
import { LeaderboardItem } from "../../components/Score/Score_rankedUsers";
import { ScoreNavigationDropdownTeam } from "../../components/Score/Score_NavigationDropdownTeam";
import axios from "axios";
import styles from "../../components/main.module.css";
import ScoreHeader from "../../components/Score/ScoreHeader";
import { ScoreNavigation } from "../../components/Score/Score_Navigation";

function ScoreGesellschaft() {
    // state to hold the selected company name, points, companies (initial: "WestLotto"), users, and scores
    const [selectedCompanyname, setSelectedCompanyname] = React.useState("WestLotto");
    const [points, setPoints ] = React.useState([]); // points of all teams
    const [companies, setCompanies] = React.useState([]); // companies info
    const [users, setUsers] = React.useState([]); // users info
    const [scores, setScores ] = React.useState([]); // current scores of the users
    const [currentPoints, setCurrentPoints] = React.useState([]); // current points of the selected company

    // fetch the points and companies from the API
    React.useEffect(() => {
    const token = localStorage.getItem("authToken"); // retrieve the token from local storage

    const fetchData = async () => {
      // fetch teams, companies, users, and scores in parallel
      try {
        const [teamResponse, companyResponse, userResponse, scoreResponse] = await Promise.all([
          axios.get("http://10.33.7.91:8000/api/team/team_get", {
            headers: { Authorization: "Token " + token },
          }),
          axios.get("http://10.33.7.91:8000/api/company/company", {
            headers: { Authorization: "Token " + token },
          }),
          axios.get("http://10.33.7.91:8000/api/users/", {
            headers: { Authorization: "Token " + token },
          }),
          axios.get("http://10.33.7.91:8000/api/score/score/", {
            headers: { Authorization: "Token " + token },
          }),
        ]);

        // set the fetched data to state-variables
        setPoints(teamResponse.data);
        setCompanies(companyResponse.data);
        setUsers(userResponse.data);
        setScores(scoreResponse.data);
      } catch (error) {
        console.error("Fehler beim Abrufen der Daten:", error);
      }
    };

    fetchData();
  }, []);

  // update currentPoints whenever selectedCompanyname, companies, or points change
  React.useEffect(() => {
    // find the current company by name
    const company = companies.find(c => c.name === selectedCompanyname);
    // if found, calculate total points of all teams in that company
    if (company) {
      const teamsOfCompany = points.filter(p => p.company === company.id);
      const totalPoints = teamsOfCompany.reduce((sum, team) => sum + team.points, 0);
      setCurrentPoints(totalPoints);
    } else {
      setCurrentPoints(null);
    }
  }, [selectedCompanyname, companies, points]);

  // compute filteredScores based on selectedCompanyname, companies, users, and scores
  // this will give the top 10 users of the selected company sorted by score
  const filteredScores = React.useMemo(() => {
  // Finde die ausgewählte Company
  const company = companies.find(c => c.name === selectedCompanyname);
  if (!company) return [];

  // Filtere alle Nutzer:innen, die zu dieser Company gehören
  const usersOfCompany = users.filter(u => u.company === company.id);

  // Erstelle eine Liste der Scores, die zu diesen Nutzer:innen gehören
  const result = scores
    .map(scoreEntry => {
      // Finde den passenden User über den username
      const user = usersOfCompany.find(u => u.username === scoreEntry.username);
      if (user) {
        return {
          username: user.username,
          score: scoreEntry.score,
        };
      }
      return null;
    })
    .filter(Boolean) // Entferne alle null-Werte
    .sort((a, b) => b.score - a.score) // Sortiere nach Score absteigend
    .slice(0, 6); // Nimm die Top 6
  console.log("Top 6 aus Company:", selectedCompanyname, result);
  return result;
}, [selectedCompanyname, companies, users, scores]);


  



  return (
    <div className={styles.betDisplayContainer}>
    <ScoreHeader />
    <div className={styles.CompanyTitleScore}>
      <img src="/pictures/WestLotto.png" className={styles.CompanyLogoScore} alt="Company Logo" />
      WestLotto
    </div>
    {/* Navigation */}
 

      {/*<ScoreNavigationDropdownTeam selectedCompanyname={selectedCompanyname} setSelectedCompanyname={setSelectedCompanyname} />*/}

      <UserScoreEntry name="tester02" score={currentPoints?.toString() ?? "0"} isCurrentUser={true} />

      <section data-component="rankedUserScore" className="w-full">
        {/**{filteredScores.map((user, index) => (
          <LeaderboardItem
            key={index}
            name={user.username}
            score={user.score}
            maxWidth="max-w-[326px]"
          />
        ))} */}
                <LeaderboardItem name="WLSpieler1" score="15"  maxWidth="max-w-[326px]" />
                <LeaderboardItem name="WLSpieler2" score="14"  maxWidth="max-w-[326px]" />
                <LeaderboardItem name="WLSpieler3" score="13"  maxWidth="max-w-[326px]" />
                <LeaderboardItem name="WLSpieler4" score="12"  maxWidth="max-w-[326px]" />
      </section>
    </div>
  );
}

export default ScoreGesellschaft;

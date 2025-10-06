import MatchTable from "../../components/Spielplan/Spielplan";
import styles from "../../components/main.module.css";

function MatchSchedule() {
  return (
    <div className="flex justify-flex-start h-full flex-col">
      <h1 className={styles.spielplanTitle}>Spielplan</h1>
      <p className={styles.spielplanSubtitle}> Hier findest Du alle anstehenden und vergangenen Spiele. 
        <br></br>Behalte den Überblick über Termine, Ergebnisse und plane deine Tipps rechtzeitig.</p>
      <MatchTable />
    </div>
  );
}


export default MatchSchedule;
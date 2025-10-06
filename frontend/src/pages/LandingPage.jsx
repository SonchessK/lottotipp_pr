import React from 'react';
import styles from "../components/main.module.css";


function LandingPage() {
  return (
  <div className={styles.container}>
    <div className={styles.titleBlock}>
      <p className={styles.titel1}>DLTB</p>
      <p className={styles.titel2}>FUSSBAL-</p>
      <p className={styles.titel3}>TURNIER</p>
    </div>
    <div className={styles.bodyContainer}>
      <p className={styles.bodyTitle}>
       HERZLICH
      </p>
      <p className={styles.bodyTitle}>
       WILLKOMMEN!
      </p>
      <p className={styles.bodyText}>
        Du bist Teil des Turniers - jetzt kannst du auch beim Tippspiel mitmischen! Hier kannst du dein Fußballwissen unter Beweis stellen und gegen andere Teilnehmer antreten.
      </p>
      <p className={styles.bodyPoint}> Was ist das Tippspiel? </p>
      <p className={styles.bodyText}> Unser Tippspiel begleitet das gesamte Turnier. Für jedes Spiel kannst du deinen Tipp abgeben - wer gewinnt, wie viele Tore fallen, vielleicht sogar das genaue Ergebnis? Punkte gibt's für richtige Tipps, und am Ende winken Ruhm, Ehre und vielleicht sogar ein kleiner Preis! </p>
      <p className={styles.bodyMarked}>Wichtig: </p>
      <p className={styles.bodyTextLine}>Es handelt sich nicht um Geldwetten! Das Tippspiel ist rein zum Spaß gedacht - ohne Einsatz, ohne Risiko.  </p>
      <p className={styles.bodyPoint}> Wer kann mitmachen? </p>
      <p className={styles.bodyText}> Alle, die am Turnier beteiligt sind oder mitfiebern - egal ob auf dem Platz oder am Spielfeldrand. Die Teilnahme ist kostenlos und macht richtig Spaß! </p>
    </div>

    <div className={styles.arrowContainer}>
      <img src="/icons/Arrow.png" alt="Arrow" />
      <button className={styles.loginButton} onClick={() => window.location.href = '/login'}>Jetzt tippen!</button>
    </div>
  </div>
  );
}

export default LandingPage;
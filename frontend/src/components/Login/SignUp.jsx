import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import styles from "../main.module.css";


function SignForm({ onSignup }) {
  const [vorname, setVorname] = useState('');
  const [nachname, setNachname] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [team_id, setTeamId] = useState('');
  const [token, setToken] = useState(null);
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Schritt 1: Authentifizieren und Token speichern
  const fetchAuthToken = async () => {
    try {
      const response = await fetch('http://10.33.7.91:8000/api-token-auth/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'Admin', password: 'WestLotto2025' }),
      });
      if (!response.ok) throw new Error('Authentifizierung fehlgeschlagen');
      const data = await response.json();
      localStorage.setItem('authToken', data.token);
      setToken(data.token);
      return data.token;
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // Schritt 2: Teams laden
  const fetchTeams = async (authToken) => {
    try {
      const response = await fetch('http://10.33.7.91:8000/api/company/company/', {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${authToken}`,
        },
      });
      if (!response.ok) throw new Error('Fehler beim Laden der Teams');
      const data = await response.json();
      setTeams(data);
    } catch (err) {
      setError(err.message);
    }
  };

  // useEffect to get token and teams on mount
  useEffect(() => {
    const getTokenAndTeams = async () => {
      const authToken = await fetchAuthToken();
      if (authToken) {
        await fetchTeams(authToken);
      }
    };
    getTokenAndTeams();
  }, []);

  // Schritt 3: Registrierung durchführen
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const authToken = await fetchAuthToken();
    if (!authToken) return;

    await fetchTeams(authToken);

    try {
      const response = await fetch('http://10.33.7.91:8000/api/users/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${authToken}`,
        },
        body: JSON.stringify({
          username,
          password,
          team_id,
          role_id: 0,
        }),
      });

      if (!response.ok) throw new Error('Registrierung fehlgeschlagen');

      onSignup && onSignup(authToken);
      navigate('/tipps_gesamt');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400;500&family=Prompt:wght@600;700&family=Ebrima:wght@400;700&display=swap" />
      <main className={styles.signContainer}>
        <div className={styles.logoContainer}>
          <svg
      width="204"
      height="61"
      viewBox="0 0 204 61"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '204px',
        height: '61px',
        position: 'relative',
        
      }}
    >
      <g clipPath="url(#clip0_321_231)">
        <mask
          id="mask0_321_231"
          style={{ maskType: 'luminance' }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="-2"
          width="204"
          height="66"
        >
          <path d="M204 -2H0V64H204V-2Z" fill="white"></path>
        </mask>
        <g mask="url(#mask0_321_231)">
          <g filter="url(#filter0_d_321_231)">
            <path
              d="M47.9059 55.4736C47.6335 55.5005 47.357 55.5143 47.0769 55.5143C44.3259 55.5143 41.9056 54.1837 40.5048 52.1701L0 -2H204L184.035 39.2622C183.06 42.224 180.153 44.3878 176.698 44.4524L176.695 44.4538L47.9059 55.4736Z"
              fill="#C7DB00"
            ></path>
          </g>
          <path
            d="M109.024 26.7202C109.024 26.9854 108.825 27.3086 108.581 27.4411L105.447 29.1426L102.313 30.8422C102.067 30.9747 101.671 30.9747 101.428 30.8422L98.2943 29.1426L95.1597 27.4411C94.9149 27.3086 94.718 26.9854 94.718 26.7202V19.9181C94.718 19.653 94.9165 19.3298 95.1597 19.1972L98.2943 17.4976L101.428 15.7961C101.674 15.6636 102.07 15.6636 102.313 15.7961L105.447 17.4976L108.581 19.1972C108.827 19.3298 109.024 19.653 109.024 19.9181V26.7202Z"
            fill="white"
          ></path>
          <path
            d="M102.271 30.0345C102.034 30.1471 101.67 30.1416 101.445 30.0181L95.891 27.0039C95.665 26.8677 95.4869 26.568 95.4869 26.3193V23.3195V20.7083C95.4869 20.6284 95.5316 20.5594 95.5991 20.5213C95.6689 20.4831 95.7576 20.4795 95.8329 20.5213L107.49 26.8259C107.568 26.8677 107.608 26.9439 107.606 27.022C107.602 27.0928 107.561 27.1618 107.49 27.1999L102.681 29.8093L102.273 30.0327L102.271 30.0345Z"
            fill="#000066"
          ></path>
          <path
            d="M103.104 23.5065C103.021 23.4611 102.978 23.374 102.99 23.2904C103 23.2269 103.038 23.1669 103.104 23.1324L107.914 20.5249C107.991 20.4831 108.082 20.4886 108.151 20.5285C108.215 20.5667 108.257 20.6339 108.257 20.712V25.9306C108.257 26.0106 108.213 26.0796 108.145 26.1177C108.076 26.1558 107.987 26.1594 107.911 26.1177L103.102 23.5065H103.104Z"
            fill="#006600"
          ></path>
          <path
            d="M96.2707 19.428L101.441 16.6207C101.677 16.4917 102.061 16.4917 102.297 16.6207L107.466 19.428C107.539 19.4679 107.58 19.5387 107.582 19.6132C107.582 19.6895 107.541 19.7639 107.466 19.8038L102.104 22.7128C102.035 22.751 101.953 22.7727 101.868 22.7727C101.783 22.7727 101.704 22.751 101.634 22.7146L96.2684 19.8057C96.1915 19.7639 96.1507 19.6876 96.1531 19.6095C96.157 19.5387 96.197 19.4697 96.2684 19.4316L96.2707 19.428Z"
            fill="#CC0000"
          ></path>
          <path
            d="M78.9598 16.6186C80.1806 16.6186 81.6879 16.9055 82.8475 17.4322L82.2677 20.3502C81.6204 19.8436 80.3258 19.3951 79.4619 19.3951C78.8131 19.3951 77.9493 19.7165 77.9493 20.4609C77.9493 21.2055 78.6757 21.4815 79.3387 21.7048C79.6016 21.7938 79.713 21.8301 80.2387 21.999C81.1198 22.2805 82.6694 22.9269 83.3905 24.129C83.873 24.9715 83.873 26.0319 83.5003 27.1941C83.2877 27.8224 82.9284 28.398 82.3603 28.852C81.2979 29.6982 79.8754 30.054 78.5078 30.054C76.9928 30.054 75.4818 29.6782 74.1989 28.9464L74.821 25.7832C75.704 26.5095 77.1763 27.245 78.3821 27.245C79.2108 27.245 80.1445 27.0416 80.1445 25.992C80.1445 25.0048 78.8656 24.6747 78.0834 24.4727C78.0339 24.46 77.9865 24.4477 77.9415 24.4358C76.5523 24.0672 74.3862 23.0231 74.2955 20.9857C74.1815 18.4 76.2412 16.6186 78.9598 16.6186Z"
            fill="#CC0000"
          ></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M126.639 16.7605C130.521 16.7605 133.686 19.7149 133.686 23.3629C133.686 27.0109 130.521 29.9853 126.639 29.9853C122.758 29.9853 119.593 27.0309 119.593 23.3629C119.593 19.6949 122.758 16.7605 126.639 16.7605ZM126.639 26.3354C128.374 26.3354 129.802 25.0135 129.802 23.3629C129.802 21.7123 128.374 20.4122 126.639 20.4122C124.904 20.4122 123.476 21.7323 123.476 23.3629C123.476 24.9935 124.904 26.3354 126.639 26.3354Z"
            fill="#CC0000"
          ></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M159.821 16.7605C163.704 16.7605 166.868 19.7149 166.868 23.3629C166.868 27.0109 163.704 29.9853 159.821 29.9853C155.94 29.9853 152.775 27.0309 152.775 23.3629C152.775 19.6949 155.919 16.7605 159.821 16.7605ZM159.821 26.3354C161.557 26.3354 162.985 25.0135 162.985 23.3629C162.985 21.7123 161.557 20.4122 159.821 20.4122C158.087 20.4122 156.659 21.7323 156.659 23.3629C156.659 24.9935 158.063 26.3354 159.821 26.3354Z"
            fill="#CC0000"
          ></path>
          <path
            d="M152.811 20.3922L153.475 16.9039H144.346L143.68 20.3922H146.615V29.7201H150.543V20.3922H152.811Z"
            fill="#CC0000"
          ></path>
          <path
            d="M115.115 16.9039V26.2337H119.638L118.974 29.7201H111.186V16.9039H115.115Z"
            fill="#CC0000"
          ></path>
          <path
            d="M72.9371 16.9038L72.3806 19.7403H68.7326V21.9755H72.6666L72.1507 24.5794H68.7326V26.8819H72.9371L72.3806 29.7201H65.0363V16.9038H72.9371Z"
            fill="#CC0000"
          ></path>
          <path
            d="M93.4147 16.9039L92.7502 20.3903H90.4811V29.7201H86.5745V20.3903H83.6204L84.3061 16.9039H93.4147Z"
            fill="#CC0000"
          ></path>
          <path
            d="M142.815 20.3922L143.479 16.9039H134.371L133.684 20.3922H136.639V29.7201H140.547V20.3922H142.815Z"
            fill="#CC0000"
          ></path>
          <path
            d="M52.2934 16.9038L50.1234 25.2022H50.1061L47.6599 16.9038H43.9385L47.8705 29.72H51.787L53.9415 22.3259L56.094 29.72H60.0105L63.9445 16.9038H60.2231L57.7595 25.2022H57.7421L55.5897 16.9038H52.2934Z"
            fill="#CC0000"
          ></path>
        </g>
      </g>
      <defs>
        <filter
          id="filter0_d_321_231"
          x="-4"
          y="-2"
          width="212"
          height="65.5143"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          ></feColorMatrix>
          <feOffset dy="4"></feOffset>
          <feGaussianBlur stdDeviation="2"></feGaussianBlur>
          <feComposite in2="hardAlpha" operator="out"></feComposite>
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0.223529 0 0 0 0 0.117647 0 0 0 0.15 0"
          ></feColorMatrix>
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_321_231"
          ></feBlend>
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_321_231"
            result="shape"
          ></feBlend>
        </filter>
        <clipPath id="clip0_321_231">
          <rect width="204" height="61" fill="white"></rect>
        </clipPath>
      </defs>
    </svg>
        </div>
        <div className={styles.titleContainer}>
          <img src="/icons/KeyIcon.png" className={styles.keyIcon} />
          <h1 className={styles.title}>ANMELDEN</h1>
        </div>
        <div className={styles.descriptionContainer}>
          <p className={styles.description}>
            Erstelle Dein Konto, damit Du teilnehmen kannst.
          </p>
        </div>
 
      <form onSubmit={handleSubmit} className={styles.signForm}>
        <div className={styles.inputContainer}>
         <input
            id="name"
            name="vorname"
            placeholder="Vorname"
            value={vorname}
            onChange={e => setVorname(e.target.value)}
            className={styles.vornameField}
          />
           <input
            id="surname"
            name="nachname"
            placeholder="Nachname"
            value={nachname}
            onChange={e => setNachname(e.target.value)}
            className={styles.nachnameField}
          />
          </div>
          <input
            id="username"
            name="username"
            placeholder="Benutzername"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className={styles.usernameField}
          />
          
           <input
            id="email"
            name="email"
            placeholder="E-Mail"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={styles.emailField}
          />
          <input
            id="password"
            placeholder="Passwort"
            name="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            type="password"
            className={styles.passwordField}
          />
         <select
      id="team_id"
      name="team"
      value={team_id}
      onChange={e => setTeamId(e.target.value)}
      className={styles.teamSelect}
      required
    >
      <option value="" >Bitte Geselschaft auswählen</option>
      {teams.map(team_team => (
        <option key={team_team.id} value={team_team.id} className={styles.teamList}>
          {team_team.name}
        </option>
      ))}
    </select>
          <button type="submit" onSubmit={handleSubmit} className={styles.loginButton}>
            Erstellen
          </button>

          <p className={styles.signText}>
            Hast Du bereits ein Konto?{" "}
          </p>
          <a href="/login" className={styles.signLink}>
            Anmelden.
          </a>

          {error && <div className={styles.errorMessage}>{error}</div>}
        </form>
    
      </main>
    </>
  );
};

export default SignForm;

import React from 'react';
import LoginForm from '../../components/Login/LoginWindow';
import { useEffect, useState } from 'react';
import keycloak from '../../keycloak-config';

function Login() {
/*  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    keycloak.init({ onLoad: 'login-required' }).then(auth => {
      setAuthenticated(auth);
    });
  }, []);

  if (!authenticated) return <div>Lade...</div>;

  return (
    <div>
      <h1>Willkommen, {keycloak.tokenParsed?.preferred_username}</h1>
      <button onClick={() => keycloak.logout()}>Logout</button>
    </div>
  );
}
*/
return (
 <LoginForm  onLogin={(token) => console.log('Logged in with token:', token)} />
)
}

export default Login;
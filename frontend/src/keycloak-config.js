// Keycloak-vonfig.js

import Keycloak from 'keycloak-js';

/*const initOptions = {
  url: process.env.REACT_APP_KEYCLOAK_URL,
  realm: process.env.REACT_APP_KEYCLOAK_REALM,
  clientId: process.env.REACT_APP_KEYCLOAK_CLIENT_ID,
  clientSecret: process.env.REACT_APP_KEYCLOAK_CLIENT_SECRET,
};

const keycloakConfig = new Keycloak(initOptions);

export default keycloakConfig;*/



const keycloak = new Keycloak({
  url: 'http://10.33.7.91:8080',
  realm: 'LottoTipp1',
  clientId: 'Test',
});

export default keycloak;
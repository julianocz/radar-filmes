// Configuração do login (Firebase). Esses dados NÃO são secretos: a proteção
// fica nas regras do Firestore (arquivo firestore.rules).
// Enquanto apiKey estiver vazio, o app funciona aberto, sem login.
window.RADAR_FIREBASE = {
  config: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },
  // E-mails que podem aprovar pessoas (os mesmos das regras do Firestore)
  admins: ["SEU_EMAIL@gmail.com"]
};

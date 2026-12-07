// Configuração do login (Firebase). Esses dados NÃO são secretos: a proteção
// fica nas regras do Firestore (arquivo firestore.rules).
// Se apiKey ficar vazio, o app funciona aberto, sem login.
window.RADAR_FIREBASE = {
  config: {
    apiKey: "AIzaSyB1scnZIaIeDdREPzPmHSbpd8NGMSJncSQ",
    authDomain: "radar-filmes-384da.firebaseapp.com",
    projectId: "radar-filmes-384da",
    storageBucket: "radar-filmes-384da.firebasestorage.app",
    messagingSenderId: "433069064778",
    appId: "1:433069064778:web:d27e3f8b7dd36bf2c65cb3"
  },
  // E-mails que podem aprovar pessoas (os mesmos das regras do Firestore)
  admins: ["jczela@gmail.com"]
};

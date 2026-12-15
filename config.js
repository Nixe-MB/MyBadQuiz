/* MyBadQuiz configuration.
   firebaseUrl    : your Firebase Realtime Database URL (global leaderboard). Leave '' to turn the global board off.
   firebaseApiKey : OPTIONAL. Firebase "Web API key" (Project settings -> General). When set, every browser signs in
                    anonymously, so the database rules can stop one person from overwriting another person's entry.
                    Needs Authentication -> Sign-in method -> Anonymous = Enabled, and database.rules.json published.
                    This key is not a secret (it only identifies your project); the rules are what protect the data. */
window.MBQ_CONFIG = {
  firebaseUrl: 'https://mybadquiz-default-rtdb.firebaseio.com/',
  firebaseApiKey: ''
};

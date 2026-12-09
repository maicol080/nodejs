const EventEmitter = require('events');

class SistemaAuth extends EventEmitter {
  constructor() {
    super();
    this.utenti = new Map(); // username -> { password, loggato, tentativi }
    this.sessioni = new Set();
  }
  
  registraUtente(username, password) {
    // Verifica che l'utente non esista già
    if (this.utenti.has(username)) {
      console.log(`Errore: l'utente "${username}" esiste già.`);
      return;
    }
    
    // Aggiungi utente alla Map
    this.utenti.set(username, {
      password: password,
      loggato: false,
      tentativi: 0
    });
    
    // Emetti 'utente-registrato'
    this.emit('utente-registrato', username);
  }
  
  login(username, password) {
    const utente = this.utenti.get(username);
    
    // Verifica che l'utente esista
    if (!utente) {
      this.emit('login-fallito', username, 'Utente non trovato');
      return;
    }

    // Verifica se l'account è già bloccato
    if (utente.tentativi >= 3) {
      this.emit('account-bloccato', username);
      return;
    }
    
    // Verifica credenziali
    if (utente.password === password) {
      // Se corrette, segna come loggato, azzera tentativi ed emetti 'login-successo'
      utente.loggato = true;
      utente.tentativi = 0;
      this.sessioni.add(username);
      this.emit('login-successo', username);
    } else {
      // Se errate, incrementa tentativi ed emetti 'login-fallito'
      utente.tentativi++;
      this.emit('login-fallito', username, `Tentativo ${utente.tentativi} di 3`);
      
      // Dopo 3 tentativi, emetti 'account-bloccato'
      if (utente.tentativi >= 3) {
        this.emit('account-bloccato', username);
      }
    }
  }
  
  logout(username) {
    const utente = this.utenti.get(username);
    
    if (utente && utente.loggato) {
      // Segna utente come non loggato
      utente.loggato = false;
      this.sessioni.delete(username);
      
      // Emetti 'logout'
      this.emit('logout', username);
    }
  }
  
  isLoggato(username) {
    const utente = this.utenti.get(username);
    return utente ? utente.loggato : false;
  }
}

// Implementazione dei listener
const auth = new SistemaAuth();

// Listener per registrazione
auth.on('utente-registrato', (username) => {
  console.log(`[REGISTRAZIONE] L'utente "${username}" è stato registrato con successo.`);
});

// Listener per login successo
auth.on('login-successo', (username) => {
  console.log(`[LOGIN OK] Benvenuto "${username}"! Sessione attiva.`);
});

// Listener per login fallito
auth.on('login-fallito', (username, motivo) => {
  console.log(`[LOGIN ERRATO] Accesso negato per "${username}" (${motivo}).`);
});

// Listener per account bloccato
auth.on('account-bloccato', (username) => {
  console.log(`[ALLERTA SICUREZZA] L'account "${username}" è stato bloccato per troppi tentativi falliti!`);
});

// Listener per logout (extra utile per completare il test)
auth.on('logout', (username) => {
  console.log(`[LOGOUT] L'utente "${username}" si è disconnesso.`);
});

// --- TEST ---
auth.registraUtente('mario', 'password123');
auth.login('mario', 'wrong');       // Fallisce (1/3)
auth.login('mario', 'password123'); // Successo (azzera anche i tentativi)
console.log('Mario è loggato?', auth.isLoggato('mario')); // true
auth.logout('mario');               // Logout
console.log('Mario è loggato?', auth.isLoggato('mario')); // false

// Test blocco account
auth.login('mario', 'errata1');     // Fallisce (1/3)
auth.login('mario', 'errata2');     // Fallisce (2/3)
auth.login('mario', 'errata3');     // Fallisce (3/3) -> Scatta blocco
auth.login('mario', 'password123'); // Rimane bloccato anche con la password giusta

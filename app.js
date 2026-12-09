const decks = [
{id:"u1",unit:"UNITÀ 1",title:"Evoluzione e classificazione dell’IA",description:"Approcci simbolici, Machine Learning, Deep Learning, compiti e sistemi generativi.",cards:[
["Che cosa indica il termine Intelligenza Artificiale?","Un insieme di metodi e sistemi per svolgere compiti complessi."],
["Esiste una sola tecnica chiamata IA?","No. Esistono approcci e metodi differenti."],
["Come funziona l’IA simbolica?","Applica regole esplicite definite, per esempio SE… ALLORA…"],
["Che cos’è un sistema esperto?","Un sistema che rappresenta conoscenze di un dominio e applica regole."],
["Come funziona il Machine Learning?","Ricava regolarità dai dati invece di programmare ogni caso a mano."],
["Che cos’è il Deep Learning?","Un sottoinsieme del Machine Learning basato su reti neurali con molti livelli."],
["IA simbolica e Machine Learning sono la stessa cosa?","No. Sono famiglie di approcci differenti, anche combinabili."],
["Gli approcci più recenti cancellano quelli precedenti?","No. Approcci simbolici e apprendimento continuano a coesistere."],
["Che cosa descrive la classificazione?","L’assegnazione di un dato a una categoria."],
["Che cosa descrive la regressione?","La stima di un valore numerico."],
["Che cosa fa un sistema generativo?","Produce un contenuto nuovo, come testo, immagini o audio."],
["Classificazione e generazione sono tecniche?","Descrivono soprattutto compiti o risultati, non famiglie di metodi."],
["Che cosa significa multimodale?","Gestire più modalità di dati, per esempio testo e immagini."],
["Qual è la differenza tra approccio e compito?","L’approccio indica come si elabora; il compito indica che risultato si cerca."],
["Un termostato a soglia usa necessariamente IA?","No. Può essere semplice automazione basata su una regola."],
["Perché un sistema automatico non è sempre IA?","Può seguire regole fisse senza apprendere dai dati."],
["Quando sono utili le regole esplicite?","Quando le regole sono note, circoscritte e verificabili."],
["Quando è utile il Machine Learning?","Quando è difficile scrivere tutte le regole, ma esistono esempi adeguati."],
["Un prodotto digitale coincide con un solo modello?","No. Può integrare modelli, ricerca, strumenti, filtri e servizi."],
["Quali domande aiutano a classificare un sistema?","Che cosa fa? Come lavora? Quali dati usa?"]
]},
{id:"u4",unit:"UNITÀ 4",title:"IA generativa e LLM",description:"Token, embedding, Transformer, attention, contesto, training, inferenza e RAG.",cards:[
["Che cosa fa un sistema di IA generativa?","Produce contenuti nuovi sulla base di input e regolarità apprese."],
["Che cos’è un LLM?","Un modello linguistico di grandi dimensioni che elabora e genera linguaggio."],
["Un LLM è sempre accurato perché è “large”?","No. La scala non garantisce accuratezza né aggiornamento."],
["Generazione e classificazione: differenza?","La classificazione assegna una categoria; la generazione produce un contenuto."],
["Che cos’è un token?","Un’unità discreta individuata dal tokenizer; non coincide sempre con una parola."],
["Che cos’è la tokenizzazione?","La suddivisione del testo in token secondo le regole del tokenizer."],
["Il numero di token coincide con le parole?","No. Dipende da modello, tokenizer, forme, spazi e punteggiatura."],
["Che cos’è un embedding?","Una rappresentazione numerica, spesso vettoriale, di un token o elemento testuale."],
["Token ed embedding: differenza?","Il token è un’unità discreta; l’embedding è la sua rappresentazione numerica."],
["Che cos’è il Transformer?","Un’architettura che usa meccanismi di attenzione per elaborare relazioni tra elementi."],
["Che cosa fa l’attention?","Attribuisce pesi diversi alle relazioni tra elementi della sequenza."],
["L’attention dimostra comprensione umana?","No. È un meccanismo matematico, non prova di comprensione umana."],
["Che cosa significa generazione autoregressiva?","Il modello produce un token alla volta usando il contesto aggiornato."],
["Che cos’è la finestra di contesto?","L’insieme limitato di informazioni utilizzabili in una specifica elaborazione."],
["La finestra di contesto è memoria permanente?","No. Non coincide automaticamente con una memoria permanente."],
["Training e inferenza: differenza?","Il training adatta i parametri; l’inferenza usa il modello per produrre output."],
["Che effetto ha la temperatura?","Influenza il campionamento e la variabilità, non la verità delle risposte."],
["Che cos’è il fine-tuning?","Ulteriore addestramento per adattare un modello a dati o compiti specifici."],
["Che cos’è il RAG?","Recupera documenti pertinenti e li fornisce come contesto al modello."],
["Il RAG elimina gli errori?","No. Dipende dalla qualità del recupero, delle fonti e della loro interpretazione."]
]},
{id:"u5",unit:"UNITÀ 5",title:"IA multimodale e modelli specializzati",description:"Modalità, modelli generalisti e specializzati, Teachable Machine e scelta del modello.",cards:[
["Che cosa si intende per modalità?","Il tipo di dato trattato: testo, immagine, audio o segnale di sensore."],
["Che cos’è un modello multimodale?","Un modello o sistema capace di elaborare o produrre più modalità di dati."],
["Un modello multimodale gestisce sempre tutte le modalità?","No. Le modalità supportate dipendono dal modello e dal servizio concreto."],
["Che cosa fa un modello di visione artificiale?","Elabora immagini o video per compiti come classificazione o rilevamento."],
["Che cosa può fare un modello audio?","Può riconoscere, classificare o elaborare segnali audio, secondo la funzione prevista."],
["Che cosa sono i dati dei sensori?","Misure raccolte da dispositivi, per esempio distanza, temperatura o umidità."],
["Modello generalista e specializzato: differenza?","Il generalista affronta compiti diversi; lo specializzato è progettato o adattato a un compito più circoscritto."],
["Un modello specializzato è sempre più accurato?","No. Accuratezza e affidabilità dipendono da dati, compito, condizioni e valutazione."],
["Che cosa permette Teachable Machine?","Creare semplici modelli di classificazione no-code attraverso esempi."],
["Immagini, suoni e pose in Teachable Machine sono un unico modello?","Non bisogna presumerlo: sono progetti/modalità di classificazione distinti."],
["Che cosa deve precedere la scelta del modello?","Definire il problema, il dato disponibile e il risultato desiderato."],
["Perché distinguere input e output?","Per capire quale dato entra nel sistema e quale risultato viene prodotto."],
["Una classificazione di foglie è una diagnosi?","No. È un esercizio visivo didattico, non una diagnosi fitopatologica."],
["Che cosa rende utile un modello visivo?","Esempi adeguati, classi definite e test in condizioni variate."],
["Che cosa verificare prima di usare una modalità audio?","Che lo strumento la supporti davvero e che microfono/condizioni siano adeguati."]
]},
{id:"u6",unit:"UNITÀ 6",title:"Limiti, errori, bias ed etica",description:"Allucinazioni, falsi positivi e negativi, bias, affidabilità, privacy e ruolo del docente.",cards:[
["Che cos’è un’allucinazione di un modello generativo?","Un’informazione inventata o non supportata, presentata in modo convincente."],
["Una risposta scorrevole è necessariamente vera?","No. La forma convincente non garantisce correttezza."],
["Che cos’è un vero positivo?","Il sistema segnala una condizione presente e la condizione è davvero presente."],
["Che cos’è un vero negativo?","Il sistema esclude una condizione assente e ha ragione."],
["Che cos’è un falso positivo?","Il sistema segnala una condizione che in realtà è assente."],
["Che cos’è un falso negativo?","Il sistema non rileva una condizione che invece è presente."],
["Che cos’è un bias nei dati?","Una distorsione nella raccolta o rappresentazione dei dati che può influenzare il risultato."],
["Che cosa accade con un dataset sbilanciato?","Una o più classi sono rappresentate molto più di altre e il modello può favorirle."],
["Che cos’è l’overfitting?","Il modello si adatta troppo ai dati di training e generalizza peggio su esempi nuovi."],
["Che cosa significa affidabilità?","La capacità di fornire risultati adeguati e consistenti nelle condizioni d’uso previste."],
["Che cos’è l’interpretabilità?","La possibilità di comprendere o analizzare come un sistema arriva ai propri risultati."],
["Come si verifica una risposta generata?","Si controllano affermazioni, fonti, date, citazioni, calcoli e informazioni non supportate."],
["Che cosa significa minimizzazione dei dati?","Raccogliere e usare solo i dati personali effettivamente necessari al compito."],
["Perché evitare immagini personali non necessarie?","Per ridurre i rischi per la privacy durante le attività didattiche."],
["Qual è il ruolo del docente nell’uso dell’IA?","Definire obiettivi, verificare risultati, valutare l’appropriatezza e mantenere la supervisione umana."]
]}
];
const grid=document.getElementById("unit-grid");
const total=decks.reduce((n,d)=>n+d.cards.length,0);
document.getElementById("total-cards").textContent=total;
function showHome(){document.querySelector("main").style.display="";document.querySelector(".hero").style.display="";document.querySelector("footer").style.display="";document.getElementById("study-area")?.remove();window.scrollTo(0,0)}
function renderHome(){grid.innerHTML=decks.map(d=>`<article class="unit-card"><div class="unit-top"><span class="unit-number">${d.unit}</span><span class="count">${d.cards.length} flashcard</span></div><h3>${d.title}</h3><p>${d.description}</p><div class="unit-actions"><button data-deck="${d.id}">Ripassa le flashcard</button><button class="quiz-button" data-quiz="${d.id}">Fai il quiz</button></div></article>`).join("");grid.querySelectorAll("[data-deck]").forEach(b=>b.addEventListener("click",()=>startDeck(b.dataset.deck)));grid.querySelectorAll("[data-quiz]").forEach(b=>b.addEventListener("click",()=>startQuiz(b.dataset.quiz)))} 

const L05_API = "https://kacjeakftscxvtnvjhjd.supabase.co/functions/v1/l05-api";
const L05_PUBLIC_KEY = "sb_publishable_Fk6w7ufIPYf-JUWtAqso5g_TThFRL8v";

async function l05Request(action, payload = {}, studentToken = "") {
  const headers = {
    "Content-Type": "application/json",
    "apikey": L05_PUBLIC_KEY,
    "Authorization": "Bearer " + (studentToken || L05_PUBLIC_KEY)
  };
  const res = await fetch(L05_API, {
    method: "POST",
    headers,
    body: JSON.stringify({ action, ...payload })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.error || "Errore di comunicazione con il server.");
  return data;
}

async function startQuiz(id) {
  const deck = decks.find(d => d.id === id);
  document.querySelector("main").style.display = "none";
  document.querySelector(".hero").style.display = "none";
  document.querySelector("footer").style.display = "none";
  const area = document.createElement("section");
  area.id = "study-area";
  area.className = "study quiz-study";
  document.body.appendChild(area);

  function home() {
    area.remove();
    showHome();
  }

  function showLogin(message = "") {
    area.innerHTML = `
      <a href="#" class="back" id="back-home">← Torna ai moduli</a>
      <p class="eyebrow dark">AREA CORSISTI · ACCESSO</p>
      <h2>Accedi per svolgere il quiz</h2>
      <p class="study-sub">Inserisci il nome e il codice personale fornito dal docente. Il risultato sarà registrato.</p>
      <form class="login-panel" id="student-login">
        <label for="student-name">Nome e cognome</label>
        <input id="student-name" name="name" autocomplete="name" required maxlength="150" placeholder="Nome e cognome">
        <label for="student-code">Codice personale</label>
        <input id="student-code" name="code" autocomplete="off" required maxlength="50" placeholder="Codice">
        <p class="login-error" id="login-error" role="alert">${message}</p>
        <button class="primary" type="submit">Accedi e inizia il quiz</button>
      </form>`;
    area.querySelector("#back-home").onclick = e => { e.preventDefault(); home(); };
    area.querySelector("#student-login").onsubmit = async e => {
      e.preventDefault();
      const button = e.currentTarget.querySelector("button");
      const error = area.querySelector("#login-error");
      button.disabled = true;
      button.textContent = "Verifica in corso…";
      error.textContent = "";
      try {
        const name = area.querySelector("#student-name").value.trim();
        const code = area.querySelector("#student-code").value.trim();
        const result = await l05Request("student_login", { name, code });
        sessionStorage.setItem("l05_student_token", result.token);
        sessionStorage.setItem("l05_student_name", result.participant.name);
        await beginQuiz();
      } catch (err) {
        error.textContent = err.message || "Accesso non riuscito.";
        button.disabled = false;
        button.textContent = "Accedi e inizia il quiz";
      }
    };
  }

  let attemptId = "";
  let questions = [];
  let pos = 0;
  let score = 0;
  let locked = false;
  let answered = 0;

  async function beginQuiz() {
    area.innerHTML = '<p>Preparazione del quiz…</p>';
    try {
      const token = sessionStorage.getItem("l05_student_token") || "";
      const result = await l05Request("student_start_attempt", { unit_id: id }, token);
      attemptId = result.attempt_id;
      questions = result.questions;
      pos = 0;
      score = 0;
      answered = 0;
      draw();
    } catch (err) {
      sessionStorage.removeItem("l05_student_token");
      showLogin(err.message || "Accedi nuovamente per continuare.");
    }
  }

  function draw() {
    locked = false;
    const item = questions[pos];
    area.innerHTML = `
      <a href="#" class="back" id="back-home">← Torna ai moduli</a>
      <p class="eyebrow dark">${deck.unit} · QUIZ</p>
      <h2>${deck.title}</h2>
      <p class="study-sub">Corsista: ${sessionStorage.getItem("l05_student_name") || ""}</p>
      <div class="progress-row"><span>Domanda ${pos + 1} di ${questions.length}</span><span>${score} risposte corrette</span></div>
      <div class="progress"><span style="width:${(pos / questions.length) * 100}%"></span></div>
      <article class="quiz-question">
        <span class="card-label">DOMANDA ${pos + 1}</span>
        <h3>${escapeHtml(item.question)}</h3>
        <div class="quiz-options">${item.options.map((o, i) => `<button class="quiz-option" data-option="${i}"><span>${String.fromCharCode(65 + i)}</span>${escapeHtml(o)}</button>`).join("")}</div>
        <div id="quiz-feedback" class="quiz-feedback" aria-live="polite"></div>
      </article>
      <div class="controls"><button id="quiz-next" disabled>${pos === questions.length - 1 ? "Vedi il risultato" : "Prossima domanda →"}</button></div>
      <p class="empty">Le risposte e il punteggio vengono registrati per il monitoraggio didattico del percorso.</p>`;
    area.querySelector("#back-home").onclick = e => { e.preventDefault(); home(); };
    area.querySelectorAll(".quiz-option").forEach(b => b.addEventListener("click", () => answer(Number(b.dataset.option))));
    area.querySelector("#quiz-next").onclick = async () => {
      if (!locked) return;
      if (pos < questions.length - 1) {
        pos++;
        draw();
      } else {
        await summary();
      }
    };
  }

  async function answer(choice) {
    if (locked) return;
    locked = true;
    const item = questions[pos];
    const selected = item.options[choice];
    const buttons = [...area.querySelectorAll(".quiz-option")];
    buttons.forEach(b => b.disabled = true);
    const feedback = area.querySelector("#quiz-feedback");
    feedback.textContent = "Verifica della risposta…";
    try {
      const result = await l05Request("student_answer", {
        attempt_id: attemptId,
        question_id: item.question_id,
        selected_answer: selected
      }, sessionStorage.getItem("l05_student_token") || "");
      if (result.correct) score++;
      answered++;
      buttons[choice].classList.add(result.correct ? "is-correct" : "is-wrong");
      feedback.className = "quiz-feedback " + (result.correct ? "feedback-good" : "feedback-bad");
      feedback.innerHTML = `<strong>${result.correct ? "✓ Risposta corretta!" : "✕ Non è corretto."}</strong><p>${escapeHtml(result.correct_answer)}</p>`;
      area.querySelector("#quiz-next").disabled = false;
    } catch (err) {
      locked = false;
      buttons.forEach(b => b.disabled = false);
      feedback.className = "quiz-feedback feedback-bad";
      feedback.textContent = err.message || "Errore nel salvataggio della risposta. Riprova.";
    }
  }

  async function summary() {
    area.innerHTML = "<p>Registrazione del risultato…</p>";
    try {
      const result = await l05Request("student_complete_attempt", { attempt_id: attemptId }, sessionStorage.getItem("l05_student_token") || "");
      const pct = result.percentage;
      const message = pct >= 80 ? "Ottimo lavoro!" : pct >= 60 ? "Buon risultato, continua così." : "È il momento di ripassare: puoi riprovare.";
      area.innerHTML = `
        <a href="#" class="back" id="back-home">← Torna ai moduli</a>
        <div class="session-summary quiz-result">
          <p class="eyebrow dark">QUIZ COMPLETATO</p>
          <h2>${deck.title}</h2>
          <div class="score-circle"><strong>${pct}%</strong><span>${result.score} / ${result.total} corrette</span></div>
          <h3>${message}</h3>
          <p class="muted">Il risultato è stato registrato. Risposte date: ${result.answered} su ${result.total}.</p>
          <div class="unit-actions"><button class="primary" id="retry">Riprova il quiz</button><button class="quiz-button" id="review">Ripassa le flashcard</button></div>
        </div>`;
      area.querySelector("#back-home").onclick = e => { e.preventDefault(); home(); };
      area.querySelector("#retry").onclick = () => startQuiz(id);
      area.querySelector("#review").onclick = () => { area.remove(); startDeck(id); };
    } catch (err) {
      area.innerHTML = `<a href="#" class="back" id="back-home">← Torna ai moduli</a><h2>Non è stato possibile registrare il risultato</h2><p class="login-error">${escapeHtml(err.message)}</p><button class="primary" id="retry-save">Riprova il salvataggio</button>`;
      area.querySelector("#back-home").onclick = e => { e.preventDefault(); home(); };
      area.querySelector("#retry-save").onclick = summary;
    }
  }

  showLogin();
  window.scrollTo(0, 0);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function startDeck(id){const deck=decks.find(d=>d.id===id);let index=0,flipped=false,known=0,again=0,answered=new Set();document.querySelector("main").style.display="none";document.querySelector(".hero").style.display="none";document.querySelector("footer").style.display="none";const area=document.createElement("section");area.id="study-area";area.className="study";document.body.appendChild(area);
function draw(){const [q,a]=deck.cards[index];area.innerHTML=`<a href="#" class="back" id="back-home">← Torna ai moduli</a><p class="eyebrow dark">${deck.unit} · RIPASSO</p><h2>${deck.title}</h2><p class="study-sub">Leggi la domanda, prova a rispondere e poi gira la carta.</p><div class="progress-row"><span>Carta ${index+1} di ${deck.cards.length}</span><span>${known} ricordate · ${again} da ripassare</span></div><div class="progress"><span style="width:${(index+1)/deck.cards.length*100}%"></span></div><button class="flashcard" id="flip" aria-label="Gira la flashcard"><span class="card-label">${flipped?"RISPOSTA":"DOMANDA"}</span><span class="${flipped?"card-answer":"card-text"}">${flipped?a:q}</span><span class="flip-hint">${flipped?"Tocca per tornare alla domanda":"Tocca la carta per vedere la risposta"}</span></button><div class="controls"><button id="prev" ${index===0?"disabled":""}>← Precedente</button><button id="next">${index===deck.cards.length-1?"Termina":"Successiva →"}</button></div><div class="rate"><button class="known" id="known" ${!flipped||answered.has(index)?"disabled":""}>✓ La ricordavo</button><button class="again" id="again" ${!flipped||answered.has(index)?"disabled":""}>× Da ripassare</button></div><p class="empty">L'autovalutazione è personale: il risultato non viene inviato né registrato online.</p>`;
area.querySelector("#back-home").onclick=e=>{e.preventDefault();area.remove();showHome()};area.querySelector("#flip").onclick=()=>{flipped=!flipped;draw()};area.querySelector("#prev").onclick=()=>{if(index>0){index--;flipped=false;draw()}};area.querySelector("#next").onclick=()=>{if(index<deck.cards.length-1){index++;flipped=false;draw()}else summary()};area.querySelector("#known").onclick=()=>rate(true);area.querySelector("#again").onclick=()=>rate(false)}
function rate(ok){if(answered.has(index))return;answered.add(index);if(ok)known++;else again++;draw()}
function summary(){area.innerHTML=`<a href="#" class="back" id="back-home">← Torna ai moduli</a><div class="session-summary"><p class="eyebrow dark">RIPASSO COMPLETATO</p><h2>${deck.title}</h2><h3>Hai completato ${deck.cards.length} carte.</h3><p><strong>${known}</strong> ricordate · <strong>${again}</strong> da ripassare · <strong>${deck.cards.length-answered.size}</strong> non valutate</p><p class="muted">Puoi ripetere l'unità per consolidare i concetti. Il riepilogo resta in questa sessione e non viene salvato su un account.</p><button class="primary" id="retry">Ripeti l'unità</button></div>`;area.querySelector("#back-home").onclick=e=>{e.preventDefault();area.remove();showHome()};area.querySelector("#retry").onclick=()=>{index=0;flipped=false;known=0;again=0;answered=new Set();draw()}}
draw();window.scrollTo(0,0)}
renderHome();
const storageKey = "walter-piano-planner-state";

const plannerSections = [
  {
    id: "prelancio",
    tag: "Pre-lancio",
    title: "Pre-lancio strategico",
    description: "Preparazione dell'uscita, narrativa, asset, calendario e prime attivazioni.",
    goals: [
      { id: "define-story", title: "Definire la storia del progetto", details: "Mood, messaggio e angle principale da comunicare." },
      { id: "cover-assets", title: "Preparare cover e asset visivi", details: "Copertina, visual teaser, thumb e format social coerenti." },
      { id: "launch-calendar", title: "Creare il calendario di pubblicazione", details: "Date chiave, reminder, contenuti teaser e timing di supporto." },
      { id: "teaser-pack", title: "Chiudere il pacchetto teaser", details: "Estratti, anticipazioni e copy pronti per i primi giorni." }
    ],
    videos: [
      { title: "Teaser principale", url: "" },
      { title: "Bozza anteprima social", url: "" }
    ]
  },
  {
    id: "lancio",
    tag: "Lancio",
    title: "Giorno del lancio",
    description: "Azioni da concentrare nelle ore decisive per far partire bene l'uscita.",
    goals: [
      { id: "publish-posts", title: "Pubblicare i contenuti principali", details: "Post feed, stories, reel o short con CTA chiara." },
      { id: "update-links", title: "Aggiornare tutti i link", details: "Bio, profili, canali, pinned post e link rapidi." },
      { id: "community-push", title: "Attivare community e contatti caldi", details: "Messaggi, broadcast, gruppi e primi nuclei di supporto." },
      { id: "monitor-first-hours", title: "Monitorare le prime ore", details: "Tenere d'occhio risposta, commenti e segnali di interesse." }
    ],
    videos: [
      { title: "Video annuncio lancio", url: "" }
    ]
  },
  {
    id: "postlancio",
    tag: "Post-lancio",
    title: "Spinta post-lancio",
    description: "Mantenere vivo l'interesse nei giorni successivi con contenuti e follow-up.",
    goals: [
      { id: "clip-recuts", title: "Programmare i recut", details: "Tagli diversi del contenuto per continuare la distribuzione." },
      { id: "social-proof", title: "Raccogliere feedback e proof", details: "Commenti forti, reaction, repost e risultati iniziali." },
      { id: "follow-up", title: "Creare il follow-up editoriale", details: "Nuovi punti di vista, backstage, domande e call-to-action." },
      { id: "optimize-assets", title: "Capire cosa ha funzionato meglio", details: "Adattare formato e messaggio in base alla risposta." }
    ],
    videos: [
      { title: "Backstage o follow-up", url: "" }
    ]
  },
  {
    id: "videoclip",
    tag: "Videoclip",
    title: "Videoclip e contenuti video",
    description: "Spazio per idee video, link salvati e avanzamento di produzione.",
    goals: [
      { id: "video-concept", title: "Definire concept del video", details: "Moodboard, reference e struttura narrativa." },
      { id: "shot-list", title: "Preparare shot list", details: "Inquadrature, location, outfit e materiali necessari." },
      { id: "edit-versions", title: "Prevedere versioni brevi", details: "Cuts verticali, hook iniziali e finali con CTA." },
      { id: "archive-assets", title: "Archiviare i file chiave", details: "Link, montaggi e versioni da tenere a portata di mano." }
    ],
    videos: [
      { title: "Videoclip ufficiale", url: "" },
      { title: "Versione vertical", url: "" }
    ]
  },
  {
    id: "ads",
    tag: "Ads",
    title: "Campagne ads",
    description: "Creativita, budget, test e controllo per le sponsorizzazioni.",
    goals: [
      { id: "ad-creatives", title: "Preparare creativita ads", details: "Visual, copy e hook per piu varianti." },
      { id: "targeting", title: "Definire pubblico e targeting", details: "Interessi, audience simili e segmenti da testare." },
      { id: "budget-plan", title: "Impostare budget e durata", details: "Priorita dei test e soglia minima per leggere dati sensati." },
      { id: "ad-review", title: "Controllare performance e iterare", details: "Spostare budget sulle varianti che reggono meglio." }
    ],
    videos: [
      { title: "Creative ads 1", url: "" },
      { title: "Creative ads 2", url: "" }
    ]
  },
  {
    id: "virali",
    tag: "Virali",
    title: "Contenuti virali",
    description: "Format pensati per attirare attenzione e aumentare la portata.",
    goals: [
      { id: "viral-hooks", title: "Scrivere hook forti", details: "Aperture immediate per fermare lo scroll." },
      { id: "trend-check", title: "Adattare trend utili", details: "Usare trend solo se coerenti con il progetto." },
      { id: "repeatable-format", title: "Scegliere un format ripetibile", details: "Serie semplice da rifare piu volte in poco tempo." },
      { id: "save-best-ideas", title: "Salvare le idee migliori", details: "Tenere pronte reference e link per non perderle." }
    ],
    videos: [
      { title: "Reference video virale", url: "" }
    ]
  },
  {
    id: "errori",
    tag: "Errori",
    title: "Errori da evitare",
    description: "Checklist di controllo per ridurre sprechi, caos e passi mancati.",
    goals: [
      { id: "no-rush", title: "Non pubblicare senza controllo finale", details: "Verificare link, formati, audio, copy e CTA." },
      { id: "no-fragmentation", title: "Evitare messaggi troppo dispersi", details: "Mantenere una direzione chiara e riconoscibile." },
      { id: "no-lost-assets", title: "Non perdere file e versioni", details: "Centralizzare materiali utili in un solo posto." },
      { id: "no-data-blindness", title: "Non ignorare i dati", details: "Rileggere segnali e correggere rapidamente." }
    ],
    videos: [
      { title: "Esempio da non rifare", url: "" }
    ]
  },
  {
    id: "numeri",
    tag: "Numeri",
    title: "Numeri e metriche",
    description: "Monitoraggio dei risultati principali per capire dove spingere.",
    goals: [
      { id: "kpIs", title: "Definire le metriche chiave", details: "Views, salvataggi, click, ascolti, retention e conversioni." },
      { id: "daily-review", title: "Fare review giornaliera", details: "Guardare i dati con continuita nei primi giorni." },
      { id: "benchmark", title: "Confrontare i contenuti", details: "Capire cosa porta attenzione vera e cosa no." },
      { id: "next-step", title: "Prendere decisioni operative", details: "Trasformare i numeri in azioni concrete per la prossima uscita." }
    ],
    videos: [
      { title: "Report video performance", url: "" }
    ]
  }
];

const defaultState = plannerSections.reduce((accumulator, section) => {
  accumulator[section.id] = {
    notes: "",
    goals: Object.fromEntries(section.goals.map((goal) => [goal.id, false])),
    customGoals: [],
    videos: section.videos.filter((video) => video.url)
  };
  return accumulator;
}, {});

function loadState() {
  const savedState = localStorage.getItem(storageKey);
  if (!savedState) {
    return structuredClone(defaultState);
  }

  try {
    const parsed = JSON.parse(savedState);
    return mergeWithDefaults(parsed);
  } catch (error) {
    return structuredClone(defaultState);
  }
}

function mergeWithDefaults(saved) {
  const merged = structuredClone(defaultState);
  plannerSections.forEach((section) => {
    const savedSection = saved?.[section.id] ?? {};
    merged[section.id] = {
      notes: savedSection.notes ?? "",
      goals: {
        ...merged[section.id].goals,
        ...(savedSection.goals ?? {})
      },
      customGoals: Array.isArray(savedSection.customGoals) ? savedSection.customGoals : [],
      videos: Array.isArray(savedSection.videos) ? savedSection.videos : merged[section.id].videos
    };
  });
  return merged;
}

const state = loadState();

const sectionsRoot = document.getElementById("sections-root");
const sectionNav = document.getElementById("section-nav");
const customGoalSection = document.getElementById("custom-goal-section");
const customGoalTitle = document.getElementById("custom-goal-title");
const customGoalDetails = document.getElementById("custom-goal-details");
const addCustomGoalButton = document.getElementById("add-custom-goal");

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
  renderStats();
}

function renderStats() {
  const allGoals = [];
  let savedVideosCount = 0;

  plannerSections.forEach((section) => {
    const baseGoals = section.goals.map((goal) => state[section.id].goals[goal.id]);
    const extraGoals = state[section.id].customGoals.map((goal) => goal.done);
    allGoals.push(...baseGoals, ...extraGoals);
    savedVideosCount += state[section.id].videos.length;
  });

  const completed = allGoals.filter(Boolean).length;
  const progress = allGoals.length ? Math.round((completed / allGoals.length) * 100) : 0;

  document.getElementById("completed-count").textContent = String(completed);
  document.getElementById("global-progress").textContent = `${progress}%`;
  document.getElementById("saved-videos-count").textContent = String(savedVideosCount);
}

function renderNavigation() {
  sectionNav.innerHTML = "";
  customGoalSection.innerHTML = "";

  plannerSections.forEach((section) => {
    const link = document.createElement("a");
    link.href = `#${section.id}`;
    link.textContent = section.title;
    sectionNav.appendChild(link);

    const option = document.createElement("option");
    option.value = section.id;
    option.textContent = section.title;
    customGoalSection.appendChild(option);
  });
}

function renderSections() {
  const sectionTemplate = document.getElementById("section-template");
  const goalTemplate = document.getElementById("goal-template");
  const videoTemplate = document.getElementById("video-template");

  sectionsRoot.innerHTML = "";

  plannerSections.forEach((section) => {
    const node = sectionTemplate.content.firstElementChild.cloneNode(true);
    node.id = section.id;
    node.querySelector(".card-tag").textContent = section.tag;
    node.querySelector("h3").textContent = section.title;
    node.querySelector(".section-description").textContent = section.description;

    const checklist = node.querySelector(".checklist");
    const sectionState = state[section.id];

    section.goals.forEach((goal) => {
      const goalNode = goalTemplate.content.firstElementChild.cloneNode(true);
      const input = goalNode.querySelector("input");
      input.checked = Boolean(sectionState.goals[goal.id]);
      goalNode.querySelector("strong").textContent = goal.title;
      goalNode.querySelector("small").textContent = goal.details;
      toggleGoalClass(goalNode, input.checked);

      input.addEventListener("change", () => {
        sectionState.goals[goal.id] = input.checked;
        toggleGoalClass(goalNode, input.checked);
        updateSectionProgress(node, section);
        saveState();
      });

      checklist.appendChild(goalNode);
    });

    sectionState.customGoals.forEach((goal, index) => {
      const goalNode = goalTemplate.content.firstElementChild.cloneNode(true);
      const input = goalNode.querySelector("input");
      input.checked = Boolean(goal.done);
      goalNode.querySelector("strong").textContent = goal.title;
      goalNode.querySelector("small").textContent = goal.details || "Obiettivo personalizzato";
      toggleGoalClass(goalNode, input.checked);

      input.addEventListener("change", () => {
        sectionState.customGoals[index].done = input.checked;
        toggleGoalClass(goalNode, input.checked);
        updateSectionProgress(node, section);
        saveState();
      });

      checklist.appendChild(goalNode);
    });

    const notesField = node.querySelector("textarea");
    notesField.value = sectionState.notes;
    notesField.addEventListener("input", () => {
      sectionState.notes = notesField.value;
      saveState();
    });

    const videoList = node.querySelector(".video-list");
    const addVideoButton = node.querySelector(".add-video-button");

    addVideoButton.addEventListener("click", () => {
      const title = window.prompt("Titolo del video o del link da salvare:");
      if (!title) {
        return;
      }

      const url = window.prompt("Incolla il link del video:");
      if (!url) {
        return;
      }

      sectionState.videos.push({ title: title.trim(), url: url.trim() });
      renderVideoList(videoList, videoTemplate, sectionState, node, section);
      saveState();
    });

    renderVideoList(videoList, videoTemplate, sectionState, node, section);
    updateSectionProgress(node, section);
    sectionsRoot.appendChild(node);
  });
}

function renderVideoList(container, videoTemplate, sectionState, sectionNode, section) {
  container.innerHTML = "";

  if (!sectionState.videos.length) {
    container.classList.add("empty-state");
    container.textContent = "Nessun video salvato per ora. Usa il pulsante Aggiungi per tenere qui i link utili.";
    updateSectionProgress(sectionNode, section);
    return;
  }

  container.classList.remove("empty-state");

  sectionState.videos.forEach((video, index) => {
    const item = videoTemplate.content.firstElementChild.cloneNode(true);
    item.querySelector("strong").textContent = video.title;
    const link = item.querySelector("a");
    link.href = video.url;
    link.textContent = video.url;

    item.querySelector(".remove-video-button").addEventListener("click", () => {
      sectionState.videos.splice(index, 1);
      renderVideoList(container, videoTemplate, sectionState, sectionNode, section);
      saveState();
    });

    container.appendChild(item);
  });

  updateSectionProgress(sectionNode, section);
}

function updateSectionProgress(sectionNode, section) {
  const completedBase = section.goals.filter((goal) => state[section.id].goals[goal.id]).length;
  const completedCustom = state[section.id].customGoals.filter((goal) => goal.done).length;
  const total = section.goals.length + state[section.id].customGoals.length;
  const completed = completedBase + completedCustom;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  sectionNode.querySelector(".progress-chip").textContent = `${completed}/${total} - ${percent}%`;
}

function toggleGoalClass(goalNode, isDone) {
  goalNode.classList.toggle("done", isDone);
}

addCustomGoalButton.addEventListener("click", () => {
  const title = customGoalTitle.value.trim();
  const details = customGoalDetails.value.trim();
  const sectionId = customGoalSection.value;

  if (!title) {
    window.alert("Inserisci almeno il titolo del nuovo obiettivo.");
    return;
  }

  state[sectionId].customGoals.push({
    id: `${sectionId}-${Date.now()}`,
    title,
    details,
    done: false
  });

  customGoalTitle.value = "";
  customGoalDetails.value = "";
  saveState();
  renderSections();

  const sectionElement = document.getElementById(sectionId);
  if (sectionElement) {
    sectionElement.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

renderNavigation();
renderSections();
renderStats();

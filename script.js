(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const scrollProgress = document.getElementById("scrollProgress");
  const focusRotator = document.getElementById("focusRotator");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailAddress = document.getElementById("emailAddress");
  const toast = document.getElementById("toast");
  const projectModal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBadge = document.getElementById("modalBadge");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  // 1. Theme persistence
  const savedTheme = localStorage.getItem("ema-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function getEffectiveTheme() {
    const explicit = root.getAttribute("data-theme");
    if (explicit) return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  themeToggle?.addEventListener("click", () => {
    const next = getEffectiveTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ema-theme", next);
    showToast(next === "dark" ? "Mode sombre activé" : "Mode clair activé");
  });

  // 2. Mobile navigation
  navToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Scroll progress bar & active nav link
  const sections = [...document.querySelectorAll("main section[id], footer[id]")];
  const anchors = [...document.querySelectorAll(".nav-links a[href^='#']")];

  function updateScrollState() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let currentId = "";
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) currentId = sec.id;
    }
    anchors.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // 4. Rotating focus keywords
  const focuses = ["E-Business", "ERP", "IA & Automatisation", "Développement Web"];
  let focusIndex = 0;
  if (focusRotator) {
    setInterval(() => {
      focusRotator.classList.add("is-switching");
      setTimeout(() => {
        focusIndex = (focusIndex + 1) % focuses.length;
        focusRotator.textContent = focuses[focusIndex];
        focusRotator.classList.remove("is-switching");
      }, 220);
    }, 2800);
  }

  // 5. Reveal sections on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 6. Skill filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillItems = document.querySelectorAll(".skill-item");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      skillItems.forEach((item) => {
        const show = filter === "all" || item.dataset.level === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // 7. Copy email toast
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  copyEmailBtn?.addEventListener("click", async () => {
    const email = emailAddress?.textContent.trim() || "elamrimohamedamine499@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Adresse e-mail copiée !");
    } catch {
      showToast(email);
    }
  });

  // 8. Interactive Project Modals (including live GymAI multilingual keyword demo)
  function replyGymAI(rawInput) {
    const text = rawInput.toLowerCase();
    // Darija keywords
    if (/(kifech|chhal|flous|abonnement|waqtech|thell|tsakker|marhba|aslema|win)/.test(text)) {
      if (/(waqtech|thell|tsakker|waqt)/.test(text)) {
        return "Marhba bik! El salle thell kol youm men 06:00 mta3 sbeh l 22:00 mta3 ellil (w el had men 08:00 l 16:00).";
      }
      if (/(chhal|flous|prix|abonnement|soum)/.test(text)) {
        return "El abonnement yebda men 70 DT/chhar (musculation + cardio), w fama tarif khass lel étudians!";
      }
      return "Aslema! Ena GymAI. Najem njawebek 3al horaires, les tarifs, wela el programme mta3 el entrainement.";
    }
    // English keywords
    if (/(hello|hi|price|membership|cost|open|hours|schedule|workout|coach)/.test(text)) {
      if (/(price|membership|cost)/.test(text)) {
        return "Memberships start at 70 DT/month with full gym & cardio access, plus student discounts.";
      }
      if (/(open|hours|schedule)/.test(text)) {
        return "We are open Monday–Saturday from 06:00 to 22:00, and Sunday from 08:00 to 16:00.";
      }
      return "Hi! I'm GymAI. Ask me about membership pricing, opening hours, or workout plans.";
    }
    // French default / keywords
    if (/(tarif|prix|abonnement|combien|cout)/.test(text)) {
      return "L’abonnement commence à 70 DT/mois (musculation + cardio), avec une réduction pour les étudiants.";
    }
    if (/(horaire|heure|ouvert|quand)/.test(text)) {
      return "La salle est ouverte du lundi au samedi de 06h00 à 22h00, et le dimanche de 08h00 à 16h00.";
    }
    return "Bonjour ! Je suis GymAI. Pose-moi une question sur les horaires, les tarifs ou les programmes (en français, darija ou anglais).";
  }

  function openProjectModal(key) {
    if (!projectModal) return;

    if (key === "gymai") {
      modalBadge.textContent = "Démo interactive • Chatbot JS";
      modalTitle.textContent = "GymAI";
      modalBody.innerHTML = `
        <p>Simulation fidèle de la logique par mots-clés en <strong>Darija</strong>, <strong>Français</strong> et <strong>Anglais</strong>.</p>
        <div class="chat-box" id="gymChatBox">
          <div class="chat-msg chat-bot">Aslema / Bonjour / Hi ! Pose-moi une question sur la salle de sport.</div>
        </div>
        <div class="chat-prompts">
          <button type="button" class="prompt-chip" data-q="waqtech thell?">🇹🇳 waqtech thell?</button>
          <button type="button" class="prompt-chip" data-q="Quels sont les tarifs ?">🇫🇷 Quels sont les tarifs ?</button>
          <button type="button" class="prompt-chip" data-q="What are the opening hours?">🇬🇧 Opening hours?</button>
        </div>
        <form class="chat-form" id="gymChatForm">
          <input type="text" id="gymChatInput" placeholder="Écris un message (tarif, horaire, chhal...)" required>
          <button type="submit" class="btn btn-primary">Envoyer</button>
        </form>
      `;

      const chatBox = document.getElementById("gymChatBox");
      const chatForm = document.getElementById("gymChatForm");
      const chatInput = document.getElementById("gymChatInput");

      function sendGymMessage(msg) {
        if (!msg.trim()) return;
        const userEl = document.createElement("div");
        userEl.className = "chat-msg chat-user";
        userEl.textContent = msg;
        chatBox.appendChild(userEl);

        const botEl = document.createElement("div");
        botEl.className = "chat-msg chat-bot";
        botEl.textContent = replyGymAI(msg);
        chatBox.appendChild(botEl);
        chatBox.scrollTop = chatBox.scrollHeight;
      }

      modalBody.querySelectorAll(".prompt-chip").forEach((chip) => {
        chip.addEventListener("click", () => sendGymMessage(chip.dataset.q));
      });

      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        sendGymMessage(chatInput.value);
        chatInput.value = "";
      });
    } else if (key === "mochkelti") {
      modalBadge.textContent = "Concept CivicTech • Agent IA";
      modalTitle.textContent = "MochkeltiTN";
      modalBody.innerHTML = `
        <p>Idée d’application conçue pour un devoir universitaire afin de simplifier les réclamations citoyennes grâce à l’IA.</p>
        <div class="flow-steps">
          <div class="flow-step">
            <strong>1. Signalement citoyen</strong>
            <span>L’utilisateur décrit simplement un problème local en langage naturel (ex. éclairage, voirie, service).</span>
          </div>
          <div class="flow-step">
            <strong>2. Structuration par agent IA</strong>
            <span>L’agent identifie la catégorie, le lieu et les éléments clés du signalement.</span>
          </div>
          <div class="flow-step">
            <strong>3. Rédaction de la réclamation</strong>
            <span>Génération automatique d’un courrier clair et formel prêt à être transmis au service concerné.</span>
          </div>
        </div>
      `;
    } else if (key === "shoply") {
      modalBadge.textContent = "E-Business • Travail d’équipe";
      modalTitle.textContent = "SHOPLY";
      modalBody.innerHTML = `
        <p>Projet d’équipe autour d’une entreprise e-commerce fictive, réalisé en tant que <strong>chef de projet</strong>.</p>
        <div class="flow-steps">
          <div class="flow-step">
            <strong>Coordination d’équipe</strong>
            <span>Répartition des tâches, suivi des délais et alignement entre les membres du groupe.</span>
          </div>
          <div class="flow-step">
            <strong>Vision E-Commerce</strong>
            <span>Définition du positionnement, de l’offre produit et du parcours client.</span>
          </div>
        </div>
      `;
    }

    projectModal.showModal();
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal));
  });

  modalClose?.addEventListener("click", () => projectModal?.close());
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) projectModal.close();
  });

  // Year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

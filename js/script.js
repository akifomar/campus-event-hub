const events = [
  { id: 1, title: "Masquerade Night", category: "Culture", date: "05 DEC 2026", venue: "Main Event Arena", image: "assets/images/masquerade-night.jpeg", description: "A campus night built around music, lights, confetti and a packed dance floor. Gather your friends and make a night of it." },
  { id: 2, title: "The Grand Ball", category: "Culture", date: "12 DEC 2026", venue: "University Auditorium", image: "assets/images/ball-night.jpeg", description: "An evening of performances, stage moments and celebration. Dress up, meet people and enjoy the atmosphere." },
  { id: 3, title: "Acoustic Night", category: "Music", date: "18 DEC 2026", venue: "Open Air Stage", image: "assets/images/acoustic-night.jpeg", description: "A live music experience featuring acoustic performances and a crowd gathered around the stage. A night for music lovers." },
  { id: 4, title: "Drink. Decode. Code.", category: "Technology", date: "08 DEC 2026", venue: "Innovation Lab", image: "assets/images/drink-decode-code.jpeg", description: "A student-focused tech meet-up concept for sharing ideas, exploring code and connecting with fellow builders." },
  { id: 5, title: "Halloween Afterdark", category: "Social", date: "31 OCT 2026", venue: "Central Lawn", image: "assets/images/halloween-afterdark.jpeg", description: "A themed night with dramatic lighting, costumes and a full-stage atmosphere. This listing is a sample event entry." },
  { id: 6, title: "Halloween Night", category: "Social", date: "30 OCT 2026", venue: "Central Lawn", image: "assets/images/halloween-night.jpeg", description: "A spooky campus celebration with themed décor, music and an unforgettable stage setup." },
  { id: 7, title: "Freshers' Night", category: "Music", date: "22 NOV 2026", venue: "Main Event Arena", image: "assets/images/freshers-night.jpeg", description: "A welcome celebration for new students, featuring a live performance and a night of campus energy." },
  { id: 8, title: "DJ Night", category: "Music", date: "14 DEC 2026", venue: "Main Event Arena", image: "assets/images/dj-night.jpeg", description: "A high-energy music night with lights, sound and a dance floor. Bring your friends and enjoy the show." },
  { id: 9, title: "Tech Talks & Showcase", category: "Technology", date: "20 DEC 2026", venue: "Academic Block", image: "assets/images/tech-event.jpeg", description: "A showcase-style event where students can discuss technology, share projects and learn from one another." }
];

const eventGrid = document.getElementById("eventGrid");
const searchInput = document.getElementById("searchInput");
const filterList = document.getElementById("filterList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const eventModal = document.getElementById("eventModal");
const registrationModal = document.getElementById("registrationModal");
let activeCategory = "All";
let selectedEvent = null;

function renderEvents() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = events.filter(event => {
    const matchesCategory = activeCategory === "All" || event.category === activeCategory;
    const matchesSearch = `${event.title} ${event.category} ${event.description}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  eventGrid.innerHTML = filtered.map(event => `
    <article class="event-card" tabindex="0" role="button" aria-label="View ${event.title} details" data-event-id="${event.id}">
      <div class="event-card-image">
        <img src="${event.image}" alt="${event.title}" loading="lazy">
        <span class="event-category">${event.category}</span>
      </div>
      <div class="event-card-body">
        <span class="event-card-meta">${event.date} · CAMPUS EVENT</span>
        <h3>${event.title}</h3>
        <div class="event-card-bottom"><span>${event.venue}</span><b>↗</b></div>
      </div>
    </article>
  `).join("");

  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "EXPERIENCE" : "EXPERIENCES"}`;
  emptyState.hidden = filtered.length !== 0;
}

function openEvent(eventId) {
  selectedEvent = events.find(event => event.id === Number(eventId));
  if (!selectedEvent) return;
  document.getElementById("modalImage").style.backgroundImage = `url("${selectedEvent.image}")`;
  document.getElementById("modalCategory").textContent = selectedEvent.category.toUpperCase() + " / CAMPUS EVENT";
  document.getElementById("modalTitle").textContent = selectedEvent.title;
  document.getElementById("modalDescription").textContent = selectedEvent.description;
  document.getElementById("modalDate").textContent = "DATE  ·  " + selectedEvent.date;
  document.getElementById("modalVenue").textContent = "VENUE  ·  " + selectedEvent.venue;
  eventModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.hidden = true;
  if (eventModal.hidden && registrationModal.hidden) document.body.style.overflow = "";
}

function openRegistration() {
  if (!selectedEvent) return;
  document.getElementById("selectedEvent").value = selectedEvent.title;
  document.getElementById("formError").textContent = "";
  document.getElementById("successMessage").hidden = true;
  document.getElementById("registrationForm").hidden = false;
  eventModal.hidden = true;
  registrationModal.hidden = false;
}

eventGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-event-id]");
  if (card) openEvent(card.dataset.eventId);
});
eventGrid.addEventListener("keydown", event => {
  const card = event.target.closest("[data-event-id]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openEvent(card.dataset.eventId);
  }
});
searchInput.addEventListener("input", renderEvents);
filterList.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filterList.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("selected", item === button));
  renderEvents();
});

document.getElementById("modalClose").addEventListener("click", () => closeModal(eventModal));
document.getElementById("registrationClose").addEventListener("click", () => closeModal(registrationModal));
document.getElementById("registerFromModal").addEventListener("click", openRegistration);
[eventModal, registrationModal].forEach(modal => modal.addEventListener("click", event => {
  if (event.target === modal) closeModal(modal);
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal(eventModal);
    closeModal(registrationModal);
  }
});

document.getElementById("registrationForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const consent = document.getElementById("consent").checked;
  const error = document.getElementById("formError");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !consent) {
    error.textContent = "Please complete all fields and confirm the demo registration notice.";
    return;
  }
  if (!emailPattern.test(email)) {
    error.textContent = "Please enter a valid email address.";
    return;
  }

  const registrations = JSON.parse(localStorage.getItem("campusEventHubRegistrations") || "[]");
  registrations.push({
    name,
    email,
    event: selectedEvent.title,
    submittedAt: new Date().toISOString()
  });
  localStorage.setItem("campusEventHubRegistrations", JSON.stringify(registrations));
  document.getElementById("registrationForm").hidden = true;
  document.getElementById("successMessage").hidden = false;
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

renderEvents();

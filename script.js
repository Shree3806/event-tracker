let events = JSON.parse(localStorage.getItem("events")) || [];

// Add Event
function addEvent() {
  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;

  if (!name || !date) return alert("Fill all fields!");

  events.push({
    id: Date.now(),
    name,
    date,
    category,
    status: "Upcoming"
  });

  save();
  renderEvents();
}

// Delete Event
function deleteEvent(id) {
  events = events.filter(e => e.id !== id);
  save();
  renderEvents();
}

// Mark Completed
function markDone(id) {
  events = events.map(e =>
    e.id === id ? { ...e, status: "Completed" } : e
  );
  save();
  renderEvents();
}

// Save to localStorage
function save() {
  localStorage.setItem("events", JSON.stringify(events));
}

// Countdown
function getDaysLeft(date) {
  const today = new Date();
  const eventDate = new Date(date);
  const diff = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
  return diff > 0 ? `${diff} days left` : "Event Passed";
}

// Render Events
function renderEvents() {
  const list = document.getElementById("eventList");
  const search = document.getElementById("search").value.toLowerCase();
  const filter = document.getElementById("filter").value;

  list.innerHTML = "";

  let filtered = events.filter(e =>
    e.name.toLowerCase().includes(search)
  );

  if (filter !== "All") {
    filtered = filtered.filter(e => e.status === filter);
  }

  filtered.forEach(e => {
    const div = document.createElement("div");
    div.className = `event ${e.status === "Completed" ? "completed" : ""}`;

    div.innerHTML = `
      <h3>${e.name}</h3>
      <p>📅 ${e.date}</p>
      <p>📁 ${e.category}</p>
      <p>⏳ ${getDaysLeft(e.date)}</p>
      <p>Status: ${e.status}</p>

      <button onclick="markDone(${e.id})">Done</button>
      <button onclick="deleteEvent(${e.id})">Delete</button>
    `;

    list.appendChild(div);
  });

  document.getElementById("total").innerText =
    "Total Events: " + filtered.length;
}

// Dark Mode
document.getElementById("darkBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

// Initial Render
renderEvents();
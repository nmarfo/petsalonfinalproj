// ---------- Utilities ----------
function getInt(key, fallback = 0) {
  const v = parseInt(localStorage.getItem(key) || "", 10);
  return isNaN(v) ? fallback : v;
}
function set(key, val) { localStorage.setItem(key, String(val)); }
function get(key) { return localStorage.getItem(key); }

// ---------- Services dropdown (read multiple services) ----------
function populateServiceDropdown() {
  const select = document.querySelector('#petForm select[name="service"]');
  select.innerHTML = '<option value="">Select Service</option>';

  const count = getInt("serviceCount", 0);
  let added = 0;

  for (let i = 1; i <= count; i++) {
    if (get(`service_${i}_deleted`) === "1") continue;
    const name = get(`service_${i}_name`);
    if (!name) continue;

    const price = get(`service_${i}_price`) || "";
    const opt = document.createElement("option");
    opt.value = name; // simple: store service name with the pet
    opt.textContent = price ? `${name} - $${price}` : name;
    select.appendChild(opt);
    added++;
  }

  if (added === 0) {
    const opt = document.createElement("option");
    opt.textContent = "No services available (add some first)";
    opt.disabled = true;
    select.appendChild(opt);
  }
}

// ---------- Pets table logic (no JSON) ----------
function renderPetsTable() {
  const tbody = document.querySelector("#petsTable tbody");
  tbody.innerHTML = "";

  const count = getInt("petCount", 0);
  if (count === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="7" class="text-muted">No pets registered yet.</td>`;
    tbody.appendChild(tr);
    return;
  }

  for (let i = 1; i <= count; i++) {
    if (get(`pet_${i}_deleted`) === "1") continue;

    const name = get(`pet_${i}_name`);
    if (!name) continue;

    const age = get(`pet_${i}_age`) || "";
    const gender = get(`pet_${i}_gender`) || "";
    const breed = get(`pet_${i}_breed`) || "";
    const color = get(`pet_${i}_color`) || "";
    const service = get(`pet_${i}_service`) || "";

    const tr = document.createElement("tr");
    tr.dataset.id = String(i);
    tr.innerHTML = `
      <td>${name}</td>
      <td>${age}</td>
      <td>${gender}</td>
      <td>${breed}</td>
      <td>${color}</td>
      <td>${service}</td>
      <td>
        <button class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  }

  tbody.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-del");
      set(`pet_${id}_deleted`, "1");
      renderPetsTable();
    });
  });
}

function handleRegisterPet(e) {
  e.preventDefault();
  const form = document.getElementById("petForm");
  const name = form.elements["name"].value.trim();
  const age = form.elements["age"].value.trim();
  const breed = form.elements["breed"].value;
  const gender = form.elements["gender"].value;
  const color = form.elements["color"].value.trim();
  const service = form.elements["service"].value;

  if (!name || !age || !breed || !service) {
    alert("Please fill all required fields!");
    return;
  }

  let count = getInt("petCount", 0) + 1;
  set("petCount", count);

  set(`pet_${count}_name`, name);
  set(`pet_${count}_age`, age);
  set(`pet_${count}_breed`, breed);
  set(`pet_${count}_gender`, gender);
  set(`pet_${count}_color`, color);
  set(`pet_${count}_service`, service);
  set(`pet_${count}_deleted`, "0");

  form.reset();
  renderPetsTable();
}

// ---------- Appointment (single, no JSON) ----------
function renderAppointment() {
  const apptPet = get("appt_pet");
  const apptDate = get("appt_date");
  const apptTime = get("appt_time");
  const out = document.getElementById("apptResult");

  out.textContent = (apptPet && apptDate && apptTime)
    ? `Appointment saved: ${apptPet} on ${apptDate} at ${apptTime}.`
    : "No appointment saved.";
}

function wireAppointments() {
  const saveBtn = document.getElementById("apptSaveBtn");
  const clearBtn = document.getElementById("apptClearBtn");

  if (saveBtn) {
    saveBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const pet = document.getElementById("apptPet").value.trim();
      const date = document.getElementById("apptDate").value;
      const time = document.getElementById("apptTime").value;

      if (!pet || !date || !time) {
        alert("Please complete all appointment fields.");
        return;
      }

      set("appt_pet", pet);
      set("appt_date", date);
      set("appt_time", time);
      renderAppointment();

      document.getElementById("apptForm")?.reset();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem("appt_pet");
      localStorage.removeItem("appt_date");
      localStorage.removeItem("appt_time");
      renderAppointment();
    });
  }
}

// ---------- Init ----------
window.addEventListener("DOMContentLoaded", () => {
  const petForm = document.getElementById("petForm");
  if (petForm) {
    populateServiceDropdown();
    renderPetsTable();
    petForm.addEventListener("submit", handleRegisterPet);
  }

  if (document.getElementById("apptForm")) {
    wireAppointments();
    renderAppointment();
  }
});

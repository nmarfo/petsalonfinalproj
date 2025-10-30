// =============== Helpers (no JSON) ===============
function getInt(key, fallback = 0) {
  const v = parseInt(localStorage.getItem(key) || "", 10);
  return isNaN(v) ? fallback : v;
}
function set(key, val) { localStorage.setItem(key, String(val)); }
function get(key) { return localStorage.getItem(key); }

// =============== Validation ===============
function validateServiceForm(form) {
  form.classList.add("was-validated");
  if (!form.checkValidity()) return false;

  const priceVal = parseFloat(document.getElementById("servicePrice").value);
  if (isNaN(priceVal) || priceVal <= 0) return false;

  return true;
}

// =============== CRUD (no JSON) ===============
function addService(name, desc, price) {
  let count = getInt("serviceCount", 0) + 1;
  set("serviceCount", count);

  set(`service_${count}_name`, name);
  set(`service_${count}_desc`, desc);
  set(`service_${count}_price`, price);
  set(`service_${count}_deleted`, "0");
}

function deleteService(id) {
  set(`service_${id}_deleted`, "1");
  renderServiceTable();
}

function renderServiceTable() {
  const tbody = document.querySelector("#servicesTable tbody");
  tbody.innerHTML = "";

  const count = getInt("serviceCount", 0);
  let visible = 0;

  for (let i = 1; i <= count; i++) {
    if (get(`service_${i}_deleted`) === "1") continue;
    const name = get(`service_${i}_name`);
    if (!name) continue;

    const desc = get(`service_${i}_desc`) || "";
    const price = get(`service_${i}_price`) || "";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i}</td>
      <td>${name}</td>
      <td>${desc}</td>
      <td>${price}</td>
      <td>
        <button class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
    visible++;
  }

  if (visible === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="5" class="text-muted">No services saved yet.</td>`;
    tbody.appendChild(tr);
  }

  tbody.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = e.currentTarget.getAttribute("data-del");
      deleteService(id);
    });
  });
}

// =============== Init / Events ===============
window.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("servicesForm");
  const saveBtn = document.getElementById("saveBtn");
  const clearBtn = document.getElementById("clearBtn");

  renderServiceTable();

  saveBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validateServiceForm(form)) return;

    const name = document.getElementById("serviceName").value.trim();
    const desc = document.getElementById("serviceDescription").value.trim();
    const price = document.getElementById("servicePrice").value.trim();

    addService(name, desc, price);

    form.reset();
    form.classList.remove("was-validated");
    renderServiceTable();
  });

  clearBtn.addEventListener("click", () => {
    form.reset();
    form.classList.remove("was-validated");
  });
});

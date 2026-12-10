/**
 * EcoHuella - Lógica de Interfaz
 * Arquitectura modular: ejecuta cada módulo según la página abierta sin interferir con las demás.
 */
document.addEventListener("DOMContentLoaded", () => {
  initSharedNavigation();

  // 1. Interfaz de Estudiantes Universitarios (index.html)
  if (document.getElementById("studentEcoPortal")) {
    initStudentEcoPortal();
  }

  // 2. Interfaz de Docentes Universitarios (DOCENTES.HTML)
  if (document.getElementById("facultyEcoPortal")) {
    initFacultyEcoPortal();
  }

  // 3. Interfaz de Personas Adultas o con Movilidad Reducida (MOVILIDAD.HTML)
  if (document.getElementById("accessibleEcoPortal")) {
    initAccessibleEcoPortal();
  }
});

/* ==========================================================================
   DATOS COMPARTIDOS DE VEHÍCULOS Y EMISIONES (g CO₂ / km)
   ========================================================================== */
const ECO_VEHICLES = [
  {
    id: "bicicleta",
    name: "Bicicleta",
    category: "Cero emisiones",
    gramsPerKm: 0,
    impactLevel: "Contamina menos",
    impactClass: "status-low",
    barClass: "fill-low",
    costTag: "Costo $0 · Ideal hasta 10 km"
  },
  {
    id: "caminata",
    name: "Caminata",
    category: "Cero emisiones",
    gramsPerKm: 0,
    impactLevel: "Contamina menos",
    impactClass: "status-low",
    barClass: "fill-low",
    costTag: "Costo $0 · Ideal hasta 4 km"
  },
  {
    id: "bus_campus",
    name: "Bus institucional / universitario",
    category: "Transporte público",
    gramsPerKm: 35,
    impactLevel: "Contamina menos",
    impactClass: "status-low",
    barClass: "fill-low",
    costTag: "Ruta institucional de baja emisión"
  },
  {
    id: "electrico",
    name: "Auto eléctrico",
    category: "Vehículos particulares",
    gramsPerKm: 45,
    impactLevel: "Emisión baja",
    impactClass: "status-low",
    barClass: "fill-low",
    costTag: "Bajo costo energético por km"
  },
  {
    id: "publico",
    name: "Transporte público urbano",
    category: "Transporte público",
    gramsPerKm: 68,
    impactLevel: "Emisión baja",
    impactClass: "status-low",
    barClass: "fill-low",
    costTag: "Tarifa urbana integrada"
  },
  {
    id: "hibrido",
    name: "Auto híbrido",
    category: "Vehículos particulares",
    gramsPerKm: 105,
    impactLevel: "Emisión media",
    impactClass: "status-medium",
    barClass: "fill-medium",
    costTag: "Consumo moderado de combustible"
  },
  {
    id: "diesel",
    name: "Auto diésel",
    category: "Vehículos particulares",
    gramsPerKm: 171,
    impactLevel: "Contamina más",
    impactClass: "status-high",
    barClass: "fill-high",
    costTag: "Alto impacto ambiental"
  },
  {
    id: "gasolina",
    name: "Auto a gasolina",
    category: "Vehículos particulares",
    gramsPerKm: 192,
    impactLevel: "Contamina más",
    impactClass: "status-high",
    barClass: "fill-high",
    costTag: "Mayor emisión por pasajero"
  }
];

function getEcoVehicle(id) {
  return ECO_VEHICLES.find((v) => v.id === id) || ECO_VEHICLES[0];
}

function calcEmissionKg(distanceKm, vehicleId) {
  const v = getEcoVehicle(vehicleId);
  return Number(((distanceKm * v.gramsPerKm) / 1000).toFixed(2));
}

function calcSavedAgainstGasolineKg(distanceKm, vehicleId) {
  const v = getEcoVehicle(vehicleId);
  if (v.gramsPerKm >= 192) return 0;
  const baselineGas = calcEmissionKg(distanceKm, "gasolina");
  const actual = calcEmissionKg(distanceKm, vehicleId);
  return Math.max(0, Number((baselineGas - actual).toFixed(2)));
}

/* ==========================================================================
   1. NAVEGACIÓN COMPARTIDA (MENÚ MÓVIL)
   ========================================================================== */
function initSharedNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mainNav.classList.toggle("open");
  });
}

/* ==========================================================================
   2. NOTIFICACIONES DE ESTADO DEL SISTEMA
   ========================================================================== */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 4800);
}

/* ==========================================================================
   3. INTERFAZ ESTUDIANTES UNIVERSITARIOS (index.html)
   ========================================================================== */
function initStudentEcoPortal() {
  const campusBuses = [
    {
      id: "BUS-01",
      route: "Ruta Norte — Estación Metro ↔ Campus Central",
      schedule: "Salida 07:15 AM y 01:30 PM",
      seats: 12,
      co2SavedPerTrip: "1.45 kg CO₂"
    },
    {
      id: "BUS-02",
      route: "Ruta Sur — Av. Universitaria ↔ Facultad de Ingeniería",
      schedule: "Salida 07:30 AM y 02:00 PM",
      seats: 7,
      co2SavedPerTrip: "1.80 kg CO₂"
    },
    {
      id: "BUS-03",
      route: "Ruta Este — Terminal Terrestre ↔ Biblioteca Central",
      schedule: "Salida 08:00 AM y 04:15 PM",
      seats: 5,
      co2SavedPerTrip: "2.10 kg CO₂"
    }
  ];

  const carpoolOffers = [
    {
      id: "CAR-01",
      driver: "Camila Rojas (Ing. Ambiental)",
      route: "Miraflores → Campus Principal",
      schedule: "Lun a Vie · 07:20 AM",
      seats: 3,
      vehicle: "Auto híbrido compartido"
    },
    {
      id: "CAR-02",
      driver: "Mateo Silva (Economía)",
      route: "Zona Residencial Oeste → Campus Principal",
      schedule: "Mar y Jue · 08:15 AM",
      seats: 2,
      vehicle: "Auto eléctrico compartido"
    },
    {
      id: "CAR-03",
      driver: "Lucía Paredes (Derecho)",
      route: "Estación Central → Pabellón A",
      schedule: "Lun, Mié y Vie · 09:00 AM",
      seats: 2,
      vehicle: "Auto a gasolina (3 pasajeros)"
    }
  ];

  let studentTrips = [
    {
      id: "TR-101",
      origin: "Estación Central de Metro",
      distance: 6.0,
      vehicleId: "bus_campus",
      co2Kg: 0.21,
      savedKg: 0.94,
      aiAdapted: false
    },
    {
      id: "TR-102",
      origin: "Distrito Miraflores / Sur",
      distance: 11.5,
      vehicleId: "gasolina",
      co2Kg: 2.21,
      savedKg: 0,
      aiAdapted: false
    }
  ];

  let activeBookings = [
    {
      id: "BK-01",
      type: "Bus Universitario",
      title: "Ruta Norte — Estación Metro ↔ Campus Central",
      detail: "Salida 07:15 AM · Cupo confirmado",
      sourceId: "BUS-01",
      sourceType: "bus"
    }
  ];

  let currentCategoryFilter = "Todos";
  let currentSearchFilter = "";
  let pendingAiSuggestion = null;

  const originPreset = document.getElementById("originPreset");
  const tripOriginInput = document.getElementById("tripOriginInput");
  const tripDistanceInput = document.getElementById("tripDistanceInput");
  const tripVehicleSelect = document.getElementById("tripVehicleSelect");
  const liveCalculationBox = document.getElementById("liveCalculationBox");
  const tripCalculatorForm = document.getElementById("tripCalculatorForm");
  const aiRecommendationBody = document.getElementById("aiRecommendationBody");

  const vehicleSearchInput = document.getElementById("vehicleSearchInput");
  const compareDistanceInput = document.getElementById("compareDistanceInput");
  const clearVehicleFilterBtn = document.getElementById("clearVehicleFilterBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const vehicleResultsCount = document.getElementById("vehicleResultsCount");
  const vehicleComparatorGrid = document.getElementById("vehicleComparatorGrid");

  const campusBusList = document.getElementById("campusBusList");
  const carpoolList = document.getElementById("carpoolList");
  const tripHistoryList = document.getElementById("tripHistoryList");
  const activeBookingsList = document.getElementById("activeBookingsList");
  const editTripForm = document.getElementById("editTripForm");
  const cancelEditTripBtn = document.getElementById("cancelEditTripBtn");

  const totalTripsCount = document.getElementById("totalTripsCount");
  const totalDistanceCount = document.getElementById("totalDistanceCount");
  const totalCo2Count = document.getElementById("totalCo2Count");
  const totalSavedCo2Count = document.getElementById("totalSavedCo2Count");

  function updateLivePreview() {
    const distance = parseFloat(tripDistanceInput.value);
    const vehicleId = tripVehicleSelect.value;

    if (!distance || distance <= 0 || !vehicleId) {
      liveCalculationBox.innerHTML =
        "<span>Completa la distancia y el vehículo para ver la emisión estimada antes de registrar.</span>";
      return;
    }

    const vehicle = getEcoVehicle(vehicleId);
    const co2Kg = calcEmissionKg(distance, vehicleId);

    liveCalculationBox.innerHTML = `
      <strong>Estimación inmediata:</strong> ${distance.toFixed(1)} km en <strong>${vehicle.name}</strong> 
      generan <strong>${co2Kg.toFixed(2)} kg de CO₂</strong> (${vehicle.impactLevel}).
    `;
  }

  if (originPreset) {
    originPreset.addEventListener("change", () => {
      if (!originPreset.value) return;
      const [place, dist] = originPreset.value.split("|");
      tripOriginInput.value = place;
      tripDistanceInput.value = dist;
      updateLivePreview();
    });
  }

  tripDistanceInput.addEventListener("input", updateLivePreview);
  tripVehicleSelect.addEventListener("change", updateLivePreview);

  tripCalculatorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const origin = tripOriginInput.value.trim();
    const distance = parseFloat(tripDistanceInput.value);
    const vehicleId = tripVehicleSelect.value;

    if (!origin || isNaN(distance) || distance <= 0 || distance > 500 || !vehicleId) {
      showToast("Por favor ingresa un origen válido y una distancia mayor a 0 km.");
      return;
    }

    // Prevención de viajes duplicados idénticos
    const isDuplicate = studentTrips.some(
      (t) =>
        t.origin.toLowerCase() === origin.toLowerCase() &&
        t.distance === distance &&
        t.vehicleId === vehicleId
    );
    if (isDuplicate) {
      showToast("Este trayecto con el mismo vehículo y distancia ya está registrado.");
      return;
    }

    const co2Kg = calcEmissionKg(distance, vehicleId);
    const initialSaved = calcSavedAgainstGasolineKg(distance, vehicleId);

    const newTrip = {
      id: `TR-${Date.now()}`,
      origin,
      distance,
      vehicleId,
      co2Kg,
      savedKg: initialSaved,
      aiAdapted: false
    };

    studentTrips.unshift(newTrip);
    renderHistoryAndSummary();
    generateAiRecommendation(newTrip);

    tripCalculatorForm.reset();
    updateLivePreview();
    showToast(`Viaje registrado: ${origin} (${co2Kg.toFixed(2)} kg CO₂).`);
  });

  function generateAiRecommendation(trip) {
    const currentVehicle = getEcoVehicle(trip.vehicleId);

    if (currentVehicle.gramsPerKm <= 35) {
      pendingAiSuggestion = null;
      aiRecommendationBody.innerHTML = `
        <div class="ai-recommendation-box">
          <p><strong>¡Excelente elección sostenible!</strong></p>
          <p>Tu traslado desde <strong>${trip.origin}</strong> (${trip.distance} km) en <strong>${currentVehicle.name}</strong> ya se encuentra entre las opciones de menor impacto ambiental.</p>
          <span class="ai-savings-pill">Ahorro estimado frente a auto a gasolina: ${trip.savedKg.toFixed(2)} kg CO₂</span>
        </div>
        <p class="text-muted">Puedes seguir registrando tus próximos viajes o reservar tu cupo en el bus del campus.</p>
      `;
      return;
    }

    let recommendedVehicleId = "bus_campus";
    let reasonText =
      "El Bus Universitario cubre las rutas troncales sin costo para estudiantes y reduce drásticamente las emisiones por pasajero.";

    if (trip.distance <= 5.5) {
      recommendedVehicleId = "bicicleta";
      reasonText =
        "Para distancias menores a 6 km, la bicicleta elimina por completo las emisiones de CO₂ y evita congestión en los accesos al campus.";
    } else if (trip.distance > 14) {
      recommendedVehicleId = "publico";
      reasonText =
        "Para trayectos largos, el transporte público urbano o el bus universitario optimizan el consumo energético y reducen tu gasto diario.";
    }

    const recommendedVehicle = getEcoVehicle(recommendedVehicleId);
    const newCo2 = calcEmissionKg(trip.distance, recommendedVehicleId);
    const co2Savings = Number((trip.co2Kg - newCo2).toFixed(2));

    pendingAiSuggestion = {
      tripId: trip.id,
      recommendedVehicleId,
      co2Savings
    };

    aiRecommendationBody.innerHTML = `
      <div class="ai-recommendation-box">
        <p><strong>Detectamos una oportunidad de ahorro ambiental en tu ruta (${trip.origin} · ${trip.distance} km):</strong></p>
        <p>Si cambias <strong>${currentVehicle.name}</strong> (${trip.co2Kg.toFixed(2)} kg CO₂) por <strong>${recommendedVehicle.name}</strong> (${newCo2.toFixed(2)} kg CO₂):</p>
        <span class="ai-savings-pill">Ahorrarías ${co2Savings.toFixed(2)} kg de CO₂ en este viaje</span>
        <p class="text-muted" style="margin-top: 0.4rem;">${reasonText}</p>

        <div class="ai-alt-selector">
          <label for="aiCustomAltSelect" style="font-size: 0.88rem; font-weight: 600; display: block; margin-bottom: 0.3rem;">
            O elige otra alternativa si prefieres modificar la sugerencia:
          </label>
          <select id="aiCustomAltSelect" class="form-control">
            <option value="bus_campus" ${recommendedVehicleId === "bus_campus" ? "selected" : ""}>Bus universitario (35 g CO₂/km)</option>
            <option value="bicicleta" ${recommendedVehicleId === "bicicleta" ? "selected" : ""}>Bicicleta (0 g CO₂/km)</option>
            <option value="caminata" ${recommendedVehicleId === "caminata" ? "selected" : ""}>Caminata (0 g CO₂/km)</option>
            <option value="publico" ${recommendedVehicleId === "publico" ? "selected" : ""}>Transporte público urbano (68 g CO₂/km)</option>
            <option value="electrico" ${recommendedVehicleId === "electrico" ? "selected" : ""}>Auto eléctrico (45 g CO₂/km)</option>
          </select>
        </div>

        <div class="action-group">
          <button type="button" id="acceptAiBtn" class="btn btn-accent btn-sm">Aceptar Recomendación</button>
          <button type="button" id="modifyAiBtn" class="btn btn-secondary btn-sm">Aplicar Alternativa Elegida</button>
          <button type="button" id="rejectAiBtn" class="btn btn-danger-outline btn-sm">Mantener mi Vehículo</button>
        </div>
      </div>
    `;
  }

  aiRecommendationBody.addEventListener("click", (e) => {
    if (!pendingAiSuggestion) return;

    const trip = studentTrips.find((t) => t.id === pendingAiSuggestion.tripId);
    if (!trip) return;

    if (e.target.id === "acceptAiBtn") {
      applyVehicleChangeToTrip(trip, pendingAiSuggestion.recommendedVehicleId);
      pendingAiSuggestion = null;
      aiRecommendationBody.innerHTML = `
        <div class="ai-recommendation-box">
          <p><strong>✅ Recomendación aplicada a tu historial.</strong></p>
          <p>Tu trayecto desde <strong>${trip.origin}</strong> ahora está registrado con <strong>${getEcoVehicle(trip.vehicleId).name}</strong> y sumaste <strong>${trip.savedKg.toFixed(2)} kg de CO₂ ahorrados</strong>.</p>
        </div>
      `;
    }

    if (e.target.id === "modifyAiBtn") {
      const customSelect = document.getElementById("aiCustomAltSelect");
      const chosenId = customSelect ? customSelect.value : pendingAiSuggestion.recommendedVehicleId;
      applyVehicleChangeToTrip(trip, chosenId);
      pendingAiSuggestion = null;
      aiRecommendationBody.innerHTML = `
        <div class="ai-recommendation-box">
          <p><strong>✅ Alternativa personalizada aplicada.</strong></p>
          <p>Actualizaste tu viaje a <strong>${getEcoVehicle(chosenId).name}</strong> manteniendo el control de tu traslado.</p>
        </div>
      `;
    }

    if (e.target.id === "rejectAiBtn") {
      pendingAiSuggestion = null;
      aiRecommendationBody.innerHTML = `
        <p class="text-muted">Has decidido mantener tu vehículo original para este viaje. Cuando quieras evaluar otro trayecto, usa la calculadora de la izquierda.</p>
      `;
      showToast("Se mantuvo tu elección original de transporte.");
    }
  });

  function applyVehicleChangeToTrip(trip, newVehicleId) {
    const oldCo2 = trip.co2Kg;
    const newCo2 = calcEmissionKg(trip.distance, newVehicleId);
    const diff = Math.max(0, Number((oldCo2 - newCo2).toFixed(2)));

    trip.vehicleId = newVehicleId;
    trip.co2Kg = newCo2;
    trip.savedKg = calcSavedAgainstGasolineKg(trip.distance, newVehicleId);
    trip.aiAdapted = true;

    renderHistoryAndSummary();
    showToast(`Viaje actualizado a ${getEcoVehicle(newVehicleId).name}. Ahorro registrado: ${diff.toFixed(2)} kg CO₂.`);
  }

  function renderVehicleComparator() {
    const query = currentSearchFilter.trim().toLowerCase();
    const refDistance = Math.max(0.5, parseFloat(compareDistanceInput.value) || 10);

    const filtered = ECO_VEHICLES.filter((v) => {
      const matchesCat = currentCategoryFilter === "Todos" || v.category === currentCategoryFilter;
      const matchesText =
        v.name.toLowerCase().includes(query) ||
        v.category.toLowerCase().includes(query) ||
        v.impactLevel.toLowerCase().includes(query);
      return matchesCat && matchesText;
    });

    vehicleResultsCount.textContent = `Mostrando ${filtered.length} opción(es) para una ruta de ${refDistance} km (ordenadas de menor a mayor impacto)`;

    if (filtered.length === 0) {
      vehicleComparatorGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>No hay vehículos que coincidan con tu búsqueda.</strong></p>
          <p>Presiona "Restablecer" para volver a ver todas las alternativas.</p>
        </div>
      `;
      return;
    }

    vehicleComparatorGrid.innerHTML = filtered
      .map((v) => {
        const tripEmission = ((v.gramsPerKm * refDistance) / 1000).toFixed(2);
        const barWidth = Math.min(100, Math.round((v.gramsPerKm / 192) * 100));

        return `
          <article class="card">
            <div>
              <div class="item-meta">
                <span class="tag-category">${v.category}</span>
                <span class="status-badge ${v.impactClass}">${v.impactLevel}</span>
              </div>
              <h3>${v.name}</h3>
              <div class="emission-meter" aria-hidden="true">
                <div class="emission-fill ${v.barClass}" style="width: ${Math.max(6, barWidth)}%;"></div>
              </div>
              <p class="emission-numbers">
                <strong>${tripEmission} kg CO₂</strong> en ${refDistance} km<br>
                <span class="text-muted">Factor: ${v.gramsPerKm} g CO₂/km · ${v.costTag}</span>
              </p>
            </div>
            <button type="button" class="btn btn-outline-blue btn-sm btn-block select-for-calc-btn" data-id="${v.id}">
              Usar en Calculadora
            </button>
          </article>
        `;
      })
      .join("");
  }

  vehicleSearchInput.addEventListener("input", (e) => {
    currentSearchFilter = e.target.value;
    renderVehicleComparator();
  });

  compareDistanceInput.addEventListener("input", renderVehicleComparator);

  clearVehicleFilterBtn.addEventListener("click", () => {
    currentSearchFilter = "";
    vehicleSearchInput.value = "";
    compareDistanceInput.value = "10";
    currentCategoryFilter = "Todos";
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === "Todos");
    });
    renderVehicleComparator();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      currentCategoryFilter = button.dataset.category;
      renderVehicleComparator();
    });
  });

  vehicleComparatorGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".select-for-calc-btn");
    if (!btn) return;

    tripVehicleSelect.value = btn.dataset.id;
    if (!tripDistanceInput.value) {
      tripDistanceInput.value = compareDistanceInput.value || "10";
    }
    updateLivePreview();
    document.getElementById("calculadora-trayectos").scrollIntoView({ behavior: "smooth" });
    showToast(`Vehículo "${getEcoVehicle(btn.dataset.id).name}" cargado en la calculadora.`);
  });

  function renderSharedMobility() {
    campusBusList.innerHTML = campusBuses
      .map((bus) => {
        const alreadyBooked = activeBookings.some(
          (b) => b.sourceType === "bus" && b.sourceId === bus.id
        );
        return `
          <div class="shared-item">
            <div class="shared-item-info">
              <strong>${bus.route}</strong>
              <span>${bus.schedule} · Ahorro: ${bus.co2SavedPerTrip}</span>
              <span>Cupos disponibles: <strong>${bus.seats}</strong></span>
            </div>
            <button 
              type="button" 
              class="btn ${alreadyBooked ? "btn-secondary" : "btn-accent"} btn-sm book-bus-btn" 
              data-id="${bus.id}"
              ${alreadyBooked || bus.seats <= 0 ? "disabled" : ""}
            >
              ${alreadyBooked ? "Cupo Reservado" : "Reservar Cupo"}
            </button>
          </div>
        `;
      })
      .join("");

    carpoolList.innerHTML = carpoolOffers
      .map((car) => {
        const alreadyJoined = activeBookings.some(
          (b) => b.sourceType === "carpool" && b.sourceId === car.id
        );
        return `
          <div class="shared-item">
            <div class="shared-item-info">
              <strong>${car.route}</strong>
              <span>Conductor: ${car.driver} · ${car.schedule}</span>
              <span>${car.vehicle} · Asientos libres: <strong>${car.seats}</strong></span>
            </div>
            <button 
              type="button" 
              class="btn ${alreadyJoined ? "btn-secondary" : "btn-accent"} btn-sm join-carpool-btn" 
              data-id="${car.id}"
              ${alreadyJoined || car.seats <= 0 ? "disabled" : ""}
            >
              ${alreadyJoined ? "Unido al Viaje" : "Unirse al Viaje"}
            </button>
          </div>
        `;
      })
      .join("");
  }

  campusBusList.addEventListener("click", (e) => {
    const btn = e.target.closest(".book-bus-btn");
    if (!btn) return;

    const alreadyBooked = activeBookings.some(
      (b) => b.sourceType === "bus" && b.sourceId === btn.dataset.id
    );
    if (alreadyBooked) return;

    const bus = campusBuses.find((b) => b.id === btn.dataset.id);
    if (bus && bus.seats > 0) {
      bus.seats -= 1;
      activeBookings.unshift({
        id: `BK-${Date.now()}`,
        type: "Bus Universitario",
        title: bus.route,
        detail: `${bus.schedule} · Ahorro: ${bus.co2SavedPerTrip}`,
        sourceId: bus.id,
        sourceType: "bus"
      });
      renderSharedMobility();
      renderActiveBookings();
      showToast(`Cupo reservado en ${bus.route}.`);
    }
  });

  carpoolList.addEventListener("click", (e) => {
    const btn = e.target.closest(".join-carpool-btn");
    if (!btn) return;

    const alreadyJoined = activeBookings.some(
      (b) => b.sourceType === "carpool" && b.sourceId === btn.dataset.id
    );
    if (alreadyJoined) return;

    const car = carpoolOffers.find((c) => c.id === btn.dataset.id);
    if (car && car.seats > 0) {
      car.seats -= 1;
      activeBookings.unshift({
        id: `BK-${Date.now()}`,
        type: "Carpooling Universitario",
        title: car.route,
        detail: `${car.driver} · ${car.schedule}`,
        sourceId: car.id,
        sourceType: "carpool"
      });
      renderSharedMobility();
      renderActiveBookings();
      showToast(`Te uniste al viaje compartido de ${car.driver}.`);
    }
  });

  function renderHistoryAndSummary() {
    const totalTrips = studentTrips.length;
    const totalKm = studentTrips.reduce((sum, t) => sum + t.distance, 0);
    const totalCo2 = studentTrips.reduce((sum, t) => sum + t.co2Kg, 0);
    const totalSaved = studentTrips.reduce((sum, t) => sum + t.savedKg, 0);

    totalTripsCount.textContent = String(totalTrips);
    totalDistanceCount.textContent = `${totalKm.toFixed(1)} km`;
    totalCo2Count.textContent = `${totalCo2.toFixed(2)} kg CO₂`;
    totalSavedCo2Count.textContent = `${totalSaved.toFixed(2)} kg CO₂`;

    if (studentTrips.length === 0) {
      tripHistoryList.innerHTML = `
        <div class="empty-state">
          <p><strong>No tienes viajes registrados todavía.</strong></p>
          <p>Usa la calculadora superior para registrar tu primer traslado al campus.</p>
        </div>
      `;
      return;
    }

    tripHistoryList.innerHTML = studentTrips
      .map((trip) => {
        const vehicle = getEcoVehicle(trip.vehicleId);
        return `
          <article class="history-card">
            <div class="history-card-top">
              <strong>${trip.origin} → Campus</strong>
              <span class="status-badge ${vehicle.impactClass}">${trip.co2Kg.toFixed(2)} kg CO₂</span>
            </div>
            <p class="history-card-details">
              Vehículo: <strong>${vehicle.name}</strong> · Distancia: <strong>${trip.distance.toFixed(1)} km</strong>
              ${trip.aiAdapted ? ' · <span style="color:#166534;font-weight:600;">Optimizado con IA</span>' : ""}
            </p>
            <div class="action-group">
              <button type="button" class="btn btn-secondary btn-sm edit-trip-btn" data-id="${trip.id}">
                Modificar Viaje
              </button>
              <button type="button" class="btn btn-danger-outline btn-sm delete-trip-btn" data-id="${trip.id}">
                Eliminar Registro
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderActiveBookings() {
    if (activeBookings.length === 0) {
      activeBookingsList.innerHTML = `
        <div class="empty-state">
          <p><strong>No tienes reservas de bus ni carpooling activas.</strong></p>
          <p>Puedes apartar tu asiento en la sección "Transporte Sostenible Compartido".</p>
        </div>
      `;
      return;
    }

    activeBookingsList.innerHTML = activeBookings
      .map(
        (bk) => `
        <article class="history-card">
          <div class="history-card-top">
            <span class="tag-category">${bk.type}</span>
            <span class="status-badge status-low">Confirmado</span>
          </div>
          <strong style="display:block; margin: 0.35rem 0;">${bk.title}</strong>
          <p class="history-card-details">${bk.detail}</p>
          <button type="button" class="btn btn-danger-outline btn-sm cancel-booking-btn" data-id="${bk.id}">
            Cancelar Reserva
          </button>
        </article>
      `
      )
      .join("");
  }

  tripHistoryList.addEventListener("click", (e) => {
    const editBtn = e.target.closest(".edit-trip-btn");
    const deleteBtn = e.target.closest(".delete-trip-btn");

    if (editBtn) {
      const trip = studentTrips.find((t) => t.id === editBtn.dataset.id);
      if (!trip) return;

      document.getElementById("editTripId").value = trip.id;
      document.getElementById("editTripOrigin").value = trip.origin;
      document.getElementById("editTripDistance").value = trip.distance;
      document.getElementById("editTripVehicle").value = trip.vehicleId;

      editTripForm.hidden = false;
      editTripForm.scrollIntoView({ behavior: "smooth" });
    }

    if (deleteBtn) {
      const index = studentTrips.findIndex((t) => t.id === deleteBtn.dataset.id);
      if (index !== -1) {
        const removed = studentTrips.splice(index, 1)[0];
        if (pendingAiSuggestion && pendingAiSuggestion.tripId === removed.id) {
          pendingAiSuggestion = null;
        }
        renderHistoryAndSummary();
        showToast(`Registro de viaje desde "${removed.origin}" eliminado.`);
      }
    }
  });

  editTripForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("editTripId").value;
    const origin = document.getElementById("editTripOrigin").value.trim();
    const distance = parseFloat(document.getElementById("editTripDistance").value);
    const vehicleId = document.getElementById("editTripVehicle").value;

    const trip = studentTrips.find((t) => t.id === id);
    if (!trip || !origin || isNaN(distance) || distance <= 0 || distance > 500) {
      showToast("Verifica que el origen y la distancia sean válidos.");
      return;
    }

    const newCo2 = calcEmissionKg(distance, vehicleId);

    trip.origin = origin;
    trip.distance = distance;
    trip.vehicleId = vehicleId;
    trip.co2Kg = newCo2;
    trip.savedKg = calcSavedAgainstGasolineKg(distance, vehicleId);

    if (pendingAiSuggestion && pendingAiSuggestion.tripId === trip.id) {
      generateAiRecommendation(trip);
    }

    editTripForm.hidden = true;
    renderHistoryAndSummary();
    showToast(`Viaje modificado correctamente (${newCo2.toFixed(2)} kg CO₂).`);
  });

  cancelEditTripBtn.addEventListener("click", () => {
    editTripForm.hidden = true;
  });

  activeBookingsList.addEventListener("click", (e) => {
    const cancelBtn = e.target.closest(".cancel-booking-btn");
    if (!cancelBtn) return;

    const index = activeBookings.findIndex((b) => b.id === cancelBtn.dataset.id);
    if (index !== -1) {
      const canceled = activeBookings.splice(index, 1)[0];

      if (canceled.sourceType === "bus") {
        const bus = campusBuses.find((b) => b.id === canceled.sourceId);
        if (bus) bus.seats += 1;
      } else if (canceled.sourceType === "carpool") {
        const car = carpoolOffers.find((c) => c.id === canceled.sourceId);
        if (car) car.seats += 1;
      }

      renderSharedMobility();
      renderActiveBookings();
      showToast(`Reserva cancelada: "${canceled.title}". El cupo volvió a quedar disponible.`);
    }
  });

  renderVehicleComparator();
  renderSharedMobility();
  renderHistoryAndSummary();
  renderActiveBookings();
}

/* ==========================================================================
   4. INTERFAZ DOCENTES UNIVERSITARIOS (DOCENTES.HTML)
   ========================================================================== */
function initFacultyEcoPortal() {
  let facultyRoutes = [
    {
      id: "FR-201",
      vehicleAlias: "Sedán Particular",
      vehicleId: "gasolina",
      origin: "San Isidro → Facultad de Ingeniería",
      schedule: "07:30 AM (Hora punta)",
      dailyDistance: 22.0,
      daysPerWeek: 4,
      weeklySavedKg: 0,
      aiOptimized: false
    },
    {
      id: "FR-202",
      vehicleAlias: "Transporte Institucional",
      vehicleId: "bus_campus",
      origin: "Estación Central → Pabellón de Posgrado",
      schedule: "02:30 PM (Turno tarde)",
      dailyDistance: 14.0,
      daysPerWeek: 1,
      weeklySavedKg: 2.2,
      aiOptimized: false
    }
  ];

  let incomingRequests = [
    {
      id: "REQ-01",
      colleague: "Dra. Patricia Mendoza (Dpto. Ciencias)",
      origin: "Óvalo Gutiérrez → Facultad de Ingeniería",
      days: "Lun, Mié y Vie · 07:30 AM",
      co2Reduction: "4.85 kg CO₂/semana",
      status: "Pendiente"
    },
    {
      id: "REQ-02",
      colleague: "Mg. Roberto Salas (Dpto. Sistemas)",
      origin: "Av. Javier Prado → Campus Central",
      days: "Mar y Jue · 07:30 AM",
      co2Reduction: "3.10 kg CO₂/semana",
      status: "Pendiente"
    }
  ];

  let activeFacultyCarpools = [
    {
      id: "FC-01",
      partner: "Dr. Javier Morales (Facultad de Economía)",
      route: "Miraflores ↔ Campus Universitario",
      schedule: "Viernes · 09:00 AM (Turno alternado)",
      vehicle: "Auto híbrido compartido (2 docentes)"
    }
  ];

  let activeAiPlan = null;

  const routeForm = document.getElementById("facultyRouteForm");
  const vehicleAliasInput = document.getElementById("facultyVehicleAlias");
  const vehicleTypeSelect = document.getElementById("facultyVehicleType");
  const routeOriginInput = document.getElementById("facultyRouteOrigin");
  const scheduleSlotSelect = document.getElementById("facultyScheduleSlot");
  const distanceInput = document.getElementById("facultyDistance");
  const daysPerWeekSelect = document.getElementById("facultyDaysPerWeek");
  const livePreviewBox = document.getElementById("facultyLivePreview");

  const aiBody = document.getElementById("facultyAiBody");

  const compareSearchInput = document.getElementById("facultyCompareSearch");
  const compareKmInput = document.getElementById("facultyCompareKm");
  const resetTableBtn = document.getElementById("facultyResetTableBtn");
  const comparisonTableBody = document.getElementById("facultyComparisonTableBody");

  const routesCountEl = document.getElementById("facultyRoutesCount");
  const weeklyKmEl = document.getElementById("facultyWeeklyKm");
  const weeklyCo2El = document.getElementById("facultyWeeklyCo2");
  const weeklySavedEl = document.getElementById("facultyWeeklySaved");

  const historyGrid = document.getElementById("facultyHistoryGrid");
  const editForm = document.getElementById("editFacultyRouteForm");
  const cancelEditBtn = document.getElementById("cancelEditFacultyBtn");

  const incomingList = document.getElementById("incomingCarpoolRequests");
  const myCarpoolsList = document.getElementById("myFacultyCarpools");

  function getWeeklyKm(route) {
    return Number((route.dailyDistance * route.daysPerWeek).toFixed(1));
  }

  function getWeeklyCo2(route) {
    return calcEmissionKg(getWeeklyKm(route), route.vehicleId);
  }

  function updateFacultyPreview() {
    const dist = parseFloat(distanceInput.value);
    const days = parseInt(daysPerWeekSelect.value, 10);
    const vId = vehicleTypeSelect.value;

    if (!dist || dist <= 0 || !vId) {
      livePreviewBox.innerHTML =
        "<span>Ingresa distancia, días y vehículo para previsualizar tu emisión semanal de CO₂.</span>";
      return;
    }

    const weeklyKm = dist * days;
    const weeklyCo2 = calcEmissionKg(weeklyKm, vId);
    const vehicle = getEcoVehicle(vId);

    livePreviewBox.innerHTML = `
      <strong>Impacto semanal estimado:</strong> ${weeklyKm.toFixed(1)} km/semana en <strong>${vehicle.name}</strong> 
      = <strong>${weeklyCo2.toFixed(2)} kg CO₂/semana</strong> (${vehicle.impactLevel}).
    `;
  }

  distanceInput.addEventListener("input", updateFacultyPreview);
  daysPerWeekSelect.addEventListener("change", updateFacultyPreview);
  vehicleTypeSelect.addEventListener("change", updateFacultyPreview);

  routeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const vehicleAlias = vehicleAliasInput.value.trim();
    const vehicleId = vehicleTypeSelect.value;
    const origin = routeOriginInput.value.trim();
    const schedule = scheduleSlotSelect.value;
    const dailyDistance = parseFloat(distanceInput.value);
    const daysPerWeek = parseInt(daysPerWeekSelect.value, 10);

    if (!vehicleAlias || !vehicleId || !origin || isNaN(dailyDistance) || dailyDistance <= 0 || dailyDistance > 300) {
      showToast("Completa todos los campos obligatorios con una distancia válida.");
      return;
    }

    // Prevención de rutas docentes duplicadas
    const isDuplicate = facultyRoutes.some(
      (r) =>
        r.origin.toLowerCase() === origin.toLowerCase() &&
        r.vehicleId === vehicleId &&
        r.schedule === schedule
    );
    if (isDuplicate) {
      showToast("Ya tienes registrada una ruta idéntica con el mismo vehículo y horario.");
      return;
    }

    const weeklyKm = dailyDistance * daysPerWeek;
    const actualCo2 = calcEmissionKg(weeklyKm, vehicleId);
    const saved = calcSavedAgainstGasolineKg(weeklyKm, vehicleId);

    const newRoute = {
      id: `FR-${Date.now()}`,
      vehicleAlias,
      vehicleId,
      origin,
      schedule,
      dailyDistance,
      daysPerWeek,
      weeklySavedKg: saved,
      aiOptimized: false
    };

    facultyRoutes.unshift(newRoute);
    renderFacultyHistory();
    runFacultyAiAnalysis();

    routeForm.reset();
    daysPerWeekSelect.value = "3";
    updateFacultyPreview();
    showToast(`Ruta registrada: ${origin} (${actualCo2.toFixed(2)} kg CO₂/semana).`);
  });

  function runFacultyAiAnalysis() {
    if (facultyRoutes.length === 0) {
      activeAiPlan = null;
      aiBody.innerHTML = `
        <p class="text-muted">Registra al menos una ruta habitual en el formulario para que la IA evalúe tus emisiones semanales y te proponga un plan de optimización.</p>
      `;
      return;
    }

    const sortedByCo2 = [...facultyRoutes].sort((a, b) => getWeeklyCo2(b) - getWeeklyCo2(a));
    const highestRoute = sortedByCo2[0];
    const currentCo2 = getWeeklyCo2(highestRoute);
    const weeklyKm = getWeeklyKm(highestRoute);
    const currentVehicle = getEcoVehicle(highestRoute.vehicleId);

    if (currentVehicle.gramsPerKm <= 45) {
      activeAiPlan = null;
      aiBody.innerHTML = `
        <div class="ai-recommendation-box">
          <p><strong>✅ Tus traslados docentes ya operan con baja huella de carbono.</strong></p>
          <p>Tu ruta principal (<strong>${highestRoute.origin}</strong>) utiliza <strong>${currentVehicle.name}</strong> generando apenas <strong>${currentCo2.toFixed(2)} kg CO₂/semana</strong>.</p>
          <span class="ai-savings-pill">Eficiencia ambiental óptima en el campus</span>
        </div>
      `;
      return;
    }

    const suggestedVehicleId = highestRoute.schedule.includes("Hora punta") ? "bus_campus" : "hibrido";
    const suggestedVehicle = getEcoVehicle(suggestedVehicleId);
    const optimizedCo2 = calcEmissionKg(weeklyKm, suggestedVehicleId);
    const weeklySavings = Number((currentCo2 - optimizedCo2).toFixed(2));
    const monthlySavings = Number((weeklySavings * 4).toFixed(2));

    activeAiPlan = {
      routeId: highestRoute.id,
      suggestedVehicleId,
      weeklySavings
    };

    aiBody.innerHTML = `
      <div class="ai-recommendation-box">
        <p><strong>🔍 Ruta de mayor emisión detectada:</strong> ${highestRoute.origin} (${highestRoute.daysPerWeek} días/sem · ${highestRoute.schedule})</p>
        <p>Actualmente generas <strong>${currentCo2.toFixed(2)} kg CO₂/semana</strong> con <strong>${currentVehicle.name}</strong>.</p>
        <span class="ai-savings-pill">Sugerencia IA: Ahorra ${weeklySavings.toFixed(2)} kg CO₂/semana (${monthlySavings} kg/mes)</span>
        <p class="text-muted" style="margin-top: 0.45rem;">
          <strong>Propuesta:</strong> Migrar esta ruta a <strong>${suggestedVehicle.name}</strong> o coordinar viaje compartido con docentes de tu facultad en el turno de las ${highestRoute.schedule}.
        </p>

        <div class="ai-alt-selector">
          <label for="facultyAiCustomSelect" style="font-size: 0.88rem; font-weight: 600; display: block; margin-bottom: 0.3rem;">
            Personalizar alternativa antes de aplicar:
          </label>
          <select id="facultyAiCustomSelect" class="form-control">
            <option value="bus_campus" ${suggestedVehicleId === "bus_campus" ? "selected" : ""}>Bus institucional docente (35 g CO₂/km)</option>
            <option value="hibrido" ${suggestedVehicleId === "hibrido" ? "selected" : ""}>Auto híbrido / Carpooling docente (105 g CO₂/km)</option>
            <option value="electrico" ${suggestedVehicleId === "electrico" ? "selected" : ""}>Auto eléctrico (45 g CO₂/km)</option>
            <option value="publico" ${suggestedVehicleId === "publico" ? "selected" : ""}>Transporte público (68 g CO₂/km)</option>
            <option value="bicicleta" ${suggestedVehicleId === "bicicleta" ? "selected" : ""}>Bicicleta (0 g CO₂/km)</option>
          </select>
        </div>

        <div class="action-group">
          <button type="button" id="acceptFacultyAiBtn" class="btn btn-accent btn-sm">Aceptar Sugerencia IA</button>
          <button type="button" id="modifyFacultyAiBtn" class="btn btn-secondary btn-sm">Aplicar Opción Elegida</button>
          <button type="button" id="rejectFacultyAiBtn" class="btn btn-danger-outline btn-sm">Rechazar Sugerencia</button>
        </div>
      </div>
    `;
  }

  aiBody.addEventListener("click", (e) => {
    if (!activeAiPlan) return;

    const route = facultyRoutes.find((r) => r.id === activeAiPlan.routeId);
    if (!route) return;

    if (e.target.id === "acceptFacultyAiBtn") {
      applyAiToFacultyRoute(route, activeAiPlan.suggestedVehicleId);
    }

    if (e.target.id === "modifyFacultyAiBtn") {
      const sel = document.getElementById("facultyAiCustomSelect");
      const chosenVehicle = sel ? sel.value : activeAiPlan.suggestedVehicleId;
      applyAiToFacultyRoute(route, chosenVehicle);
    }

    if (e.target.id === "rejectFacultyAiBtn") {
      activeAiPlan = null;
      aiBody.innerHTML = `
        <p class="text-muted">Sugerencia descartada. Mantienes tu configuración actual de traslado. Puedes volver a analizar cuando registres o edites una ruta.</p>
      `;
      showToast("Sugerencia de optimización rechazada.");
    }
  });

  function applyAiToFacultyRoute(route, newVehicleId) {
    const oldCo2 = getWeeklyCo2(route);
    route.vehicleId = newVehicleId;
    route.vehicleAlias = `${getEcoVehicle(newVehicleId).name} (Optimizado)`;
    const newCo2 = getWeeklyCo2(route);
    const savedDiff = Math.max(0, Number((oldCo2 - newCo2).toFixed(2)));

    route.weeklySavedKg = calcSavedAgainstGasolineKg(getWeeklyKm(route), newVehicleId);
    route.aiOptimized = true;
    activeAiPlan = null;

    renderFacultyHistory();
    runFacultyAiAnalysis();
    showToast(`Plan IA aplicado: ahorro de ${savedDiff.toFixed(2)} kg CO₂/semana en "${route.origin}".`);
  }

  function renderComparisonTable() {
    const query = compareSearchInput.value.trim().toLowerCase();
    const weeklyKm = Math.max(1, parseFloat(compareKmInput.value) || 60);

    const sortedVehicles = [...ECO_VEHICLES]
      .sort((a, b) => b.gramsPerKm - a.gramsPerKm)
      .filter(
        (v) =>
          v.name.toLowerCase().includes(query) ||
          v.category.toLowerCase().includes(query) ||
          v.impactLevel.toLowerCase().includes(query)
      );

    if (sortedVehicles.length === 0) {
      comparisonTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 1.5rem; color: #475569;">
            No se encontraron vehículos que coincidan con "${compareSearchInput.value}".
          </td>
        </tr>
      `;
      return;
    }

    comparisonTableBody.innerHTML = sortedVehicles
      .map((v) => {
        const weeklyCo2 = ((v.gramsPerKm * weeklyKm) / 1000).toFixed(2);
        const monthlyCo2 = (parseFloat(weeklyCo2) * 4).toFixed(2);
        return `
          <tr>
            <td><strong>${v.name}</strong></td>
            <td>${v.category}</td>
            <td>${v.gramsPerKm} g/km</td>
            <td><strong>${weeklyCo2} kg CO₂</strong></td>
            <td>${monthlyCo2} kg CO₂</td>
            <td><span class="status-badge ${v.impactClass}">${v.impactLevel}</span></td>
          </tr>
        `;
      })
      .join("");
  }

  compareSearchInput.addEventListener("input", renderComparisonTable);
  compareKmInput.addEventListener("input", renderComparisonTable);
  resetTableBtn.addEventListener("click", () => {
    compareSearchInput.value = "";
    compareKmInput.value = "60";
    renderComparisonTable();
  });

  function renderFacultyHistory() {
    const totalRoutes = facultyRoutes.length;
    const totalWeeklyKm = facultyRoutes.reduce((sum, r) => sum + getWeeklyKm(r), 0);
    const totalWeeklyCo2 = facultyRoutes.reduce((sum, r) => sum + getWeeklyCo2(r), 0);
    const totalWeeklySaved = facultyRoutes.reduce((sum, r) => sum + r.weeklySavedKg, 0);

    routesCountEl.textContent = String(totalRoutes);
    weeklyKmEl.textContent = `${totalWeeklyKm.toFixed(1)} km`;
    weeklyCo2El.textContent = `${totalWeeklyCo2.toFixed(2)} kg CO₂`;
    weeklySavedEl.textContent = `${totalWeeklySaved.toFixed(2)} kg CO₂`;

    if (facultyRoutes.length === 0) {
      historyGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>No hay rutas semanales registradas.</strong></p>
          <p>Utiliza el formulario superior para registrar tus traslados al campus.</p>
        </div>
      `;
      return;
    }

    historyGrid.innerHTML = facultyRoutes
      .map((route) => {
        const vehicle = getEcoVehicle(route.vehicleId);
        const wKm = getWeeklyKm(route);
        const wCo2 = getWeeklyCo2(route);

        return `
          <article class="card">
            <div>
              <div class="item-meta">
                <span class="tag-category">${route.daysPerWeek} día(s)/sem</span>
                <span class="status-badge ${vehicle.impactClass}">${wCo2.toFixed(2)} kg CO₂/sem</span>
              </div>
              <h3>${route.origin}</h3>
              <p class="history-card-details">
                <strong>Vehículo:</strong> ${route.vehicleAlias} (${vehicle.name})<br>
                <strong>Horario:</strong> ${route.schedule}<br>
                <strong>Recorrido:</strong> ${route.dailyDistance} km/día (${wKm} km semanales)
                ${route.aiOptimized ? '<br><span style="color:#166534;font-weight:600;">✓ Optimizado con IA</span>' : ""}
              </p>
            </div>
            <div class="action-group">
              <button type="button" class="btn btn-secondary btn-sm edit-faculty-route-btn" data-id="${route.id}">
                Actualizar Ruta
              </button>
              <button type="button" class="btn btn-danger-outline btn-sm delete-faculty-route-btn" data-id="${route.id}">
                Eliminar
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  historyGrid.addEventListener("click", (e) => {
    const editBtn = e.target.closest(".edit-faculty-route-btn");
    const deleteBtn = e.target.closest(".delete-faculty-route-btn");

    if (editBtn) {
      const route = facultyRoutes.find((r) => r.id === editBtn.dataset.id);
      if (!route) return;

      document.getElementById("editFacultyRouteId").value = route.id;
      document.getElementById("editFacultyOrigin").value = route.origin;
      document.getElementById("editFacultyDistance").value = route.dailyDistance;
      document.getElementById("editFacultyDays").value = String(route.daysPerWeek);
      document.getElementById("editFacultyVehicle").value = route.vehicleId;
      document.getElementById("editFacultySchedule").value = route.schedule;

      editForm.hidden = false;
      editForm.scrollIntoView({ behavior: "smooth" });
    }

    if (deleteBtn) {
      const idx = facultyRoutes.findIndex((r) => r.id === deleteBtn.dataset.id);
      if (idx !== -1) {
        const removed = facultyRoutes.splice(idx, 1)[0];
        renderFacultyHistory();
        runFacultyAiAnalysis();
        showToast(`Ruta "${removed.origin}" eliminada del historial semanal.`);
      }
    }
  });

  editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("editFacultyRouteId").value;
    const route = facultyRoutes.find((r) => r.id === id);
    if (!route) return;

    const origin = document.getElementById("editFacultyOrigin").value.trim();
    const dailyDistance = parseFloat(document.getElementById("editFacultyDistance").value);
    const daysPerWeek = parseInt(document.getElementById("editFacultyDays").value, 10);
    const vehicleId = document.getElementById("editFacultyVehicle").value;
    const schedule = document.getElementById("editFacultySchedule").value;

    if (!origin || isNaN(dailyDistance) || dailyDistance <= 0 || dailyDistance > 300) {
      showToast("Ingresa un origen y una distancia válidos para actualizar la ruta.");
      return;
    }

    route.origin = origin;
    route.dailyDistance = dailyDistance;
    route.daysPerWeek = daysPerWeek;
    route.vehicleId = vehicleId;
    route.vehicleAlias = getEcoVehicle(vehicleId).name;
    route.schedule = schedule;
    route.weeklySavedKg = calcSavedAgainstGasolineKg(dailyDistance * daysPerWeek, vehicleId);

    editForm.hidden = true;
    renderFacultyHistory();
    runFacultyAiAnalysis();
    showToast(`Trayecto "${origin}" actualizado correctamente.`);
  });

  cancelEditBtn.addEventListener("click", () => {
    editForm.hidden = true;
  });

  function renderFacultyCarpool() {
    if (incomingRequests.length === 0) {
      incomingList.innerHTML = `
        <div class="empty-state">
          <p><strong>No tienes solicitudes pendientes de colegas.</strong></p>
          <p>Cuando otro docente solicite unirse a tu ruta, aparecerá aquí.</p>
        </div>
      `;
    } else {
      incomingList.innerHTML = incomingRequests
        .map(
          (req) => `
          <div class="shared-item">
            <div class="shared-item-info">
              <strong>${req.colleague}</strong>
              <span>Ruta: ${req.origin}</span>
              <span>${req.days} · Ahorro estimado: <strong>${req.co2Reduction}</strong></span>
            </div>
            <div class="action-group">
              <button type="button" class="btn btn-accent btn-sm approve-carpool-btn" data-id="${req.id}">
                Aprobar
              </button>
              <button type="button" class="btn btn-danger-outline btn-sm reject-carpool-btn" data-id="${req.id}">
                Rechazar
              </button>
            </div>
          </div>
        `
        )
        .join("");
    }

    if (activeFacultyCarpools.length === 0) {
      myCarpoolsList.innerHTML = `
        <div class="empty-state">
          <p><strong>No tienes viajes compartidos activos actualmente.</strong></p>
          <p>Aprueba una solicitud de un colega para iniciar un traslado compartido.</p>
        </div>
      `;
    } else {
      myCarpoolsList.innerHTML = activeFacultyCarpools
        .map(
          (cp) => `
          <div class="shared-item">
            <div class="shared-item-info">
              <strong>${cp.partner}</strong>
              <span>${cp.route} · ${cp.schedule}</span>
              <span>${cp.vehicle}</span>
            </div>
            <button type="button" class="btn btn-danger-outline btn-sm cancel-faculty-cp-btn" data-id="${cp.id}">
              Cancelar Acuerdo
            </button>
          </div>
        `
        )
        .join("");
    }
  }

  incomingList.addEventListener("click", (e) => {
    const approveBtn = e.target.closest(".approve-carpool-btn");
    const rejectBtn = e.target.closest(".reject-carpool-btn");

    if (approveBtn) {
      const idx = incomingRequests.findIndex((r) => r.id === approveBtn.dataset.id);
      if (idx !== -1) {
        const approved = incomingRequests.splice(idx, 1)[0];
        const parsedSavings = parseFloat(approved.co2Reduction) || 3.5;

        activeFacultyCarpools.unshift({
          id: `FC-${Date.now()}`,
          partner: approved.colleague,
          route: approved.origin,
          schedule: approved.days,
          vehicle: `Viaje compartido aprobado (${approved.co2Reduction})`
        });

        if (facultyRoutes.length > 0) {
          facultyRoutes[0].weeklySavedKg = Number((facultyRoutes[0].weeklySavedKg + parsedSavings).toFixed(2));
          renderFacultyHistory();
        }

        renderFacultyCarpool();
        showToast(`Solicitud aprobada: compartirás ruta con ${approved.colleague}.`);
      }
    }

    if (rejectBtn) {
      const idx = incomingRequests.findIndex((r) => r.id === rejectBtn.dataset.id);
      if (idx !== -1) {
        const rejected = incomingRequests.splice(idx, 1)[0];
        renderFacultyCarpool();
        showToast(`Solicitud de ${rejected.colleague} rechazada.`);
      }
    }
  });

  myCarpoolsList.addEventListener("click", (e) => {
    const cancelBtn = e.target.closest(".cancel-faculty-cp-btn");
    if (!cancelBtn) return;

    const idx = activeFacultyCarpools.findIndex((c) => c.id === cancelBtn.dataset.id);
    if (idx !== -1) {
      const canceled = activeFacultyCarpools.splice(idx, 1)[0];
      renderFacultyCarpool();
      showToast(`Viaje compartido con ${canceled.partner} cancelado.`);
    }
  });

  renderComparisonTable();
  renderFacultyHistory();
  runFacultyAiAnalysis();
  renderFacultyCarpool();
}

/* ==========================================================================
   5. INTERFAZ PERSONAS ADULTAS O CON MOVILIDAD REDUCIDA (MOVILIDAD.HTML)
   ========================================================================== */
function initAccessibleEcoPortal() {
  const accessibleFleet = [
    {
      id: "ACC-01",
      name: "Bus Universitario con Rampa Hidráulica",
      category: "Transporte Institucional Accesible",
      co2Level: "Contamina menos (35 g CO₂/km)",
      co2SavedVsCar: "Ahorra 1.57 kg de CO₂ cada 10 km frente a un auto a gasolina",
      accessibility: "Rampa de piso bajo, espacio para silla de ruedas y asientos preferenciales",
      routeInfo: "Puerta Principal ↔ Biblioteca Central y Aulario",
      status: "Disponible"
    },
    {
      id: "ACC-02",
      name: "Vehículo Eléctrico Institucional (Carrito Interno)",
      category: "Cero Emisiones Locales",
      co2Level: "Contamina menos (15 g CO₂/km)",
      co2SavedVsCar: "Ahorra 1.77 kg de CO₂ cada 10 km sin ruido ni humo",
      accessibility: "Acceso lateral sin escalones y conductor capacitado en asistencia",
      routeInfo: "Traslado interno entre facultades y comedores",
      status: "Disponible"
    },
    {
      id: "ACC-03",
      name: "Traslado Puerta a Puerta Híbrido Accesible",
      category: "Servicio Domicilio - Campus",
      co2Level: "Emisión baja compartida (52 g CO₂/km)",
      co2SavedVsCar: "Ahorra 1.40 kg de CO₂ cada 10 km al agrupar pasajeros cercanos",
      accessibility: "Recogida en domicilio, maletero amplio para andador o silla plegable",
      routeInfo: "Distritos cercanos → Ingreso directo a Facultad",
      status: "Disponible"
    },
    {
      id: "ACC-04",
      name: "Auto Compartido Accesible con Acompañante",
      category: "Carpooling Preferencial",
      co2Level: "Emisión baja (60 g CO₂/km)",
      co2SavedVsCar: "Ahorra 1.32 kg de CO₂ cada 10 km frente a viajar solo",
      accessibility: "Asiento delantero amplio, parada en zona peatonal techada",
      routeInfo: "Estación Central ↔ Pabellón de Administración",
      status: "Disponible"
    },
    {
      id: "ACC-05",
      name: "Minibús Adaptado Ruta Sur",
      category: "Transporte Institucional Accesible",
      co2Level: "Contamina menos (40 g CO₂/km)",
      co2SavedVsCar: "Ahorra 1.52 kg de CO₂ cada 10 km",
      accessibility: "Plataforma elevadora y cinturones de seguridad adaptados",
      routeInfo: "Av. Universitaria Sur ↔ Centro Médico Universitario",
      status: "En ruta (Próximo turno 11:30 AM)"
    }
  ];

  const voiceScenarios = [
    {
      spokenText: "Quiero ir a la Biblioteca Central sin subir escaleras y contaminando poco",
      filterKeyword: "Rampa",
      recommendedId: "ACC-01",
      aiExplanation:
        "Para llegar a la Biblioteca Central sin escaleras, le recomiendo el Bus Universitario con Rampa Hidráulica. Es cómodo, tiene espacio reservado y ahorra 1.57 kg de CO₂ cada 10 km frente a un auto convencional."
    },
    {
      spokenText: "Necesito moverme entre facultades dentro del campus porque me canso al caminar",
      filterKeyword: "Eléctrico",
      recommendedId: "ACC-02",
      aiExplanation:
        "Para desplazarse entre facultades sin esfuerzo, el Vehículo Eléctrico Institucional es ideal: no tiene escalones, lo deja en la puerta de cada pabellón y ahorra 1.77 kg de CO₂ cada 10 km."
    },
    {
      spokenText: "Busco un transporte que me recoja en casa con mi silla plegable",
      filterKeyword: "Puerta a Puerta",
      recommendedId: "ACC-03",
      aiExplanation:
        "El Traslado Puerta a Puerta Híbrido Accesible pasa por su domicilio, cuenta con espacio para silla plegable o andador y ahorra 1.40 kg de CO₂ frente a un taxi a gasolina."
    }
  ];
  let voiceScenarioIndex = 0;
  let currentVoiceRecommendation = null;

  const requestedTrips = [];

  let fontScale = 112;
  const minScale = 100;
  const maxScale = 148;

  const decreaseFontBtn = document.getElementById("decreaseFontBtn");
  const increaseFontBtn = document.getElementById("increaseFontBtn");
  const fontSizeIndicator = document.getElementById("fontSizeIndicator");
  const toggleContrastBtn = document.getElementById("toggleContrastBtn");

  const searchInput = document.getElementById("accessibleSearchInput");
  const voiceQueryBtn = document.getElementById("voiceQueryBtn");
  const clearBtn = document.getElementById("accessibleClearBtn");
  const voiceFeedbackBox = document.getElementById("voiceFeedbackBox");
  const accessibleAiPanel = document.getElementById("accessibleAiPanel");

  const resultsCount = document.getElementById("accessibleResultsCount");
  const catalogGrid = document.getElementById("accessibleCatalogGrid");
  const requestsList = document.getElementById("accessibleRequestsList");

  function updateFontScale() {
    document.documentElement.style.fontSize = `${fontScale}%`;
    fontSizeIndicator.textContent = `${fontScale}%`;
    decreaseFontBtn.disabled = fontScale <= minScale;
    increaseFontBtn.disabled = fontScale >= maxScale;
  }

  decreaseFontBtn.addEventListener("click", () => {
    if (fontScale > minScale) {
      fontScale -= 12;
      updateFontScale();
      showToast(`Tamaño de letra ajustado al ${fontScale}%.`);
    }
  });

  increaseFontBtn.addEventListener("click", () => {
    if (fontScale < maxScale) {
      fontScale += 12;
      updateFontScale();
      showToast(`Tamaño de letra aumentado al ${fontScale}%.`);
    }
  });

  toggleContrastBtn.addEventListener("click", () => {
    const isHighContrast = document.body.classList.toggle("high-contrast");
    toggleContrastBtn.setAttribute("aria-pressed", String(isHighContrast));
    toggleContrastBtn.textContent = isHighContrast
      ? "Desactivar Alto Contraste"
      : "Activar Alto Contraste";
    showToast(
      isHighContrast
        ? "Modo Alto Contraste activado para una lectura más nítida."
        : "Colores normales restaurados."
    );
  });

  function renderAccessibleCatalog() {
    const query = searchInput.value.trim().toLowerCase();

    const filtered = accessibleFleet.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.accessibility.toLowerCase().includes(query) ||
        item.routeInfo.toLowerCase().includes(query)
    );

    resultsCount.textContent =
      filtered.length === 1
        ? "Se encontró 1 opción de traslado accesible:"
        : `Se encontraron ${filtered.length} opciones de traslado accesible:`;

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>No encontramos opciones con "${searchInput.value}".</strong></p>
          <p>Presione el botón azul "Mostrar Todos" para ver todos los transportes accesibles.</p>
        </div>
      `;
      return;
    }

    catalogGrid.innerHTML = filtered
      .map((item) => {
        const isAvailable = item.status === "Disponible";
        const alreadyRequested = requestedTrips.some((r) => r.id === item.id);

        const badgeClass = isAvailable
          ? alreadyRequested
            ? "status-medium"
            : "status-low"
          : "status-high";

        const badgeText = alreadyRequested
          ? "Solicitado"
          : isAvailable
          ? "Disponible"
          : item.status;

        return `
          <article class="card">
            <div>
              <div class="item-meta">
                <span class="tag-category">${item.category}</span>
                <span class="status-badge ${badgeClass}">${badgeText}</span>
              </div>
              <h3>${item.name}</h3>
              <ul class="accessible-feature-list">
                <li><strong>🌱 Impacto ambiental:</strong> ${item.co2Level}</li>
                <li><strong>♿ Accesibilidad:</strong> ${item.accessibility}</li>
                <li><strong>📍 Recorrido:</strong> ${item.routeInfo}</li>
                <li><strong>✨ Ahorro:</strong> ${item.co2SavedVsCar}</li>
              </ul>
            </div>
            <button 
              type="button" 
              class="btn ${isAvailable && !alreadyRequested ? "btn-accent" : "btn-secondary"} btn-large btn-block request-accessible-btn" 
              data-id="${item.id}"
              ${!isAvailable || alreadyRequested ? "disabled" : ""}
            >
              ${
                alreadyRequested
                  ? "Traslado Ya Solicitado"
                  : isAvailable
                  ? "Solicitar Traslado Accesible"
                  : "No Disponible Ahora"
              }
            </button>
          </article>
        `;
      })
      .join("");
  }

  function renderAccessibleRequests() {
    if (requestedTrips.length === 0) {
      requestsList.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>Aún no ha solicitado ningún traslado accesible.</strong></p>
          <p>Cuando elija un vehículo arriba y presione "Solicitar Traslado Accesible", aparecerá aquí.</p>
        </div>
      `;
      return;
    }

    requestsList.innerHTML = requestedTrips
      .map(
        (req) => `
        <article class="card loan-card">
          <div>
            <div class="item-meta">
              <span class="tag-category">${req.category}</span>
              <span class="status-badge status-low">Confirmado</span>
            </div>
            <h3>${req.name}</h3>
            <p class="history-card-details">
              <strong>Ruta:</strong> ${req.routeInfo}<br>
              <strong>Accesibilidad:</strong> ${req.accessibility}
            </p>
            <div class="loan-due">
              ${req.co2SavedVsCar}. Un asistente del campus confirmará su abordaje.
            </div>
          </div>
          <button 
            type="button" 
            class="btn btn-danger-outline btn-large btn-block cancel-accessible-btn" 
            data-id="${req.id}"
          >
            Cancelar Solicitud
          </button>
        </article>
      `
      )
      .join("");
  }

  voiceQueryBtn.addEventListener("click", () => {
    voiceFeedbackBox.hidden = false;
    voiceFeedbackBox.textContent = "🎙️ Escuchando su consulta... Por favor espere un momento.";
    voiceQueryBtn.disabled = true;

    setTimeout(() => {
      const scenario = voiceScenarios[voiceScenarioIndex % voiceScenarios.length];
      voiceScenarioIndex += 1;

      searchInput.value = scenario.filterKeyword;
      voiceFeedbackBox.textContent = `✅ Consulta escuchada: "${scenario.spokenText}"`;
      voiceQueryBtn.disabled = false;

      currentVoiceRecommendation = scenario;
      renderVoiceAiPanel(scenario);
      renderAccessibleCatalog();
    }, 1000);
  });

  function renderVoiceAiPanel(scenario) {
    const recItem = accessibleFleet.find((f) => f.id === scenario.recommendedId);
    if (!recItem) return;

    accessibleAiPanel.hidden = false;
    accessibleAiPanel.innerHTML = `
      <span class="ai-badge">✨ Recomendación del Asistente IA</span>
      <h3 style="margin-bottom: 0.5rem;">Opción recomendada: ${recItem.name}</h3>
      <p style="margin-bottom: 0.65rem;">${scenario.aiExplanation}</p>
      <span class="ai-savings-pill">${recItem.co2SavedVsCar}</span>

      <div class="ai-alt-selector">
        <label for="accessibleAiModifySelect" style="font-weight: 700; display: block; margin-bottom: 0.4rem;">
          Si desea cambiar la opción recomendada, elija otro transporte aquí:
        </label>
        <select id="accessibleAiModifySelect" class="form-control form-control-large">
          <option value="ACC-01" ${recItem.id === "ACC-01" ? "selected" : ""}>Bus Universitario con Rampa Hidráulica</option>
          <option value="ACC-02" ${recItem.id === "ACC-02" ? "selected" : ""}>Vehículo Eléctrico Institucional (Carrito Interno)</option>
          <option value="ACC-03" ${recItem.id === "ACC-03" ? "selected" : ""}>Traslado Puerta a Puerta Híbrido Accesible</option>
          <option value="ACC-04" ${recItem.id === "ACC-04" ? "selected" : ""}>Auto Compartido Accesible con Acompañante</option>
        </select>
      </div>

      <div class="action-group" style="margin-top: 0.85rem;">
        <button type="button" id="acceptVoiceAiBtn" class="btn btn-accent btn-large">
          Aceptar y Solicitar Traslado
        </button>
        <button type="button" id="modifyVoiceAiBtn" class="btn btn-secondary btn-large">
          Solicitar Opción Elegida
        </button>
        <button type="button" id="rejectVoiceAiBtn" class="btn btn-danger-outline btn-large">
          Rechazar Sugerencia
        </button>
      </div>
    `;
  }

  accessibleAiPanel.addEventListener("click", (e) => {
    if (!currentVoiceRecommendation) return;

    if (e.target.id === "acceptVoiceAiBtn") {
      requestAccessibleTransport(currentVoiceRecommendation.recommendedId);
      accessibleAiPanel.hidden = true;
      currentVoiceRecommendation = null;
    }

    if (e.target.id === "modifyVoiceAiBtn") {
      const sel = document.getElementById("accessibleAiModifySelect");
      const chosenId = sel ? sel.value : currentVoiceRecommendation.recommendedId;
      requestAccessibleTransport(chosenId);
      accessibleAiPanel.hidden = true;
      currentVoiceRecommendation = null;
    }

    if (e.target.id === "rejectVoiceAiBtn") {
      accessibleAiPanel.hidden = true;
      currentVoiceRecommendation = null;
      searchInput.value = "";
      renderAccessibleCatalog();
      showToast("Sugerencia rechazada. Puede elegir libremente cualquier transporte de la lista.");
    }
  });

  function requestAccessibleTransport(transportId) {
    const item = accessibleFleet.find((f) => f.id === transportId);
    if (!item || item.status !== "Disponible") return;

    const exists = requestedTrips.some((r) => r.id === item.id);
    if (exists) {
      showToast(`Ya tiene una solicitud activa para "${item.name}".`);
      return;
    }

    requestedTrips.unshift({ ...item });
    renderAccessibleCatalog();
    renderAccessibleRequests();
    showToast(`¡Listo! Se registró su solicitud para "${item.name}". Puede verla abajo en Sus Traslados Solicitados.`);
  }

  searchInput.addEventListener("input", () => {
    voiceFeedbackBox.hidden = true;
    renderAccessibleCatalog();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    voiceFeedbackBox.hidden = true;
    accessibleAiPanel.hidden = true;
    currentVoiceRecommendation = null;
    renderAccessibleCatalog();
    showToast("Mostrando todas las opciones de traslado accesible.");
  });

  catalogGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".request-accessible-btn");
    if (!btn) return;
    requestAccessibleTransport(btn.dataset.id);
  });

  requestsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".cancel-accessible-btn");
    if (!btn) return;

    const index = requestedTrips.findIndex((r) => r.id === btn.dataset.id);
    if (index !== -1) {
      const canceled = requestedTrips.splice(index, 1)[0];
      renderAccessibleCatalog();
      renderAccessibleRequests();
      showToast(`Se canceló su solicitud de "${canceled.name}".`);
    }
  });

  updateFontScale();
  renderAccessibleCatalog();
  renderAccessibleRequests();
}

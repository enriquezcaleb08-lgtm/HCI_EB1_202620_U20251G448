/**
 * EcoHuella - Lógica de Interfaz
 * Arquitectura modular preparada para integrar Estudiantes, Docentes y Movilidad Accesible.
 */
document.addEventListener("DOMContentLoaded", () => {
  initSharedNavigation();

  // 1. Interfaz de Estudiantes Universitarios
  if (document.getElementById("studentEcoPortal")) {
    initStudentEcoPortal();
  }
});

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
  }, 4500);
}

/* ==========================================================================
   3. INTERFAZ ESTUDIANTES UNIVERSITARIOS (ECOHUELLA)
   ========================================================================== */
function initStudentEcoPortal() {
  // Catálogo base de vehículos y factores de emisión (gramos de CO2 por km)
  const vehiclesData = [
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
      name: "Bus universitario",
      category: "Transporte público",
      gramsPerKm: 35,
      impactLevel: "Contamina menos",
      impactClass: "status-low",
      barClass: "fill-low",
      costTag: "Gratuito con carné universitario"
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
      costTag: "Tarifa estudiantil reducida"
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

  // Rutas del Bus Universitario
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

  // Viajes compartidos (Carpooling Universitario)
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

  // Historial inicial de viajes del estudiante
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

  // Reservas activas de bus y carpooling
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

  // Estado de filtros y última recomendación IA
  let currentCategoryFilter = "Todos";
  let currentSearchFilter = "";
  let pendingAiSuggestion = null;

  // Referencias al DOM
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

  /* ------------------------------------------------------------------------
     Utilidades de cálculo
     ------------------------------------------------------------------------ */
  function getVehicleById(id) {
    return vehiclesData.find((v) => v.id === id) || vehiclesData[0];
  }

  function calculateCo2Kg(distanceKm, vehicleId) {
    const vehicle = getVehicleById(vehicleId);
    return Number(((distanceKm * vehicle.gramsPerKm) / 1000).toFixed(2));
  }

  /* ------------------------------------------------------------------------
     1. Autocompletado de punto de partida y vista previa de cálculo
     ------------------------------------------------------------------------ */
  function updateLivePreview() {
    const distance = parseFloat(tripDistanceInput.value);
    const vehicleId = tripVehicleSelect.value;

    if (!distance || distance <= 0 || !vehicleId) {
      liveCalculationBox.innerHTML =
        "<span>Completa la distancia y el vehículo para ver la emisión estimada antes de registrar.</span>";
      return;
    }

    const vehicle = getVehicleById(vehicleId);
    const co2Kg = calculateCo2Kg(distance, vehicleId);

    liveCalculationBox.innerHTML = `
      <strong>Estimación inmediata:</strong> ${distance.toFixed(1)} km en <strong>${vehicle.name}</strong> 
      generan <strong>${co2Kg.toFixed(2)} kg de CO₂</strong> (${vehicle.impactLevel}).
    `;
  }

  originPreset.addEventListener("change", () => {
    if (!originPreset.value) return;
    const [place, dist] = originPreset.value.split("|");
    tripOriginInput.value = place;
    tripDistanceInput.value = dist;
    updateLivePreview();
  });

  tripDistanceInput.addEventListener("input", updateLivePreview);
  tripVehicleSelect.addEventListener("change", updateLivePreview);

  /* ------------------------------------------------------------------------
     2. Registro de viaje y activación del Motor de Recomendaciones IA
     ------------------------------------------------------------------------ */
  tripCalculatorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const origin = tripOriginInput.value.trim();
    const distance = parseFloat(tripDistanceInput.value);
    const vehicleId = tripVehicleSelect.value;

    if (!origin || isNaN(distance) || distance <= 0 || !vehicleId) return;

    const vehicle = getVehicleById(vehicleId);
    const co2Kg = calculateCo2Kg(distance, vehicleId);
    const baselineGasoline = calculateCo2Kg(distance, "gasolina");
    const initialSaved = vehicle.gramsPerKm < 192 ? Number((baselineGasoline - co2Kg).toFixed(2)) : 0;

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
    const currentVehicle = getVehicleById(trip.vehicleId);

    // Si ya eligió un transporte cero emisiones o bus universitario, felicitar y dar opción de ver alternativas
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

    // Selección inteligente según distancia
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

    const recommendedVehicle = getVehicleById(recommendedVehicleId);
    const newCo2 = calculateCo2Kg(trip.distance, recommendedVehicleId);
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

    // Aceptar sugerencia principal de la IA
    if (e.target.id === "acceptAiBtn") {
      applyVehicleChangeToTrip(trip, pendingAiSuggestion.recommendedVehicleId);
      pendingAiSuggestion = null;
      aiRecommendationBody.innerHTML = `
        <div class="ai-recommendation-box">
          <p><strong>✅ Recomendación aplicada a tu historial.</strong></p>
          <p>Tu trayecto desde <strong>${trip.origin}</strong> ahora está registrado con <strong>${getVehicleById(trip.vehicleId).name}</strong> y sumaste <strong>${trip.savedKg.toFixed(2)} kg de CO₂ ahorrados</strong>.</p>
        </div>
      `;
    }

    // Modificar eligiendo otra alternativa del selector
    if (e.target.id === "modifyAiBtn") {
      const customSelect = document.getElementById("aiCustomAltSelect");
      const chosenId = customSelect ? customSelect.value : pendingAiSuggestion.recommendedVehicleId;
      applyVehicleChangeToTrip(trip, chosenId);
      pendingAiSuggestion = null;
      aiRecommendationBody.innerHTML = `
        <div class="ai-recommendation-box">
          <p><strong>✅ Alternativa personalizada aplicada.</strong></p>
          <p>Actualizaste tu viaje a <strong>${getVehicleById(chosenId).name}</strong> manteniendo el control de tu traslado.</p>
        </div>
      `;
    }

    // Rechazar sugerencia manteniendo decisión original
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
    const newCo2 = calculateCo2Kg(trip.distance, newVehicleId);
    const diff = Math.max(0, Number((oldCo2 - newCo2).toFixed(2)));

    trip.vehicleId = newVehicleId;
    trip.co2Kg = newCo2;
    trip.savedKg = Number((trip.savedKg + diff).toFixed(2));
    trip.aiAdapted = true;

    renderHistoryAndSummary();
    showToast(`Viaje actualizado a ${getVehicleById(newVehicleId).name}. Ahorro registrado: ${diff.toFixed(2)} kg CO₂.`);
  }

  /* ------------------------------------------------------------------------
     3. Comparador de Vehículos con Buscador y Filtros
     ------------------------------------------------------------------------ */
  function renderVehicleComparator() {
    const query = currentSearchFilter.trim().toLowerCase();
    const refDistance = Math.max(0.5, parseFloat(compareDistanceInput.value) || 10);

    const filtered = vehiclesData.filter((v) => {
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
    showToast(`Vehículo "${getVehicleById(btn.dataset.id).name}" cargado en la calculadora.`);
  });

  /* ------------------------------------------------------------------------
     4. Bus Universitario y Carpooling Estudiantil
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     5. Historial de Viajes, Edición, Cancelación y Reservas Activas
     ------------------------------------------------------------------------ */
  function renderHistoryAndSummary() {
    // Calcular totales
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
        const vehicle = getVehicleById(trip.vehicleId);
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

  // Eventos de Edición y Eliminación de Viajes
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
    if (!trip || !origin || isNaN(distance) || distance <= 0) return;

    const newCo2 = calculateCo2Kg(distance, vehicleId);
    const baselineGas = calculateCo2Kg(distance, "gasolina");
    const vehicle = getVehicleById(vehicleId);

    trip.origin = origin;
    trip.distance = distance;
    trip.vehicleId = vehicleId;
    trip.co2Kg = newCo2;
    trip.savedKg = vehicle.gramsPerKm < 192 ? Number((baselineGas - newCo2).toFixed(2)) : 0;

    editTripForm.hidden = true;
    renderHistoryAndSummary();
    showToast(`Viaje modificado correctamente (${newCo2.toFixed(2)} kg CO₂).`);
  });

  cancelEditTripBtn.addEventListener("click", () => {
    editTripForm.hidden = true;
  });

  // Cancelación de reservas de bus o carpooling (devuelve el cupo disponible)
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

  // Inicialización de vistas
  renderVehicleComparator();
  renderSharedMobility();
  renderHistoryAndSummary();
  renderActiveBookings();
}

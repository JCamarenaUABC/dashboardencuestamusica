(function () {
  const cfg = window.SUPABASE_CONFIG;
  const statusEl = document.getElementById("statusText");
  const statusDot = document.querySelector(".status .pulse");
  let allRows = [];

  const PALETTE = ["#3ecf8e", "#4f9dfb", "#f5a623", "#ff6b6b", "#9b8afb", "#2dd4bf", "#e879f9", "#facc15"];

  async function fetchRows() {
    if (!cfg || !cfg.url || cfg.url.includes("TU-PROYECTO")) {
      throw new Error("Configura tu URL y anonKey de Supabase en config.js");
    }
    const endpoint = `${cfg.url}/rest/v1/${cfg.table}?select=*&order=id.asc`;
    const res = await fetch(endpoint, {
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${cfg.anonKey}`,
      },
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Supabase API error ${res.status}: ${body}`);
    }
    return res.json();
  }

  function avg(nums) {
    if (!nums.length) return 0;
    return nums.reduce((a, b) => a + b, 0) / nums.length;
  }

  function renderStats(rows) {
    const ages = rows.map((r) => Number(r.edad)).filter((n) => !Number.isNaN(n));
    const m = rows.filter((r) => r.sexo === "M");
    const f = rows.filter((r) => r.sexo === "F");

    document.getElementById("statTotal").textContent = rows.length;
    document.getElementById("statAvgAge").innerHTML =
      avg(ages).toFixed(1) + '<span class="unit">años</span>';
    document.getElementById("ageRange").textContent =
      ages.length ? `rango ${Math.min(...ages)}–${Math.max(...ages)}` : "—";

    document.getElementById("statAvgAgeM").innerHTML =
      avg(m.map((r) => Number(r.edad))).toFixed(1) + '<span class="unit">años</span>';
    document.getElementById("countM").textContent = m.length;

    document.getElementById("statAvgAgeF").innerHTML =
      avg(f.map((r) => Number(r.edad))).toFixed(1) + '<span class="unit">años</span>';
    document.getElementById("countF").textContent = f.length;
  }

  function renderSexoChart(rows) {
    const m = rows.filter((r) => r.sexo === "M").length;
    const f = rows.filter((r) => r.sexo === "F").length;
    const ctx = document.getElementById("chartSexo");

    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Masculino", "Femenino"],
        datasets: [
          {
            data: [m, f],
            backgroundColor: ["#4f9dfb", "#ff8fc7"],
            borderColor: "#1a1a1a",
            borderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "68%",
        plugins: { legend: { display: false } },
      },
    });

    const legend = document.getElementById("legendSexo");
    const total = m + f;
    legend.innerHTML = `
      <div class="legend-item"><span class="legend-swatch" style="background:#4f9dfb"></span>M &nbsp;${m} (${((m/total)*100).toFixed(0)}%)</div>
      <div class="legend-item"><span class="legend-swatch" style="background:#ff8fc7"></span>F &nbsp;${f} (${((f/total)*100).toFixed(0)}%)</div>
    `;
  }

  function renderGeneroChart(rows) {
    const counts = {};
    rows.forEach((r) => {
      String(r.generodemusica || "")
        .split(",")
        .map((g) => g.trim().toUpperCase())
        .filter(Boolean)
        .forEach((g) => {
          counts[g] = (counts[g] || 0) + 1;
        });
    });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const labels = entries.map((e) => e[0]);
    const values = entries.map((e) => e[1]);
    const colors = labels.map((_, i) => PALETTE[i % PALETTE.length]);

    const ctx = document.getElementById("chartGenero");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: colors,
            borderRadius: 4,
            barThickness: 18,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            ticks: { color: "#8f8f8f", font: { family: "JetBrains Mono", size: 11 }, stepSize: 1 },
            grid: { color: "#232323" },
          },
          y: {
            ticks: { color: "#ededed", font: { family: "JetBrains Mono", size: 11 } },
            grid: { display: false },
          },
        },
      },
    });
  }

  function renderTable(rows) {
    const tbody = document.getElementById("tableBody");
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="state-msg">sin resultados</td></tr>`;
      return;
    }
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td class="mono">${r.matricula}</td>
        <td>${r.nombre}</td>
        <td><span class="badge ${r.sexo}">${r.sexo}</span></td>
        <td class="mono">${r.edad}</td>
        <td class="mono">${r.grupo}</td>
        <td>${r.generodemusica}</td>
        <td>${r.cantante ?? ""}</td>
      </tr>`
      )
      .join("");
  }

  function setupSearch(rows) {
    const input = document.getElementById("searchInput");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      const filtered = !q
        ? rows
        : rows.filter((r) =>
            [r.nombre, r.cantante, r.generodemusica, r.sexo, r.matricula]
              .join(" ")
              .toLowerCase()
              .includes(q)
          );
      renderTable(filtered);
    });
  }

  async function init() {
    try {
      const rows = await fetchRows();
      allRows = rows;
      statusEl.textContent = `conectado · ${rows.length} registros`;
      renderStats(rows);
      renderSexoChart(rows);
      renderGeneroChart(rows);
      renderTable(rows);
      setupSearch(rows);
    } catch (err) {
      console.error(err);
      statusEl.textContent = "error de conexión";
      statusDot.style.background = "#ff8080";
      statusDot.style.boxShadow = "none";
      document.getElementById("tableBody").innerHTML = `<tr><td colspan="7" class="state-msg error">${err.message}</td></tr>`;
    }
  }

  init();
})();

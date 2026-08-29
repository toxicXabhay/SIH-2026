const API_BASE_URL = 'http://localhost:8000';

const fallbackData = {
  company: 'CMPDI / CIL subsidiaries',
  period: 'FY 2026-27 | Quarter 1',
  region: 'Eastern Coalfields and associated mining units',
  kpis: [
    { label: 'Mine Output', value: '14.8 MT', delta: '+7.2%', tone: 'positive' },
    { label: 'Coal Quality Index', value: '91.4', delta: '+2.8 pts', tone: 'positive' },
    { label: 'Safety Compliance', value: '96.1%', delta: '+1.6%', tone: 'positive' },
    { label: 'Environmental Risk', value: 'Low', delta: '-5.4%', tone: 'neutral' }
  ],
  productionTrend: [
    { month: 'Apr', output: 11.8, target: 11.2 },
    { month: 'May', output: 12.4, target: 11.8 },
    { month: 'Jun', output: 13.1, target: 12.4 },
    { month: 'Jul', output: 13.8, target: 12.9 },
    { month: 'Aug', output: 14.3, target: 13.4 },
    { month: 'Sep', output: 14.8, target: 13.9 }
  ],
  qualityMix: [
    { name: 'G-10', value: 30 },
    { name: 'G-9', value: 24 },
    { name: 'G-8', value: 18 },
    { name: 'G-7', value: 16 },
    { name: 'Others', value: 12 }
  ],
  regionPerformance: [
    { region: 'Rajmahal', score: 94 },
    { region: 'Jharia', score: 89 },
    { region: 'Raniganj', score: 92 },
    { region: 'Korba', score: 88 },
    { region: 'Wardha', score: 90 }
  ],
  environmentMetrics: [
    { metric: 'Water reuse', value: 76 },
    { metric: 'Dust control', value: 82 },
    { metric: 'Land reclamation', value: 69 },
    { metric: 'Emission control', value: 88 }
  ],
  aiInsights: [
    'Output is outperforming the planned quarterly target by 7.2%, driven by better scheduling and equipment availability across key subsidiaries.',
    'Coal quality is stable with improved G-10 and G-9 yield, improving downstream blending efficiency and energy output.',
    'Environmental compliance is within acceptable thresholds; continuous focus on dust suppression and reclamation will reduce residual risk.'
  ],
  detailedReports: [
    { mine: 'Kusunda OC', status: 'Operational', risk: 'Low', efficiency: 95 },
    { mine: 'Bharat Coking Coal', status: 'Stable', risk: 'Low', efficiency: 91 },
    { mine: 'Mahanadi Coalfields', status: 'Watchlist', risk: 'Medium', efficiency: 83 },
    { mine: 'Northern Coalfields', status: 'Operational', risk: 'Low', efficiency: 93 }
  ]
};

const state = {
  data: fallbackData
};

const colors = ['#22c55e', '#38bdf8', '#a78bfa', '#fbbf24', '#f87171'];

const companyName = document.getElementById('companyName');
const periodBadge = document.getElementById('periodBadge');
const regionName = document.getElementById('regionName');
const kpiGrid = document.getElementById('kpiGrid');
const qualityList = document.getElementById('qualityList');
const qualityDonut = document.getElementById('qualityDonut');
const regionChart = document.getElementById('regionChart');
const envChart = document.getElementById('envChart');
const insightList = document.getElementById('insightList');
const mineTable = document.getElementById('mineTable');
const reportSummary = document.getElementById('reportSummary');
const apiStatus = document.getElementById('apiStatus');

function renderKpis(items) {
  kpiGrid.innerHTML = items.map((item) => `
    <article class="card kpi-card">
      <div class="label">${item.label}</div>
      <div class="kpi-value-row">
        <div class="kpi-value">${item.value}</div>
        <span class="kpi-delta ${item.tone}">${item.delta}</span>
      </div>
    </article>
  `).join('');
}

function renderProductionChart(items) {
  const container = document.getElementById('productionChart');
  const maxValue = Math.max(...items.flatMap((item) => [item.output, item.target])) * 1.2;

  const actualPoints = items.map((item, index) => {
    const x = (index / (items.length - 1)) * 100;
    const y = 100 - (item.output / maxValue) * 100;
    return `${x},${y}`;
  }).join(' ');

  const targetPoints = items.map((item, index) => {
    const x = (index / (items.length - 1)) * 100;
    const y = 100 - (item.target / maxValue) * 100;
    return `${x},${y}`;
  }).join(' ');

  const gridLines = Array.from({ length: 5 }, (_, i) => {
    const y = 20 + i * 18;
    return `<line x1="0" x2="100%" y1="${y}%" y2="${y}%" stroke="rgba(148,163,184,0.18)" stroke-width="1" />`;
  }).join('');

  container.innerHTML = `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
      ${gridLines}
      <polyline points="${targetPoints}" fill="none" stroke="#60a5fa" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${actualPoints}" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      ${items.map((item, index) => {
        const x = (index / (items.length - 1)) * 100;
        const actualY = 100 - (item.output / maxValue) * 100;
        const targetY = 100 - (item.target / maxValue) * 100;
        return `
          <circle cx="${x}" cy="${actualY}" r="1.6" fill="#34d399" />
          <circle cx="${x}" cy="${targetY}" r="1.2" fill="#60a5fa" />
          <text x="${x}" y="98" text-anchor="middle" fill="#94a3b8" font-size="3.2">${item.month}</text>
        `;
      }).join('')}
    </svg>
  `;
}

function renderQualityMix(items) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let start = 0;
  const gradientStops = items.map((item, index) => {
    const end = start + (item.value / total) * 100;
    const color = colors[index % colors.length];
    const segment = `${color} ${start}% ${end}%`;
    start = end;
    return segment;
  }).join(', ');

  qualityDonut.style.background = `conic-gradient(${gradientStops})`;

  qualityList.innerHTML = items.map((item, index) => `
    <li class="legend-item">
      <span class="legend-left">
        <span class="swatch" style="background:${colors[index % colors.length]};"></span>
        ${item.name}
      </span>
      <strong>${item.value}%</strong>
    </li>
  `).join('');
}

function renderRegionChart(items) {
  const max = 100;
  regionChart.innerHTML = items.map((item) => {
    const height = (item.score / max) * 100;
    return `
      <div class="bar-group">
        <div class="bar" style="height:${height}%">${item.score}</div>
        <div class="bar-label">${item.region}</div>
      </div>
    `;
  }).join('');
}

function renderEnvironmentMetrics(items) {
  envChart.innerHTML = items.map((item) => `
    <div class="env-metric">
      <div class="metric-name">${item.metric}</div>
      <div class="progress">
        <div class="progress-bar" style="width:${item.value}%"></div>
      </div>
      <span class="progress-value">${item.value}%</span>
    </div>
  `).join('');
}

function renderInsights(items) {
  insightList.innerHTML = items.map((insight, index) => `
    <div class="insight-item">
      <div class="insight-no">${index + 1}</div>
      <div class="insight-text">${insight}</div>
    </div>
  `).join('');
}

function renderMineTable(items) {
  mineTable.innerHTML = items.map((item) => {
    const riskClass = item.risk === 'Low' ? 'low' : item.risk === 'Medium' ? 'medium' : 'high';
    return `
      <tr>
        <td>${item.mine}</td>
        <td>${item.status}</td>
        <td><span class="badge ${riskClass}">${item.risk}</span></td>
        <td>${item.efficiency}%</td>
      </tr>
    `;
  }).join('');
}

function renderDashboard(data) {
  companyName.textContent = data.company;
  periodBadge.textContent = data.period;
  regionName.textContent = data.region;
  renderKpis(data.kpis);
  renderProductionChart(data.productionTrend);
  renderQualityMix(data.qualityMix);
  renderRegionChart(data.regionPerformance);
  renderEnvironmentMetrics(data.environmentMetrics);
  renderInsights(data.aiInsights);
  renderMineTable(data.detailedReports);
}

async function loadDashboard() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/dashboard`);
    if (!response.ok) {
      throw new Error('Dashboard request failed');
    }

    const data = await response.json();
    state.data = data;
    apiStatus.textContent = 'API online';
    apiStatus.classList.add('online');
    renderDashboard(data);
  } catch (error) {
    console.warn('Falling back to demo data:', error);
    apiStatus.textContent = 'Demo mode';
    renderDashboard(fallbackData);
  }
}

async function loadSummary() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/report`);
    if (!response.ok) {
      throw new Error('Report request failed');
    }

    const summary = await response.json();
    reportSummary.textContent = summary.summary || 'Production and quality performance are above target, while environmental and safety risk remain controlled.';
  } catch (error) {
    console.warn('Summary fallback used:', error);
    reportSummary.textContent = 'Production and quality performance are above target, while environmental and safety risk remain controlled.';
  }
}

renderDashboard(state.data);
loadDashboard();
loadSummary();

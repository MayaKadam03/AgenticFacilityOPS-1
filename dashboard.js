// ---- Mock data for the 4 agent modules ----
const modules = [
  {
    id: 1,
    name: 'Energy Agent',
    color: 'green',
    icon: '⚡',
    category: 'sustainability',
    desc: 'Monitors and optimizes energy and utility consumption across facilities using AI insights.',
    features: [
      'Energy Monitoring',
      'HVAC Optimization',
      'Lighting Optimization',
      'Demand Forecasting'
    ],
    stats: [
      { v: '12.4%', k: 'Energy Savings', accent: true },
      { v: '₹1.25L', k: 'Cost Savings' },
      { v: '98%', k: 'Forecast Accuracy' }
    ],
    chart: 'wave',
    chartColor: '#10B981',
    points: [10, 22, 16, 30, 24, 38, 30, 44, 36, 48, 42, 50]
  },
  {
    id: 2,
    name: 'Maintenance Agent',
    color: 'blue',
    icon: '🔧',
    category: 'maintenance',
    desc: 'Predicts equipment failures and automates maintenance workflows.',
    features: [
      'Equipment Health Monitoring',
      'Predictive Maintenance',
      'Work Order Generation',
      'Downtime Reduction'
    ],
    stats: [
      { v: '92%', k: 'MTBF Improvement', accent: true },
      { v: '156', k: 'Work Orders Closed' },
      { v: '23%', k: 'Downtime Reduced' }
    ],
    chart: 'bars',
    chartColor: '#3B82F6',
    points: [20, 28, 18, 34, 26, 40, 32, 46, 38, 50, 44, 48]
  },
  {
    id: 3,
    name: 'Occupancy Agent',
    color: 'amber',
    icon: '👥',
    category: 'operations',
    desc: 'Analyzes space utilization and optimizes occupancy and workspace allocation.',
    features: [
      'Space Utilization',
      'Occupancy Heatmaps',
      'Workspace Optimization',
      'Usage Forecasting'
    ],
    stats: [
      { v: '65%', k: 'Avg. Space Utilization', accent: true },
      { v: '18%', k: 'Space Optimization' },
      { v: '85%', k: 'Forecast Accuracy' }
    ],
    chart: 'wave',
    chartColor: '#F59E0B',
    points: [30, 20, 38, 26, 46, 32, 42, 50, 40, 52, 46, 50]
  },
  {
    id: 4,
    name: 'Security Agent',
    color: 'purple',
    icon: '🛡️',
    category: 'security',
    desc: 'Monitors security systems and detects anomalies to ensure a safe environment.',
    features: [
      'Access Control Monitoring',
      'Anomaly Detection',
      'Incident Alerts',
      'Video Analytics'
    ],
    stats: [
      { v: '120', k: 'Security Events', accent: true },
      { v: '98.6%', k: 'Threat Detection' },
      { v: '15', k: 'Incidents Resolved' }
    ],
    chart: 'wave',
    chartColor: '#8B5CF6',
    points: [24, 36, 20, 44, 28, 48, 32, 50, 36, 46, 40, 44]
  }
];

// ---- SVG chart builders ----
function buildWave(points, color, w = 200, h = 64) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const step = w / (points.length - 1);
  
  const coords = points.map((p, i) => {
    const x = i * step;
    const y = h - 8 - ((p - min) / (max - min || 1)) * (h - 16);
    return [x, y];
  });
  
  let path = `M ${coords[0][0]},${coords[0][1]}`;
  for (let i = 1; i < coords.length; i++) {
    const [x0, y0] = coords[i - 1];
    const [x1, y1] = coords[i];
    const mx = (x0 + x1) / 2;
    path += ` C ${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  
  const areaPath = `${path} L ${w},${h} L 0,${h} Z`;
  const gradientId = `grad-${color.replace('#', '')}`;
  
  return `
    <svg class="mini-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#${gradientId})" stroke="none"/>
      <path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

function buildBars(points, color, w = 200, h = 64) {
  const max = Math.max(...points);
  const barW = (w / points.length) * 0.6;
  const gap = (w / points.length) * 0.4;
  let bars = '';
  
  points.forEach((p, i) => {
    const barH = (p / max) * (h - 8);
    const x = i * (barW + gap);
    const y = h - barH;
    const opacity = 0.5 + (i / points.length) * 0.5;
    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="2" fill="${color}" opacity="${opacity}"/>`;
  });
  
  return `<svg class="mini-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${bars}</svg>`;
}

// ---- Render module cards ----
const list = document.getElementById('modules-list');

function renderModules(filter = 'all') {
  list.innerHTML = '';
  
  modules
    .filter(m => filter === 'all' || m.category === filter)
    .forEach(m => {
      const card = document.createElement('div');
      card.className = 'module-card';
      
      const chartSvg = m.chart === 'bars'
        ? buildBars(m.points, m.chartColor)
        : buildWave(m.points, m.chartColor);

      card.innerHTML = `
        <div class="mod-icon-col">
          <div class="mod-icon ${m.color}">${m.icon}</div>
          <span class="mod-pill green">Active</span>
        </div>
        <div class="mod-info">
          <h3>${m.id}. ${m.name}</h3>
          <p>${m.desc}</p>
          <ul class="mod-features">
            ${m.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <div class="stats-box">
          <div class="month-label">This Month</div>
          ${m.stats.map(s => `
            <div class="stat-line ${s.accent ? 'accent-green' : ''}">
              <span class="v">${s.v}</span>
              <span class="k">${s.k}</span>
            </div>`).join('')}
        </div>
        <div class="chart-col">
          <span class="status-line"><span class="status-dot"></span>Running</span>
          ${chartSvg}
          <div class="chart-actions">
            <button class="btn-view" onclick="viewDetails(${m.id})">View Details</button>
            <button class="btn-more" onclick="showOptions(${m.id})">⋮</button>
          </div>
        </div>
      `;
      
      list.appendChild(card);
    });
}

// Initial render
renderModules();

// ---- Tab filtering ----
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderModules(tab.dataset.filter);
  });
});

// ---- View toggle (visual only) ----
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    // In a real app, this would change the layout
  });
});

// ---- Orchestration flow icons ----
const orchFlow = document.getElementById('orch-flow');
const orchNodes = [
  { icon: '⚡', label: 'Energy Agent', bg: '#D1FAE5', fg: '#10B981' },
  { icon: '🔧', label: 'Maintenance Agent', bg: '#EFF6FF', fg: '#3B82F6' },
  { icon: '👥', label: 'Occupancy Agent', bg: '#FEF3C7', fg: '#F59E0B' },
  { icon: '🛡️', label: 'Security Agent', bg: '#F5F3FF', fg: '#8B5CF6' }
];

orchNodes.forEach((n, i) => {
  if (i > 0) {
    const arrow = document.createElement('span');
    arrow.className = 'orch-arrow';
    arrow.textContent = '→';
    orchFlow.appendChild(arrow);
  }
  
  const node = document.createElement('div');
  node.className = 'orch-node';
  node.innerHTML = `
    <div class="orch-circle" style="background:${n.bg}; color:${n.fg}">${n.icon}</div>
    <span class="lbl">${n.label}</span>
  `;
  orchFlow.appendChild(node);
});

// ---- Interaction handlers ----
function viewDetails(moduleId) {
  console.log('Viewing details for module:', moduleId);
  alert(`Viewing details for ${modules.find(m => m.id === moduleId).name}`);
}

function showOptions(moduleId) {
  console.log('Showing options for module:', moduleId);
  alert(`Options for ${modules.find(m => m.id === moduleId).name}`);
}

// ---- Search functionality ----
const searchInput = document.querySelector('.search input');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    console.log('Search query:', query);
    // In a real app, this would filter the modules
  });
}

// ---- Keyboard shortcuts ----
document.addEventListener('keydown', (e) => {
  // CMD/CTRL + K to focus search
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    searchInput?.focus();
  }
});

// ---- Mobile menu toggle ----
const menuBtn = document.querySelector('.menu-btn');
const sidebar = document.querySelector('.sidebar');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
  });
}

// ---- Animate cards on load ----
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.module-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
});


function runEnergyAgent(){

    alert("Energy Optimization Agent is running...");

}

function runMaintenanceAgent(){

    alert("Maintenance Scan Started...");

}
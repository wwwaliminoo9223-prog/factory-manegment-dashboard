const chartColors = {
  primary: 'rgba(0, 212, 255, 1)',
  secondary: 'rgba(0, 255, 136, 1)',
  tertiary: 'rgba(255, 107, 53, 1)',
  danger: 'rgba(255, 51, 51, 1)',
  green: 'rgba(0, 255, 136, 1)',
  primaryBg: 'rgba(0, 212, 255, 0.1)',
  secondaryBg: 'rgba(0, 255, 136, 0.1)',
  tertiaryBg: 'rgba(255, 107, 53, 0.1)',
};

const chartConfig = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#a0aec0',
        font: { family: "'Vazirmatn', sans-serif" }
      }
    }
  },
  scales: {
    x: {
      ticks: { color: '#a0aec0' },
      grid: { color: '#2d3561', drawBorder: false }
    },
    y: {
      ticks: { color: '#a0aec0' },
      grid: { color: '#2d3561', drawBorder: false }
    }
  }
};

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  event.target.classList.add('active');
  setTimeout(initCharts, 100);
}

function updateTime() {
  const now = new Date();
  const options = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
  const time = now.toLocaleTimeString('fa-IR', options);
  const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  const date = now.toLocaleDateString('fa-IR', dateOptions);
  document.getElementById('current-time').textContent = `${time} • ${date}`;
}

function createGranuleSilos() {
  const container = document.getElementById('granule-silos');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const percent = Math.floor(Math.random() * 100);
    const silo = document.createElement('div');
    silo.className = 'granule-silo';
    silo.innerHTML = `
      <div class="silo-visual">
        <div class="silo-fill" style="height: ${percent}%;"></div>
      </div>
      <div class="silo-info">
        <div class="silo-label">سیلو ${i + 1}</div>
        <div class="silo-percent">${percent}%</div>
      </div>
    `;
    container.appendChild(silo);
  }
}

function createCrusherSilos() {
  const container = document.getElementById('crusher-silos');
  if (!container) return;
  container.innerHTML = '';
  const statuses = ['شارژ', 'تخلیه', 'پایدار'];
  const statusIcons = ['<i class="fas fa-arrow-down"></i>', '<i class="fas fa-arrow-up"></i>', '<i class="fas fa-circle"></i>'];
  for (let i = 0; i < 4; i++) {
    const percent = Math.floor(Math.random() * 100);
    const statusIdx = Math.floor(Math.random() * 3);
    const item = document.createElement('div');
    item.className = 'silo-item';
    item.innerHTML = `
      <div class="silo-visual">
        <div class="silo-fill" style="height: ${percent}%;"></div>
      </div>
      <div class="silo-label">سیلو ${i + 1}</div>
      <div class="silo-percent">${percent}%</div>
      <div class="silo-status-icon">${statusIcons[statusIdx]} ${statuses[statusIdx]}</div>
    `;
    container.appendChild(item);
  }
}

function createBallMills() {
  const container = document.getElementById('ballmill-mills');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const card = document.createElement('div');
    card.className = 'mill-card';
    card.innerHTML = `
      <div class="mill-title">آسیاب ${String.fromCharCode(65 + i)}</div>
      <div class="mill-metric">
        <span class="mill-value">${1420 + Math.random() * 50} cP</span>
        <span class="mill-label">ویسکوزیته</span>
      </div>
      <div class="mill-metric">
        <span class="mill-value">${(1.7 + Math.random() * 0.2).toFixed(2)} g/cm³</span>
        <span class="mill-label">چگالی</span>
      </div>
      <div class="mill-metric">
        <span class="mill-value">${45 + Math.random() * 15} دقیقه</span>
        <span class="mill-label">زمان چرخش</span>
      </div>
      <div class="mill-metric">
        <span class="mill-value">08:15</span>
        <span class="mill-label">شروع</span>
      </div>
      <div class="mill-metric">
        <span class="mill-value">09:00</span>
        <span class="mill-label">پایان</span>
      </div>
    `;
    container.appendChild(card);
  }
}

function createSprayDryerSilos() {
  const container = document.getElementById('spraydryer-silos');
  if (!container) return;
  container.innerHTML = '';
  const statuses = ['شارژ', 'تخلیه', 'پایدار'];
  const statusIcons = ['<i class="fas fa-arrow-down"></i>', '<i class="fas fa-arrow-up"></i>', '<i class="fas fa-circle"></i>'];
  for (let i = 0; i < 8; i++) {
    const percent = Math.floor(Math.random() * 100);
    const statusIdx = Math.floor(Math.random() * 3);
    const item = document.createElement('div');
    item.className = 'silo-item';
    item.innerHTML = `
      <div class="silo-visual">
        <div class="silo-fill" style="height: ${percent}%;"></div>
      </div>
      <div class="silo-label">سیلو ${i + 1}</div>
      <div class="silo-percent">${percent}%</div>
      <div class="silo-status-icon">${statusIcons[statusIdx]} ${statuses[statusIdx]}</div>
    `;
    container.appendChild(item);
  }
}

function createPackagingDistribution(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  const types = ['بسته 100 ورق', 'بسته 300 ورق', 'بسته 600 ورق'];

  types.forEach((type, idx) => {
    const card = document.createElement('div');
    card.className = 'packaging-card';
    card.innerHTML = `
      <div class="packaging-label"><i class="fas fa-box-open"></i> ${type}</div>
      <div class="donut-container">
        <canvas id="chart-packaging-${containerId}-${idx}"></canvas>
      </div>
      <div class="breakdown" id="breakdown-${containerId}-${idx}"></div>
    `;
    container.appendChild(card);
  });

  setTimeout(() => {
    types.forEach((type, idx) => {
      const grades = [
        { label: 'درجه 2', percent: 30, color: chartColors.green },
        { label: 'درجه 3', percent: 40, color: chartColors.primary },
        { label: 'درجه 4', percent: 20, color: chartColors.tertiary },
        { label: 'ضایعات', percent: 10, color: chartColors.danger }
      ];

      const canvasId = `chart-packaging-${containerId}-${idx}`;
      const ctx = document.getElementById(canvasId)?.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: grades.map(g => g.label),
            datasets: [{
              data: grades.map(g => g.percent),
              backgroundColor: grades.map(g => g.color),
              borderColor: '#0a0e27',
              borderWidth: 2
            }]
          },
          options: { 
            ...chartConfig, 
            plugins: { 
              legend: { 
                display: true,
                position: 'bottom',
                labels: {
                  color: '#a0aec0',
                  font: { family: "'Vazirmatn', sans-serif", size: 13, weight: '600' },
                  padding: 15,
                  usePointStyle: true,
                  pointStyle: 'circle'
                }
              }
            }
          }
        });

        const breakdown = document.getElementById(`breakdown-${containerId}-${idx}`);
        if (breakdown) {
          breakdown.innerHTML = grades.map(grade => `
            <div class="breakdown-item">
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <span class="breakdown-color" style="background: ${grade.color};"></span>
                <span class="breakdown-label">${grade.label}</span>
              </div>
              <span class="breakdown-percent">${grade.percent}%</span>
            </div>
          `).join('');
        }
      }
    });
  }, 100);
}

function addNotification(e) {
  e.preventDefault();
  const type = document.getElementById('alert-type').value;
  const machine = document.getElementById('alert-machine').value;
  const message = document.getElementById('alert-message').value;

  const list = document.getElementById('notification-list');
  const item = document.createElement('div');
  item.className = 'notification-item ' + (type.toLowerCase().includes('خطا') ? 'error' : type.toLowerCase().includes('موفقیت') ? 'success' : '');
  item.innerHTML = `
    <strong>${type}:</strong> ${machine} - ${message}
    <div class="notification-time">الآن</div>
  `;
  list.insertBefore(item, list.firstChild);

  e.target.reset();
}

function initCharts() {
  const ctxStatus = document.getElementById('chart-production-status')?.getContext('2d');
  if (ctxStatus && !window.chartStatus) {
    window.chartStatus = new Chart(ctxStatus, {
      type: 'line',
      data: {
        labels: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00'],
        datasets: [{
          label: 'حجم تولید',
          data: [3200, 4100, 5200, 5240, 5100, 4800, 4500],
          borderColor: chartColors.primary,
          backgroundColor: chartColors.primaryBg,
          borderWidth: 3,
          fill: true,
          tension: 0.4
        }]
      },
      options: chartConfig
    });
  }

  const ctxRatio = document.getElementById('chart-grade2-ratio')?.getContext('2d');
  if (ctxRatio && !window.chartRatio) {
    window.chartRatio = new Chart(ctxRatio, {
      type: 'doughnut',
      data: {
        labels: ['کاشی‌های درجه 2', 'درجات دیگر'],
        datasets: [{
          data: [77.8, 22.2],
          backgroundColor: [chartColors.green, chartColors.primary]
        }]
      },
      options: { ...chartConfig }
    });
  }

  const ctxSilo = document.getElementById('chart-silo-distribution')?.getContext('2d');
  if (ctxSilo && !window.chartSilo) {
    const siloPercents = [];
    for (let i = 0; i < 8; i++) {
      siloPercents.push(Math.floor(Math.random() * 100));
    }
    window.chartSilo = new Chart(ctxSilo, {
      type: 'bar',
      data: {
        labels: Array.from({length: 8}, (_, i) => `سیلو ${i + 1}`),
        datasets: [{
          label: 'درصد ظرفیت',
          data: siloPercents,
          backgroundColor: chartColors.secondary,
          borderRadius: 5
        }]
      },
      options: chartConfig
    });
  }

  const ctxBallViscosity = document.getElementById('chart-ballmill-viscosity')?.getContext('2d');
  if (ctxBallViscosity && !window.chartBallViscosity) {
    window.chartBallViscosity = new Chart(ctxBallViscosity, {
      type: 'line',
      data: {
        labels: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
        datasets: [{
          label: 'ویسکوزیته (cP)',
          data: [1420, 1440, 1450, 1445, 1460, 1450],
          borderColor: chartColors.primary,
          tension: 0.4
        }]
      },
      options: chartConfig
    });
  }

  const ctxBallDensity = document.getElementById('chart-ballmill-density')?.getContext('2d');
  if (ctxBallDensity && !window.chartBallDensity) {
    window.chartBallDensity = new Chart(ctxBallDensity, {
      type: 'bar',
      data: {
        labels: ['آسیاب الف', 'آسیاب ب', 'آسیاب ج'],
        datasets: [{
          label: 'چگالی (g/cm³)',
          data: [1.75, 1.8, 1.78],
          backgroundColor: chartColors.secondary
        }]
      },
      options: chartConfig
    });
  }

  const ctxBallCycles = document.getElementById('chart-ballmill-cycles')?.getContext('2d');
  if (ctxBallCycles && !window.chartBallCycles) {
    window.chartBallCycles = new Chart(ctxBallCycles, {
      type: 'bar',
      data: {
        labels: ['دوره 1', 'دوره 2', 'دوره 3', 'دوره 4'],
        datasets: [{
          label: 'مدت زمان (دقیقه)',
          data: [52, 48, 55, 50],
          backgroundColor: chartColors.tertiary
        }]
      },
      options: chartConfig
    });
  }

  const ctxSprayTemp = document.getElementById('chart-spraydryer-temp')?.getContext('2d');
  if (ctxSprayTemp && !window.chartSprayTemp) {
    window.chartSprayTemp = new Chart(ctxSprayTemp, {
      type: 'line',
      data: {
        labels: ['ورودی', 'اتاق', 'خروج', 'خروجی'],
        datasets: [{
          label: 'درجه حرارت (°C)',
          data: [480, 320, 150, 85],
          borderColor: chartColors.tertiary,
          fill: true,
          backgroundColor: chartColors.tertiaryBg,
          tension: 0.4,
          borderWidth: 3
        }]
      },
      options: chartConfig
    });
  }

  const ctxSprayMoisture = document.getElementById('chart-spraydryer-moisture')?.getContext('2d');
  if (ctxSprayMoisture && !window.chartSprayMoisture) {
    window.chartSprayMoisture = new Chart(ctxSprayMoisture, {
      type: 'radar',
      data: {
        labels: ['سیلو 1', 'سیلو 2', 'سیلو 3', 'سیلو 4', 'سیلو 5', 'سیلو 6'],
        datasets: [{
          label: 'توزیع رطوبت %',
          data: [18.5, 19.2, 17.8, 18.9, 19.5, 18.1],
          borderColor: chartColors.primary,
          backgroundColor: chartColors.primaryBg
        }]
      },
      options: chartConfig
    });
  }

  const ctxPressCycle = document.getElementById('chart-press-cycle')?.getContext('2d');
  if (ctxPressCycle && !window.chartPressCycle) {
    window.chartPressCycle = new Chart(ctxPressCycle, {
      type: 'line',
      data: {
        labels: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00'],
        datasets: [{
          label: 'زمان دوره (ثانیه)',
          data: [45, 43, 42, 44, 43, 45],
          borderColor: chartColors.primary,
          tension: 0.4
        }]
      },
      options: chartConfig
    });
  }

  const ctxPressStop = document.getElementById('chart-press-stoppages')?.getContext('2d');
  if (ctxPressStop && !window.chartPressStop) {
    window.chartPressStop = new Chart(ctxPressStop, {
      type: 'bar',
      data: {
        labels: ['06-09', '09-12', '12-15', '15-18'],
        datasets: [{
          label: 'توقف‌ها',
          data: [1, 2, 0, 1],
          backgroundColor: chartColors.danger
        }]
      },
      options: chartConfig
    });
  }

  const ctxDryerMoisture = document.getElementById('chart-dryer-moisture')?.getContext('2d');
  if (ctxDryerMoisture && !window.chartDryerMoisture) {
    window.chartDryerMoisture = new Chart(ctxDryerMoisture, {
      type: 'line',
      data: {
        labels: ['06:00', '09:00', '12:00', '15:00', '18:00'],
        datasets: [{
          label: 'رطوبت %',
          data: [7.2, 7.0, 6.8, 6.9, 6.8],
          borderColor: chartColors.primary,
          fill: true,
          backgroundColor: chartColors.primaryBg,
          tension: 0.4
        }]
      },
      options: chartConfig
    });
  }

  const ctxDryerThroughput = document.getElementById('chart-dryer-throughput')?.getContext('2d');
  if (ctxDryerThroughput && !window.chartDryerThroughput) {
    window.chartDryerThroughput = new Chart(ctxDryerThroughput, {
      type: 'bar',
      data: {
        labels: ['خشک کن 1', 'خشک کن 2', 'خشک کن 3', 'خشک کن 4'],
        datasets: [{
          label: 'کارایی %',
          data: [86, 84, 85, 87],
          backgroundColor: chartColors.secondary
        }]
      },
      options: chartConfig
    });
  }

  const ctxGlazingConsume = document.getElementById('chart-glazing-consumption')?.getContext('2d');
  if (ctxGlazingConsume && !window.chartGlazingConsume) {
    window.chartGlazingConsume = new Chart(ctxGlazingConsume, {
      type: 'bar',
      data: {
        labels: ['شیفت 1', 'شیفت 2', 'شیفت 3'],
        datasets: [{
          label: 'مصرف لعاب (لیتر)',
          data: [240, 250, 235],
          backgroundColor: chartColors.secondary
        }]
      },
      options: chartConfig
    });
  }

  const ctxGlazingEff = document.getElementById('chart-glazing-efficiency')?.getContext('2d');
  if (ctxGlazingEff && !window.chartGlazingEff) {
    window.chartGlazingEff = new Chart(ctxGlazingEff, {
      type: 'doughnut',
      data: {
        labels: ['کارآمد', 'باقی مانده'],
        datasets: [{
          data: [91.5, 8.5],
          backgroundColor: [chartColors.secondary, 'rgba(100, 100, 100, 0.2)']
        }]
      },
      options: { ...chartConfig }
    });
  }

  const ctxPrintingInk = document.getElementById('chart-printing-ink')?.getContext('2d');
  if (ctxPrintingInk && !window.chartPrintingInk) {
    window.chartPrintingInk = new Chart(ctxPrintingInk, {
      type: 'bar',
      data: {
        labels: ['طرح الف', 'طرح ب', 'طرح ج', 'طرح د'],
        datasets: [{
          label: 'جوهر (لیتر)',
          data: [45, 52, 38, 42],
          backgroundColor: chartColors.primary
        }]
      },
      options: chartConfig
    });
  }

  const ctxPrintingSpeed = document.getElementById('chart-printing-speed')?.getContext('2d');
  if (ctxPrintingSpeed && !window.chartPrintingSpeed) {
    window.chartPrintingSpeed = new Chart(ctxPrintingSpeed, {
      type: 'line',
      data: {
        labels: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
        datasets: [{
          label: 'سرعت خط (m/min)',
          data: [175, 180, 185, 180, 175, 170],
          borderColor: chartColors.secondary,
          fill: true,
          backgroundColor: chartColors.secondaryBg,
          tension: 0.4
        }]
      },
      options: chartConfig
    });
  }

  const ctxKilnTemp = document.getElementById('chart-kiln-temp')?.getContext('2d');
  if (ctxKilnTemp && !window.chartKilnTemp) {
    window.chartKilnTemp = new Chart(ctxKilnTemp, {
      type: 'line',
      data: {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
        datasets: [{
          label: 'درجه حرارت (°C)',
          data: [1200, 1220, 1240, 1235, 1240, 1230],
          borderColor: chartColors.tertiary,
          fill: true,
          backgroundColor: chartColors.tertiaryBg,
          tension: 0.4,
          borderWidth: 3
        }]
      },
      options: chartConfig
    });
  }

  const ctxKilnFired = document.getElementById('chart-kiln-fired')?.getContext('2d');
  if (ctxKilnFired && !window.chartKilnFired) {
    window.chartKilnFired = new Chart(ctxKilnFired, {
      type: 'bar',
      data: {
        labels: ['شیفت 1', 'شیفت 2', 'شیفت 3'],
        datasets: [{
          label: 'کاشی‌های سوخته',
          data: [8650, 8420, 8750],
          backgroundColor: chartColors.secondary
        }]
      },
      options: chartConfig
    });
  }

  createPackagingDistribution('packaging-distribution');
  createPackagingDistribution('packaging-dist');
}

updateTime();
setInterval(updateTime, 1000);
createGranuleSilos();
createCrusherSilos();
createBallMills();
createSprayDryerSilos();
window.addEventListener('load', initCharts);

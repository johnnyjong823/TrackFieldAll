/**
 * 田徑全能看板 — Chart.js 圖表渲染模組
 * 依賴：Chart.js 4.x, jQuery 3.7, MOCK_DATA
 */
var Charts = (function () {
  'use strict';

  // ─── 配色 ─────────────────────────────────
  var CHART_COLORS = {
    orange: '#FF6B35',
    blue: '#00A8E8',
    green: '#2ECB71',
    red: '#E63946',
    yellow: '#F9C74F',
    purple: '#A855F7',
    pink: '#EC4899',
    teal: '#14B8A6',
    gold: '#FFD700',
    silver: '#C0C0C0',
    bronze: '#CD7F32',
    textPrimary: '#ECEFF4',
    textSecondary: '#8899AA',
    gridColor: 'rgba(255,255,255,0.08)',
    bgCard: '#1e3045'
  };

  var PALETTE = [
    CHART_COLORS.orange, CHART_COLORS.blue, CHART_COLORS.green,
    CHART_COLORS.red, CHART_COLORS.yellow, CHART_COLORS.purple,
    CHART_COLORS.pink, CHART_COLORS.teal, CHART_COLORS.gold,
    CHART_COLORS.silver
  ];

  // ─── 工具函式 ──────────────────────────────
  function formatNumber(n) {
    if (n == null) return '0';
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function hexToRgba(hex, alpha) {
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function findAthlete(id) {
    var list = MOCK_DATA.athletes;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  // ─── 圖表實例管理 ──────────────────────────
  var _instances = {};

  function destroyIfExists(canvasId) {
    if (_instances[canvasId]) {
      _instances[canvasId].destroy();
      delete _instances[canvasId];
    }
  }

  // ─── 全域 Chart.js 預設 ─────────────────────
  Chart.defaults.font.family = "'Noto Sans TC', 'Microsoft JhengHei', sans-serif";
  Chart.defaults.color = CHART_COLORS.textPrimary;
  Chart.defaults.animation.duration = 800;
  Chart.defaults.animation.easing = 'easeOutQuart';
  Chart.defaults.responsive = true;
  Chart.defaults.maintainAspectRatio = false;
  Chart.defaults.plugins.legend.labels.color = CHART_COLORS.textPrimary;
  Chart.defaults.scale.grid = Chart.defaults.scale.grid || {};
  Chart.defaults.scale.grid.color = CHART_COLORS.gridColor;

  // ─── 甜甜圈中心文字 Plugin ─────────────────
  var centerTextPlugin = {
    id: 'centerText',
    afterDraw: function (chart) {
      if (chart.config.type !== 'doughnut' || !chart.options.plugins.centerText) return;
      var opts = chart.options.plugins.centerText;
      var ctx = chart.ctx;
      var area = chart.chartArea;
      var cx = (area.left + area.right) / 2;
      var cy = (area.top + area.bottom) / 2;

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // 副標
      ctx.font = '12px "Noto Sans TC"';
      ctx.fillStyle = CHART_COLORS.textSecondary;
      ctx.fillText(opts.subText || '總積分', cx, cy - 14);

      // 主數字
      ctx.font = 'bold 24px "Noto Sans TC"';
      ctx.fillStyle = CHART_COLORS.textPrimary;
      ctx.fillText(opts.text || '', cx, cy + 10);

      ctx.restore();
    }
  };
  Chart.register(centerTextPlugin);

  // ═════════════════════════════════════════
  // 1. 甜甜圈圖 — 分項得分占比
  // ═════════════════════════════════════════
  function renderDoughnut(canvasId, athleteId) {
    destroyIfExists(canvasId);
    var athlete = findAthlete(athleteId);
    var scores = athlete.currentScores;
    var labels = [];
    var data = [];
    var total = 0;

    for (var i = 0; i < scores.length; i++) {
      labels.push(scores[i].eventName);
      data.push(scores[i].score);
      total += scores[i].score;
    }

    var ctx = document.getElementById(canvasId).getContext('2d');
    var chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: PALETTE.slice(0, data.length),
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        cutout: '62%',
        rotation: -90,
        animation: {
          animateRotate: true,
          animateScale: false
        },
        plugins: {
          centerText: {
            text: formatNumber(total),
            subText: '總積分'
          },
          legend: {
            position: 'bottom',
            labels: {
              padding: 12,
              usePointStyle: true,
              pointStyle: 'circle',
              font: { size: 11 }
            }
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                var val = ctx.raw;
                var pct = ((val / total) * 100).toFixed(1);
                return ctx.label + '：' + formatNumber(val) + ' 分（' + pct + '%）';
              }
            }
          }
        }
      }
    });

    _instances[canvasId] = chart;
    return chart;
  }

  // ═════════════════════════════════════════
  // 2. 長條圖 — 各縣市參賽人數
  // ═════════════════════════════════════════
  function renderBarChart(canvasId) {
    destroyIfExists(canvasId);
    var regions = MOCK_DATA.regions.slice();

    // 過濾有選手的縣市，按人數排序，取前 12
    regions = regions.filter(function (r) { return r.athletes > 0; });
    regions.sort(function (a, b) { return b.athletes - a.athletes; });
    regions = regions.slice(0, 12);

    var labels = [];
    var maleData = [];
    var femaleData = [];
    for (var i = 0; i < regions.length; i++) {
      labels.push(regions[i].name);
      maleData.push(regions[i].maleCount);
      femaleData.push(regions[i].femaleCount);
    }

    var ctx = document.getElementById(canvasId).getContext('2d');
    var chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: '男子',
            data: maleData,
            backgroundColor: CHART_COLORS.blue,
            borderRadius: 3
          },
          {
            label: '女子',
            data: femaleData,
            backgroundColor: CHART_COLORS.pink,
            borderRadius: 3
          }
        ]
      },
      options: {
        scales: {
          x: {
            stacked: true,
            ticks: { font: { size: 11 } },
            grid: { display: false }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            ticks: {
              stepSize: 1,
              font: { size: 11 }
            },
            title: { display: true, text: '人數', font: { size: 12 } }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, pointStyle: 'rect', padding: 14 }
          },
          tooltip: {
            callbacks: {
              afterBody: function (items) {
                var idx = items[0].dataIndex;
                var total = maleData[idx] + femaleData[idx];
                return '共 ' + total + ' 人';
              }
            }
          }
        }
      }
    });

    _instances[canvasId] = chart;
    return chart;
  }

  // ═════════════════════════════════════════
  // 3. 折線圖 — 逐項積分累積趨勢
  // ═════════════════════════════════════════
  function renderLineChart(canvasId) {
    destroyIfExists(canvasId);

    // 取前 5 名
    var sorted = MOCK_DATA.athletes.slice().sort(function (a, b) {
      return a.currentRank - b.currentRank;
    });
    var top5 = sorted.slice(0, 5);

    // 用第一位選手的已完成項目取 X 軸
    var eventLabels = [];
    var completedCount = top5[0].currentScores.length;
    for (var i = 0; i < completedCount; i++) {
      eventLabels.push(top5[0].currentScores[i].eventName);
    }

    var datasets = [];
    for (var a = 0; a < top5.length; a++) {
      var athlete = top5[a];
      var cumulative = [];
      var sum = 0;
      for (var e = 0; e < completedCount; e++) {
        sum += athlete.currentScores[e].score;
        cumulative.push(sum);
      }
      datasets.push({
        label: athlete.name,
        data: cumulative,
        borderColor: PALETTE[a],
        backgroundColor: hexToRgba(PALETTE[a], 0.1),
        pointBackgroundColor: PALETTE[a],
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.3,
        fill: false,
        borderWidth: 2.5
      });
    }

    var ctx = document.getElementById(canvasId).getContext('2d');
    var chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: eventLabels,
        datasets: datasets
      },
      options: {
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: {
            ticks: { font: { size: 11 } },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            ticks: {
              callback: function (v) { return formatNumber(v); },
              font: { size: 11 }
            },
            title: { display: true, text: '累積積分', font: { size: 12 } }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, pointStyle: 'circle', padding: 14 }
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + '：' + formatNumber(ctx.raw) + ' 分';
              }
            }
          }
        }
      }
    });

    _instances[canvasId] = chart;
    return chart;
  }

  // ═════════════════════════════════════════
  // 4. 雷達圖 — 選手競技力
  // ═════════════════════════════════════════
  function renderRadar(canvasId, athleteId) {
    destroyIfExists(canvasId);
    var athlete = findAthlete(athleteId);
    var profile = athlete.radarProfile;
    var dimensionKeys = ['speed', 'power', 'endurance', 'technique', 'consistency', 'growth'];
    var dimensionLabels = ['速度', '爆發力', '耐力', '技術', '穩定度', '成長性'];
    var values = [];
    for (var i = 0; i < dimensionKeys.length; i++) {
      values.push(profile[dimensionKeys[i]]);
    }

    var ctx = document.getElementById(canvasId).getContext('2d');
    var chart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: dimensionLabels,
        datasets: [{
          label: athlete.name,
          data: values,
          backgroundColor: hexToRgba(CHART_COLORS.orange, 0.25),
          borderColor: CHART_COLORS.orange,
          borderWidth: 2,
          pointBackgroundColor: CHART_COLORS.orange,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        animation: {
          duration: 800,
          easing: 'easeOutQuart'
        },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              backdropColor: 'transparent',
              color: CHART_COLORS.textSecondary,
              font: { size: 10 }
            },
            grid: { color: CHART_COLORS.gridColor },
            angleLines: { color: CHART_COLORS.gridColor },
            pointLabels: {
              color: CHART_COLORS.textPrimary,
              font: { size: 12 }
            }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.label + '：' + ctx.raw;
              }
            }
          }
        }
      },
      plugins: [{
        id: 'radarValues',
        afterDatasetsDraw: function (chart) {
          var meta = chart.getDatasetMeta(0);
          var ctx2 = chart.ctx;
          ctx2.save();
          ctx2.font = 'bold 11px "Noto Sans TC"';
          ctx2.fillStyle = CHART_COLORS.orange;
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'middle';
          for (var i = 0; i < meta.data.length; i++) {
            var pt = meta.data[i];
            var area = chart.chartArea;
            var cx = (area.left + area.right) / 2;
            var cy = (area.top + area.bottom) / 2;
            var dx = pt.x - cx;
            var dy = pt.y - cy;
            var dist = Math.sqrt(dx * dx + dy * dy);
            var offsetX = dist > 0 ? dx / dist * 14 : 0;
            var offsetY = dist > 0 ? dy / dist * 14 : 0;
            ctx2.fillText(values[i], pt.x + offsetX, pt.y + offsetY);
          }
          ctx2.restore();
        }
      }]
    });

    _instances[canvasId] = chart;
    return chart;
  }

  // ═════════════════════════════════════════
  // 5. 歷年成績折線圖
  // ═════════════════════════════════════════
  function renderHistoryChart(canvasId, athleteId) {
    destroyIfExists(canvasId);
    var athlete = findAthlete(athleteId);
    var history = athlete.historicalData || [];
    var labels = [];
    var data = [];
    var bestScore = 0;

    for (var i = 0; i < history.length; i++) {
      labels.push(String(history[i].year));
      data.push(history[i].totalScore);
      if (history[i].totalScore > bestScore) bestScore = history[i].totalScore;
    }

    // 加入今年（進行中）
    if (athlete.cumulativeScore) {
      labels.push('2026');
      data.push(athlete.cumulativeScore);
    }

    var ctx = document.getElementById(canvasId).getContext('2d');
    var chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: '總積分',
          data: data,
          borderColor: CHART_COLORS.orange,
          backgroundColor: hexToRgba(CHART_COLORS.orange, 0.15),
          fill: true,
          pointBackgroundColor: CHART_COLORS.orange,
          pointRadius: 6,
          pointHoverRadius: 8,
          borderWidth: 2.5,
          tension: 0.2
        }]
      },
      options: {
        scales: {
          x: {
            ticks: { font: { size: 12 } },
            grid: { display: false }
          },
          y: {
            ticks: {
              callback: function (v) { return formatNumber(v); },
              font: { size: 11 }
            },
            title: { display: true, text: '總積分', font: { size: 12 } }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return '積分：' + formatNumber(ctx.raw);
              }
            }
          },
          annotation: bestScore > 0 ? {
            annotations: {
              bestLine: {
                type: 'line',
                yMin: bestScore,
                yMax: bestScore,
                borderColor: CHART_COLORS.gold,
                borderWidth: 1.5,
                borderDash: [6, 4],
                label: {
                  display: true,
                  content: 'PB ' + formatNumber(bestScore),
                  position: 'end',
                  backgroundColor: hexToRgba(CHART_COLORS.gold, 0.8),
                  color: '#000',
                  font: { size: 11, weight: 'bold' }
                }
              }
            }
          } : {}
        }
      },
      plugins: [{
        id: 'historyDataLabels',
        afterDatasetsDraw: function (chart) {
          var meta = chart.getDatasetMeta(0);
          var ctx2 = chart.ctx;
          ctx2.save();
          ctx2.font = 'bold 11px "Noto Sans TC"';
          ctx2.fillStyle = CHART_COLORS.textPrimary;
          ctx2.textAlign = 'center';
          ctx2.textBaseline = 'bottom';
          for (var j = 0; j < meta.data.length; j++) {
            ctx2.fillText(formatNumber(data[j]), meta.data[j].x, meta.data[j].y - 10);
          }
          ctx2.restore();
        }
      }]
    });

    _instances[canvasId] = chart;
    return chart;
  }

  // ═════════════════════════════════════════
  // 6. 選手對比雷達圖
  // ═════════════════════════════════════════
  function renderCompareRadar(canvasId, athleteIds) {
    destroyIfExists(canvasId);
    var compareColors = [CHART_COLORS.orange, CHART_COLORS.blue, CHART_COLORS.green];
    var dimensionKeys = ['speed', 'power', 'endurance', 'technique', 'consistency', 'growth'];
    var dimensionLabels = ['速度', '爆發力', '耐力', '技術', '穩定度', '成長性'];
    var ids = (athleteIds || []).slice(0, 3);
    var datasets = [];

    for (var a = 0; a < ids.length; a++) {
      var athlete = findAthlete(ids[a]);
      var values = [];
      for (var d = 0; d < dimensionKeys.length; d++) {
        values.push(athlete.radarProfile[dimensionKeys[d]]);
      }
      datasets.push({
        label: athlete.name,
        data: values,
        backgroundColor: hexToRgba(compareColors[a], 0.2),
        borderColor: compareColors[a],
        borderWidth: 2,
        pointBackgroundColor: compareColors[a],
        pointRadius: 4,
        pointHoverRadius: 6
      });
    }

    var ctx = document.getElementById(canvasId).getContext('2d');
    var chart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: dimensionLabels,
        datasets: datasets
      },
      options: {
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              stepSize: 20,
              backdropColor: 'transparent',
              color: CHART_COLORS.textSecondary,
              font: { size: 10 }
            },
            grid: { color: CHART_COLORS.gridColor },
            angleLines: { color: CHART_COLORS.gridColor },
            pointLabels: {
              color: CHART_COLORS.textPrimary,
              font: { size: 12 }
            }
          }
        },
        plugins: {
          legend: {
            position: 'top',
            labels: { usePointStyle: true, pointStyle: 'circle', padding: 14 }
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + ' — ' + ctx.label + '：' + ctx.raw;
              }
            }
          }
        }
      }
    });

    _instances[canvasId] = chart;
    return chart;
  }

  // ═════════════════════════════════════════
  // 7. 更新圖表資料
  // ═════════════════════════════════════════
  function updateChart(chartInstance, newData) {
    if (!chartInstance) return;
    if (newData.labels) {
      chartInstance.data.labels = newData.labels;
    }
    if (newData.datasets) {
      for (var i = 0; i < newData.datasets.length; i++) {
        if (chartInstance.data.datasets[i]) {
          var keys = Object.keys(newData.datasets[i]);
          for (var k = 0; k < keys.length; k++) {
            chartInstance.data.datasets[i][keys[k]] = newData.datasets[i][keys[k]];
          }
        } else {
          chartInstance.data.datasets.push(newData.datasets[i]);
        }
      }
    }
    chartInstance.update();
  }

  // ═════════════════════════════════════════
  // 8. 銷毀所有圖表
  // ═════════════════════════════════════════
  function destroyAll() {
    var keys = Object.keys(_instances);
    for (var i = 0; i < keys.length; i++) {
      if (_instances[keys[i]]) {
        _instances[keys[i]].destroy();
      }
    }
    _instances = {};
  }

  // ─── 公開介面 ──────────────────────────────
  return {
    COLORS: CHART_COLORS,
    _instances: _instances,
    renderDoughnut: renderDoughnut,
    renderBarChart: renderBarChart,
    renderLineChart: renderLineChart,
    renderRadar: renderRadar,
    renderHistoryChart: renderHistoryChart,
    renderCompareRadar: renderCompareRadar,
    updateChart: updateChart,
    destroyAll: destroyAll
  };

})();

/**
 * 田徑全能看板 — 主要互動邏輯
 * 依賴：jQuery 3.7, Bootstrap 5 JS, MOCK_DATA, Charts
 */
var App = (function ($) {
  'use strict';

  // ─── 內部狀態 ──────────────────────────────
  var _compareList = [];          // 比較清單 (最多 3 人)
  var _athleteTabInited = false;  // 選手分析 tab 是否已初始化
  var _scheduleTabInited = false; // 賽程 tab 是否已初始化
  var _funFactTimer = null;       // 趣味統計計時器
  var _clockTimer = null;         // 時鐘計時器
  var _currentFactIndex = 0;      // 趣味統計索引

  // ─── 工具函式 ──────────────────────────────

  /** 千位分隔格式化 */
  function formatNumber(n) {
    if (n == null) return '0';
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /** 簡易 debounce */
  function debounce(fn, delay) {
    var timer = null;
    return function () {
      var context = this;
      var args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
      }, delay);
    };
  }

  /** 從 athletes 找指定 id 的選手 */
  function findAthlete(id) {
    var list = MOCK_DATA.athletes;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  /** 從 athletes 找指定 rank 的選手 */
  function findAthleteByRank(rank) {
    var list = MOCK_DATA.athletes;
    for (var i = 0; i < list.length; i++) {
      if (list[i].currentRank === rank) return list[i];
    }
    return null;
  }

  /** 排名徽章顏色 (前三名金銀銅) */
  function rankBadgeClass(rank) {
    if (rank === 1) return 'bg-warning text-dark';
    if (rank === 2) return 'bg-secondary';
    if (rank === 3) return 'bg-bronze';
    return 'bg-secondary';
  }

  /** 排名變動圖示 */
  function rankChangeHtml(change) {
    if (change > 0) {
      return '<i class="fas fa-arrow-up text-success"></i> +' + change;
    } else if (change < 0) {
      return '<i class="fas fa-arrow-down text-danger"></i> ' + change;
    }
    return '<i class="fas fa-minus text-secondary"></i> —';
  }

  /** 補零 */
  function pad(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  // ─── 1. 應用初始化 ─────────────────────────

  function init() {
    initKPI();
    initMedalTable();
    initRecordAlerts();
    initDashboardCharts();
    initTicker();
    initFunFacts();
    initTabNavigation();
    initClock();
    initFullscreen();
    initBackToTop();
  }

  // ─── 2. KPI 卡片填充 ────────────────────────

  function initKPI() {
    var comp = MOCK_DATA.competition;
    var athletes = MOCK_DATA.athletes;

    // 進度
    var pct = Math.round((comp.completedEvents / comp.totalEvents) * 100);
    $('#kpi-completed').text(comp.completedEvents);
    $('#kpi-total').text(comp.totalEvents);
    $('#kpi-progress-bar').css('width', pct + '%');
    $('#kpi-progress-bar').closest('.progress').attr('aria-valuenow', pct);
    $('#kpi-progress-bar').parent().next('small').text('已完成 ' + pct + '%');

    // 人數
    var maleCount = 0, femaleCount = 0;
    for (var i = 0; i < athletes.length; i++) {
      if (athletes[i].gender === 'M') maleCount++;
      else femaleCount++;
    }
    $('#kpi-athlete-count').text(comp.totalAthletes + ' 人');
    $('#kpi-male-count').text(maleCount);
    $('#kpi-female-count').text(femaleCount);

    // 領先者
    var leader = findAthleteByRank(1);
    var second = findAthleteByRank(2);
    if (leader) {
      $('#kpi-leader-name').text(leader.name);
      $('#kpi-leader-score').text(formatNumber(leader.cumulativeScore) + ' 分');
      if (second) {
        $('#kpi-lead-gap').text(leader.cumulativeScore - second.cumulativeScore);
      }
    }

    // 目前項目
    $('#kpi-current-event').text(comp.currentEvent.name);

    // 動畫出場
    $('.kpi-card').addClass('animated');
  }

  // ─── 3. 獎牌榜填充 ─────────────────────────

  function initMedalTable() {
    var $tbody = $('#medal-table-body');
    $tbody.empty();

    var data = MOCK_DATA.medalStandings;
    for (var i = 0; i < data.length; i++) {
      var m = data[i];
      var rankHtml;
      if (m.rank === 1) {
        rankHtml = '<span class="badge bg-warning text-dark">' + m.rank + '</span>';
      } else if (m.rank === 2) {
        rankHtml = '<span class="badge" style="background-color:#C0C0C0;color:#333">' + m.rank + '</span>';
      } else if (m.rank === 3) {
        rankHtml = '<span class="badge" style="background-color:#CD7F32;color:#fff">' + m.rank + '</span>';
      } else {
        rankHtml = '<span class="badge bg-secondary">' + m.rank + '</span>';
      }

      var goldText = m.gold > 0 ? m.gold : '—';
      var silverText = m.silver > 0 ? m.silver : '—';
      var bronzeText = m.bronze > 0 ? m.bronze : '—';

      var row = '<tr>' +
        '<td class="text-center">' + rankHtml + '</td>' +
        '<td>' + m.region + '</td>' +
        '<td class="text-center">' + goldText + '</td>' +
        '<td class="text-center">' + silverText + '</td>' +
        '<td class="text-center">' + bronzeText + '</td>' +
        '<td class="text-center fw-bold">' + m.total + '</td>' +
        '</tr>';
      $tbody.append(row);
    }

    // 更新時間
    var now = new Date();
    $('#medal-update-time').text('最後更新：' + pad(now.getHours()) + ':' + pad(now.getMinutes()));
  }

  // ─── 4. 紀錄突破預警 ───────────────────────

  function initRecordAlerts() {
    var $container = $('#record-alert-list');
    $container.empty();

    // 按 breakChance 從高到低排列
    var data = MOCK_DATA.records.slice().sort(function (a, b) {
      return b.breakChance - a.breakChance;
    });

    for (var i = 0; i < data.length; i++) {
      var r = data[i];
      var chance = r.breakChance;

      // 進度條顏色
      var barClass, badgeClass;
      if (chance > 70) {
        barClass = 'bg-danger';
        badgeClass = 'bg-danger';
      } else if (chance >= 30) {
        barClass = 'bg-warning';
        badgeClass = 'bg-warning text-dark';
      } else {
        barClass = 'bg-secondary';
        badgeClass = 'bg-secondary';
      }

      var currentText = r.currentBest.performance + '（' + r.currentBest.holder + '）';
      var meetingText = r.meetingRecord.performance;

      var html = '<div class="record-alert-item mb-3" data-event="' + r.eventId + '">' +
        '<div class="d-flex justify-content-between align-items-center mb-1">' +
          '<strong>' + r.eventName + '</strong>' +
          '<span class="badge ' + badgeClass + '">' + chance + '%</span>' +
        '</div>' +
        '<div class="progress mb-1" style="height: 6px;">' +
          '<div class="progress-bar ' + barClass + '" style="width: ' + chance + '%"' +
          ' role="progressbar" aria-valuenow="' + chance + '" aria-valuemin="0" aria-valuemax="100"></div>' +
        '</div>' +
        '<div class="d-flex justify-content-between">' +
          '<small class="text-muted">目前最佳：' + currentText + '</small>' +
          '<small class="text-muted">大會紀錄：' + meetingText + '</small>' +
        '</div>' +
        '</div>';

      $container.append(html);
    }
  }

  // ─── 5. 戰情看板圖表 ──────────────────────

  function initDashboardCharts() {
    var leader = findAthleteByRank(1);
    var leaderId = leader ? leader.id : MOCK_DATA.athletes[0].id;

    Charts.renderDoughnut('doughnutChart', leaderId);
    Charts.renderBarChart('barChart');
    Charts.renderLineChart('lineChart');
  }

  // ─── 6. 選手列表 ──────────────────────────

  function initAthleteList(filters) {
    filters = filters || {};
    var gender = filters.gender || 'all';
    var category = filters.category || 'all';
    var search = (filters.search || '').trim();
    var sort = filters.sort || 'score';

    var list = MOCK_DATA.athletes.slice();

    // 篩選
    if (gender !== 'all') {
      list = $.grep(list, function (a) { return a.gender === gender; });
    }
    if (category !== 'all') {
      list = $.grep(list, function (a) { return a.category === category; });
    }
    if (search) {
      var kw = search.toLowerCase();
      list = $.grep(list, function (a) {
        return a.name.toLowerCase().indexOf(kw) !== -1;
      });
    }

    // 排序
    if (sort === 'score') {
      list.sort(function (a, b) { return a.currentRank - b.currentRank; });
    } else if (sort === 'name') {
      list.sort(function (a, b) { return a.name.localeCompare(b.name, 'zh-TW'); });
    } else if (sort === 'region') {
      list.sort(function (a, b) { return a.regionName.localeCompare(b.regionName, 'zh-TW'); });
    }

    // 渲染
    var $container = $('#athlete-list');
    $container.empty();

    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var badgeCls = rankBadgeClass(a.currentRank);

      var card = '<div class="athlete-card card mb-2" data-athlete-id="' + a.id + '" role="button" tabindex="0">' +
        '<div class="card-body py-2 px-3">' +
          '<div class="d-flex justify-content-between align-items-center">' +
            '<div class="d-flex align-items-center">' +
              '<span class="badge ' + badgeCls + ' me-2 rank-badge">' + a.currentRank + '</span>' +
              '<div>' +
                '<strong>' + a.name + '</strong>' +
                '<small class="text-muted d-block">' + a.regionName + ' · ' + a.category + '</small>' +
              '</div>' +
            '</div>' +
            '<div class="text-end">' +
              '<span class="fw-bold">' + formatNumber(a.cumulativeScore) + '</span>' +
              '<small class="text-muted d-block">' + rankChangeHtml(a.rankChange) + '</small>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '</div>';
      $container.append(card);
    }

    // 更新計數標籤
    $('#athlete-count-badge').text('共 ' + list.length + ' 人');

    // 綁定點擊事件
    $container.off('click', '.athlete-card').on('click', '.athlete-card', function () {
      var id = $(this).data('athlete-id');
      showAthleteDetail(id);
    });

    // 預設選中第一名
    if (list.length > 0) {
      showAthleteDetail(list[0].id);
    }
  }

  // ─── 7. 顯示選手詳情 ──────────────────────

  function showAthleteDetail(athleteId) {
    var a = findAthlete(athleteId);
    if (!a) return;

    // 標記 active
    $('#athlete-list .athlete-card').removeClass('active');
    $('#athlete-list .athlete-card[data-athlete-id="' + athleteId + '"]').addClass('active');

    // 基本資訊
    var age = 2026 - a.birthYear;
    $('#detail-name').text(a.name);
    $('#detail-region').text(a.regionName);
    $('#detail-category').text(a.category + '（' + age + ' 歲）');
    $('#detail-personal-best').text(formatNumber(a.personalBest) + ' 分');

    // 頭像 — 使用預設圖示
    $('#athlete-avatar').html('<i class="fas fa-user fa-2x text-muted"></i>');

    // 啟用「加入比較」按鈕
    var $btnCompare = $('#btn-add-compare');
    $btnCompare.data('athlete-id', athleteId);
    if (_compareList.indexOf(athleteId) !== -1) {
      $btnCompare.prop('disabled', true).html('<i class="fas fa-check me-1"></i>已加入比較');
    } else if (_compareList.length >= 3) {
      $btnCompare.prop('disabled', true).html('<i class="fas fa-balance-scale me-1"></i>已滿 3 人');
    } else {
      $btnCompare.prop('disabled', false).html('<i class="fas fa-balance-scale me-1"></i>加入比較');
    }

    // 圖表 — 僅在 tab 可見時渲染
    if ($('#athlete-tab').is(':visible')) {
      Charts.renderRadar('radarChart', athleteId);
      Charts.renderHistoryChart('historyChart', athleteId);
    }

    // 成績表格
    var $scoreBody = $('#athlete-scores-body');
    $scoreBody.empty();

    var scores = a.currentScores;
    if (scores && scores.length > 0) {
      for (var i = 0; i < scores.length; i++) {
        var s = scores[i];
        var row = '<tr>' +
          '<td>' + s.eventName + '</td>' +
          '<td class="text-center">' + s.performance + ' ' + s.unit + '</td>' +
          '<td class="text-center">' + formatNumber(s.score) + '</td>' +
          '<td class="text-center">' + s.rank + '</td>' +
          '</tr>';
        $scoreBody.append(row);
      }
      // 累計總分行
      $scoreBody.append(
        '<tr class="table-active fw-bold">' +
        '<td>累計總分</td><td class="text-center">—</td>' +
        '<td class="text-center">' + formatNumber(a.cumulativeScore) + '</td>' +
        '<td class="text-center">第 ' + a.currentRank + ' 名</td>' +
        '</tr>'
      );
    } else {
      $scoreBody.html('<tr><td colspan="4" class="text-center text-muted py-4">尚無成績資料</td></tr>');
    }
  }

  // ─── 8. 篩選器事件 ────────────────────────

  function initFilters() {
    function getFilters() {
      return {
        gender: $('#filter-gender').val(),
        category: $('#filter-category').val(),
        search: $('#search-athlete').val(),
        sort: $('#sort-athlete').val()
      };
    }

    $('#filter-gender, #filter-category').on('change', function () {
      initAthleteList(getFilters());
    });

    $('#search-athlete').on('input', debounce(function () {
      initAthleteList(getFilters());
    }, 300));

    $('#sort-athlete').on('change', function () {
      initAthleteList(getFilters());
    });
  }

  // ─── 9. 選手比較功能 ──────────────────────

  function initCompare() {
    // 「加入比較」按鈕
    $('#btn-add-compare').on('click', function () {
      var id = $(this).data('athlete-id');
      if (!id || _compareList.indexOf(id) !== -1 || _compareList.length >= 3) return;
      _compareList.push(id);
      updateCompareButton(id);
      updateCompareUI();
    });

    // 「清除全部」按鈕
    $('#btn-clear-compare').on('click', function () {
      _compareList = [];
      updateCompareUI();
      // 重設加入比較按鈕
      var currentId = $('#btn-add-compare').data('athlete-id');
      if (currentId) {
        updateCompareButton(currentId);
      }
    });

    // Modal 開啟時渲染圖表
    $('#compare-panel').on('shown.bs.modal', function () {
      if (_compareList.length > 0) {
        Charts.renderCompareRadar('compareRadarChart', _compareList);
      }
    });
  }

  function updateCompareButton(currentId) {
    var $btn = $('#btn-add-compare');
    var id = $btn.data('athlete-id');
    if (_compareList.indexOf(id) !== -1) {
      $btn.prop('disabled', true).html('<i class="fas fa-check me-1"></i>已加入比較');
    } else if (_compareList.length >= 3) {
      $btn.prop('disabled', true).html('<i class="fas fa-balance-scale me-1"></i>已滿 3 人');
    } else {
      $btn.prop('disabled', false).html('<i class="fas fa-balance-scale me-1"></i>加入比較');
    }
  }

  function updateCompareUI() {
    // 標籤區
    var $tags = $('#compare-athletes-tags');
    $tags.empty();

    if (_compareList.length === 0) {
      $tags.html('<span class="text-muted">尚未選擇選手</span>');
    } else {
      for (var i = 0; i < _compareList.length; i++) {
        var a = findAthlete(_compareList[i]);
        if (a) {
          var tag = '<span class="badge bg-primary me-2 mb-1" style="font-size:.9rem;">' +
            a.name +
            ' <button type="button" class="btn-close btn-close-white ms-1" ' +
            'data-remove-id="' + a.id + '" aria-label="移除" style="font-size:.5rem;"></button>' +
            '</span>';
          $tags.append(tag);
        }
      }

      // 如果不滿 3 人顯示提示
      if (_compareList.length < 3) {
        $tags.append('<small class="text-muted ms-2">可再加入 ' + (3 - _compareList.length) + ' 位</small>');
      }
    }

    // 移除標籤事件
    $tags.off('click', '[data-remove-id]').on('click', '[data-remove-id]', function (e) {
      e.stopPropagation();
      var removeId = $(this).data('remove-id');
      _compareList = $.grep(_compareList, function (id) { return id !== removeId; });
      updateCompareUI();
      var currentId = $('#btn-add-compare').data('athlete-id');
      if (currentId) updateCompareButton(currentId);
    });

    // 更新「查看對比」按鈕狀態
    $('#compare-count').text(_compareList.length);
    if (_compareList.length > 0) {
      $('#btn-open-compare').prop('disabled', false);
    } else {
      $('#btn-open-compare').prop('disabled', true);
    }

    // 欄標題
    var dims = ['speed', 'power', 'endurance', 'technique', 'consistency', 'growth'];
    var dimNames = ['速度', '爆發力', '耐力', '技術', '穩定度', '成長性'];
    for (var c = 0; c < 3; c++) {
      var colId = '#compare-col-' + (c + 1);
      if (c < _compareList.length) {
        var athlete = findAthlete(_compareList[c]);
        $(colId).text(athlete ? athlete.name : '選手 ' + (c + 1));
      } else {
        $(colId).text('選手 ' + (c + 1));
      }
    }

    // 維度數值表
    var $tbody = $('#compare-table-body');
    $tbody.empty();
    for (var d = 0; d < dims.length; d++) {
      var row = '<tr><td>' + dimNames[d] + '</td>';
      for (var j = 0; j < 3; j++) {
        if (j < _compareList.length) {
          var ath = findAthlete(_compareList[j]);
          row += '<td class="text-center">' + (ath ? ath.radarProfile[dims[d]] : '—') + '</td>';
        } else {
          row += '<td class="text-center">—</td>';
        }
      }
      row += '</tr>';
      $tbody.append(row);
    }
  }

  // ─── 10. 賽程表 ───────────────────────────

  function initSchedule() {
    var $container = $('#schedule-timeline');
    $container.empty();

    var data = MOCK_DATA.schedule;

    // 按 date 分組
    var grouped = {};
    var dateOrder = [];
    for (var i = 0; i < data.length; i++) {
      var item = data[i];
      if (!grouped[item.date]) {
        grouped[item.date] = [];
        dateOrder.push(item.date);
      }
      grouped[item.date].push(item);
    }

    for (var d = 0; d < dateOrder.length; d++) {
      var date = dateOrder[d];
      var items = grouped[date];
      var dayLabel = d === 0 ? '第一天' : '第二天';
      var dateObj = new Date(date);
      var weekdays = ['日', '一', '二', '三', '四', '五', '六'];
      var dateStr = date.replace(/-/g, '/') + '（' + weekdays[dateObj.getDay()] + '）';

      $container.append(
        '<h5 class="mb-3"><i class="fas fa-sun me-2 text-warning"></i>' +
        dayLabel + ' — ' + dateStr + '</h5>'
      );

      var $timeline = $('<div class="timeline mb-5"></div>');

      for (var j = 0; j < items.length; j++) {
        var ev = items[j];
        var statusBadge, markerClass, detailHtml = '';

        if (ev.status === 'completed') {
          statusBadge = '<span class="badge bg-success mb-1">已完成</span>';
          markerClass = 'bg-success';
          if (ev.winner) {
            detailHtml = '<div class="text-end">' +
              '<small class="text-muted">冠軍</small>' +
              '<div><strong>' + ev.winner + '</strong>' +
              (ev.winnerScore ? ' <span class="text-success">' + formatNumber(ev.winnerScore) + ' 分</span>' : '') +
              '</div></div>';
          }
        } else if (ev.status === 'in-progress') {
          statusBadge = '<span class="badge bg-warning text-dark mb-1">' +
            '<i class="fas fa-circle fa-beat-fade me-1"></i>進行中</span>';
          markerClass = 'bg-warning';
        } else {
          statusBadge = '<span class="badge bg-secondary mb-1">即將開始</span>';
          markerClass = 'bg-secondary';
        }

        var timeStr = ev.startTime + ' ~ ' + ev.endTime;

        var itemHtml = '<div class="timeline-item" data-status="' + ev.status + '">' +
          '<div class="timeline-marker ' + markerClass + '"></div>' +
          '<div class="timeline-content">' +
            '<div class="d-flex justify-content-between align-items-start">' +
              '<div>' + statusBadge +
                '<h6 class="mb-0">' + ev.eventName + '</h6>' +
                '<small class="text-muted">' + timeStr + '</small>' +
              '</div>' +
              (detailHtml || '<div class="text-end"><small class="text-muted">—</small></div>') +
            '</div>' +
          '</div>' +
          '</div>';

        $timeline.append(itemHtml);
      }

      $container.append($timeline);
    }

    // 進行中的事件自動滾動到可見位置
    setTimeout(function () {
      var $inProgress = $container.find('[data-status="in-progress"]').first();
      if ($inProgress.length) {
        $inProgress[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 300);
  }

  // ─── 11. 趣味統計輪播 ─────────────────────

  function initFunFacts() {
    var facts = MOCK_DATA.funFacts;
    if (!facts || facts.length === 0) return;

    var $content = $('#fun-facts-content');
    _currentFactIndex = 0;

    function showFact(index) {
      var fact = facts[index];
      $content.fadeOut(300, function () {
        $content.html(
          '<span class="fun-fact-item">' +
          '<span class="me-2">' + fact.icon + '</span>' +
          '<strong class="me-1">' + fact.title + '：</strong>' +
          fact.text +
          '</span>'
        );
        $content.fadeIn(300);
      });
    }

    showFact(0);

    _funFactTimer = setInterval(function () {
      _currentFactIndex = (_currentFactIndex + 1) % facts.length;
      showFact(_currentFactIndex);
    }, 5000);
  }

  // ─── 12. Tab 導航 ─────────────────────────

  function initTabNavigation() {
    $('[data-tab-target]').on('click', function (e) {
      e.preventDefault();

      // 更新 nav-link active
      $('[data-tab-target]').removeClass('active');
      $(this).addClass('active');

      // 切換 tab-pane
      var target = $(this).data('tab-target');
      $('.tab-pane').removeClass('show active');
      $('#' + target).addClass('show active');

      // 延遲執行以確保 tab 可見
      if (target === 'athlete-tab') {
        if (!_athleteTabInited) {
          _athleteTabInited = true;
          initFilters();
          initCompare();
          initAthleteList();
        } else {
          // 重新渲染當前選手的圖表（因為 canvas 可能尺寸為 0 時渲染過）
          var activeId = $('#athlete-list .athlete-card.active').data('athlete-id');
          if (activeId) {
            setTimeout(function () {
              Charts.renderRadar('radarChart', activeId);
              Charts.renderHistoryChart('historyChart', activeId);
            }, 100);
          }
        }
      }

      if (target === 'schedule-tab' && !_scheduleTabInited) {
        _scheduleTabInited = true;
        setTimeout(function () {
          initSchedule();
        }, 100);
      }
    });
  }

  // ─── 13. 即時時鐘 ─────────────────────────

  function initClock() {
    function updateClock() {
      var now = new Date();
      var str = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
      $('#current-time .time-display').text(str);
    }
    updateClock();
    _clockTimer = setInterval(updateClock, 1000);
  }

  // ─── 14. 全螢幕 ──────────────────────────

  function initFullscreen() {
    $('#btn-fullscreen').on('click', function () {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(function () {});
        $(this).find('i').removeClass('fa-expand').addClass('fa-compress');
      } else {
        document.exitFullscreen();
        $(this).find('i').removeClass('fa-compress').addClass('fa-expand');
      }
    });

    $(document).on('fullscreenchange', function () {
      var $icon = $('#btn-fullscreen i');
      if (document.fullscreenElement) {
        $icon.removeClass('fa-expand').addClass('fa-compress');
      } else {
        $icon.removeClass('fa-compress').addClass('fa-expand');
      }
    });
  }

  // ─── 15. 返回頂部 ─────────────────────────

  function initBackToTop() {
    var $btn = $('#btn-back-to-top');

    $(window).on('scroll', function () {
      if ($(this).scrollTop() > 300) {
        $btn.fadeIn();
      } else {
        $btn.fadeOut();
      }
    });

    $btn.on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 400);
    });
  }

  // ─── 16. 跑馬燈 ──────────────────────────

  function initTicker() {
    var comp = MOCK_DATA.competition;
    var leader = findAthleteByRank(1);
    var messages = [];

    // 比賽進度
    messages.push('🏅 目前已完成 ' + comp.completedEvents + ' / ' + comp.totalEvents + ' 項比賽');

    // 領先者
    if (leader) {
      messages.push('🥇 ' + leader.name + ' 以 ' + formatNumber(leader.cumulativeScore) + ' 分暫居第一');
    }

    // 破紀錄預警
    var records = MOCK_DATA.records;
    for (var i = 0; i < records.length; i++) {
      if (records[i].breakChance >= 30) {
        messages.push('🔥 ' + records[i].eventName + ' 破紀錄機率 ' + records[i].breakChance + '%（' +
          records[i].currentBest.holder + ' ' + records[i].currentBest.performance + '）');
      }
    }

    // 下一項比賽
    messages.push('📢 下一項比賽：' + comp.currentEvent.name);

    // 渲染
    var $ticker = $('#ticker-content');
    $ticker.empty();
    for (var j = 0; j < messages.length; j++) {
      $ticker.append('<span class="ticker-item">' + messages[j] + '</span>');
    }
  }

  // ─── 公開 API ─────────────────────────────

  return {
    init: init,
    initKPI: initKPI,
    initMedalTable: initMedalTable,
    initRecordAlerts: initRecordAlerts,
    initDashboardCharts: initDashboardCharts,
    initAthleteList: initAthleteList,
    showAthleteDetail: showAthleteDetail,
    initFilters: initFilters,
    initCompare: initCompare,
    initSchedule: initSchedule,
    initFunFacts: initFunFacts,
    initTabNavigation: initTabNavigation,
    initClock: initClock,
    initFullscreen: initFullscreen,
    initBackToTop: initBackToTop,
    initTicker: initTicker
  };

})(jQuery);

// ─── DOM Ready 自動啟動 ────────────────────
$(document).ready(function () {
  App.init();
});

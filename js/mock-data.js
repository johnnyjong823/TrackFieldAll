/**
 * 田徑全能看板 — 模擬資料
 * 2026 全國田徑錦標賽 — 全能項目
 *
 * 全域變數 MOCK_DATA 供前端各模組使用
 * 資料情境：第一天下午，已完成前 4 項（男子十項 / 女子七項）
 */
var MOCK_DATA = (function () {

  // ─────────────────────────────────────────
  // 10. IAAF 計分係數表（2001 年版，現行使用）
  // 徑賽公式: score = A × (B - T)^C   （T = 成績秒數）
  // 田賽公式: score = A × (D - B)^C   （D = 成績公分或公尺）
  // ─────────────────────────────────────────
  var scoringParams = {
    decathlon: {
      '100m':    { A: 25.4347,  B: 18,   C: 1.81, type: 'track', unit: '秒' },
      'LJ':     { A: 0.14354,  B: 220,  C: 1.40, type: 'field', unit: '公分' },
      'SP':     { A: 51.39,    B: 1.5,  C: 1.05, type: 'field', unit: '公尺' },
      'HJ':     { A: 0.8465,   B: 75,   C: 1.42, type: 'field', unit: '公分' },
      '400m':   { A: 1.53775,  B: 82,   C: 1.81, type: 'track', unit: '秒' },
      '110mH':  { A: 5.74352,  B: 28.5, C: 1.92, type: 'track', unit: '秒' },
      'DT':     { A: 12.91,    B: 4,    C: 1.1,  type: 'field', unit: '公尺' },
      'PV':     { A: 0.2797,   B: 100,  C: 1.35, type: 'field', unit: '公分' },
      'JT':     { A: 10.14,    B: 7,    C: 1.08, type: 'field', unit: '公尺' },
      '1500m':  { A: 0.03768,  B: 480,  C: 1.85, type: 'track', unit: '秒' }
    },
    heptathlon: {
      '100mH':  { A: 9.23076,  B: 26.7, C: 1.835, type: 'track', unit: '秒' },
      'HJ':     { A: 1.84523,  B: 75,   C: 1.348, type: 'field', unit: '公分' },
      'SP':     { A: 56.0211,  B: 1.5,  C: 1.05,  type: 'field', unit: '公尺' },
      '200m':   { A: 4.99087,  B: 42.5, C: 1.81,  type: 'track', unit: '秒' },
      'LJ':     { A: 0.188807, B: 210,  C: 1.41,  type: 'field', unit: '公分' },
      'JT':     { A: 15.9803,  B: 3.8,  C: 1.04,  type: 'field', unit: '公尺' },
      '800m':   { A: 0.11193,  B: 254,  C: 1.88,  type: 'track', unit: '秒' }
    }
  };

  // ─────────────────────────────────────────
  // 2. 男子十項全能項目列表
  // ─────────────────────────────────────────
  var decathlonEvents = [
    { id: 'DE01', name: '100 公尺',     type: '徑賽', unit: '秒',  order: 1,  day: '第一天', A: 25.4347,  B: 18,   C: 1.81 },
    { id: 'DE02', name: '跳遠',         type: '田賽', unit: '公尺', order: 2,  day: '第一天', A: 0.14354,  B: 220,  C: 1.40 },
    { id: 'DE03', name: '鉛球',         type: '田賽', unit: '公尺', order: 3,  day: '第一天', A: 51.39,    B: 1.5,  C: 1.05 },
    { id: 'DE04', name: '跳高',         type: '田賽', unit: '公尺', order: 4,  day: '第一天', A: 0.8465,   B: 75,   C: 1.42 },
    { id: 'DE05', name: '400 公尺',     type: '徑賽', unit: '秒',  order: 5,  day: '第一天', A: 1.53775,  B: 82,   C: 1.81 },
    { id: 'DE06', name: '110 公尺跨欄', type: '徑賽', unit: '秒',  order: 6,  day: '第二天', A: 5.74352,  B: 28.5, C: 1.92 },
    { id: 'DE07', name: '鐵餅',         type: '田賽', unit: '公尺', order: 7,  day: '第二天', A: 12.91,    B: 4,    C: 1.1  },
    { id: 'DE08', name: '撐竿跳',       type: '田賽', unit: '公尺', order: 8,  day: '第二天', A: 0.2797,   B: 100,  C: 1.35 },
    { id: 'DE09', name: '標槍',         type: '田賽', unit: '公尺', order: 9,  day: '第二天', A: 10.14,    B: 7,    C: 1.08 },
    { id: 'DE10', name: '1500 公尺',    type: '徑賽', unit: '秒',  order: 10, day: '第二天', A: 0.03768,  B: 480,  C: 1.85 }
  ];

  // ─────────────────────────────────────────
  // 3. 女子七項全能項目列表
  // ─────────────────────────────────────────
  var heptathlonEvents = [
    { id: 'HE01', name: '100 公尺跨欄', type: '徑賽', unit: '秒',  order: 1, day: '第一天', A: 9.23076,  B: 26.7, C: 1.835 },
    { id: 'HE02', name: '跳高',         type: '田賽', unit: '公尺', order: 2, day: '第一天', A: 1.84523,  B: 75,   C: 1.348 },
    { id: 'HE03', name: '鉛球',         type: '田賽', unit: '公尺', order: 3, day: '第一天', A: 56.0211,  B: 1.5,  C: 1.05  },
    { id: 'HE04', name: '200 公尺',     type: '徑賽', unit: '秒',  order: 4, day: '第一天', A: 4.99087,  B: 42.5, C: 1.81  },
    { id: 'HE05', name: '跳遠',         type: '田賽', unit: '公尺', order: 5, day: '第二天', A: 0.188807, B: 210,  C: 1.41  },
    { id: 'HE06', name: '標槍',         type: '田賽', unit: '公尺', order: 6, day: '第二天', A: 15.9803,  B: 3.8,  C: 1.04  },
    { id: 'HE07', name: '800 公尺',     type: '徑賽', unit: '秒',  order: 7, day: '第二天', A: 0.11193,  B: 254,  C: 1.88  }
  ];

  // ─────────────────────────────────────────
  // 4. 台灣 22 縣市資料
  // ─────────────────────────────────────────
  var regions = [
    { code: 'TPE', name: '臺北市',   lat: 25.0330, lng: 121.5654, athletes: 8,  maleCount: 5, femaleCount: 3, medals: { gold: 2, silver: 1, bronze: 1 } },
    { code: 'NWT', name: '新北市',   lat: 25.0120, lng: 121.4628, athletes: 7,  maleCount: 4, femaleCount: 3, medals: { gold: 1, silver: 2, bronze: 0 } },
    { code: 'TYN', name: '桃園市',   lat: 24.9936, lng: 121.3010, athletes: 6,  maleCount: 4, femaleCount: 2, medals: { gold: 1, silver: 0, bronze: 2 } },
    { code: 'TXG', name: '臺中市',   lat: 24.1477, lng: 120.6736, athletes: 7,  maleCount: 4, femaleCount: 3, medals: { gold: 1, silver: 1, bronze: 1 } },
    { code: 'TNN', name: '臺南市',   lat: 22.9999, lng: 120.2269, athletes: 6,  maleCount: 4, femaleCount: 2, medals: { gold: 0, silver: 1, bronze: 2 } },
    { code: 'KHH', name: '高雄市',   lat: 22.6273, lng: 120.3014, athletes: 8,  maleCount: 5, femaleCount: 3, medals: { gold: 1, silver: 1, bronze: 1 } },
    { code: 'KEE', name: '基隆市',   lat: 25.1276, lng: 121.7392, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'HSZ', name: '新竹市',   lat: 24.8138, lng: 120.9675, athletes: 2,  maleCount: 1, femaleCount: 1, medals: { gold: 0, silver: 0, bronze: 1 } },
    { code: 'HSH', name: '新竹縣',   lat: 24.8392, lng: 121.0046, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'MIA', name: '苗栗縣',   lat: 24.5602, lng: 120.8214, athletes: 1,  maleCount: 0, femaleCount: 1, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'CHA', name: '彰化縣',   lat: 24.0518, lng: 120.5161, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 1 } },
    { code: 'NAN', name: '南投縣',   lat: 23.9609, lng: 120.9718, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'YUN', name: '雲林縣',   lat: 23.7092, lng: 120.4313, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'CYI', name: '嘉義市',   lat: 23.4801, lng: 120.4491, athletes: 1,  maleCount: 0, femaleCount: 1, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'CYQ', name: '嘉義縣',   lat: 23.4519, lng: 120.2551, athletes: 0,  maleCount: 0, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'PIF', name: '屏東縣',   lat: 22.5519, lng: 120.5487, athletes: 2,  maleCount: 1, femaleCount: 1, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'ILA', name: '宜蘭縣',   lat: 24.7021, lng: 121.7378, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'HUA', name: '花蓮縣',   lat: 23.9910, lng: 121.6116, athletes: 1,  maleCount: 1, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'TTT', name: '臺東縣',   lat: 22.7583, lng: 121.1444, athletes: 1,  maleCount: 0, femaleCount: 1, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'PEN', name: '澎湖縣',   lat: 23.5711, lng: 119.5793, athletes: 0,  maleCount: 0, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'KIN', name: '金門縣',   lat: 24.4493, lng: 118.3767, athletes: 0,  maleCount: 0, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } },
    { code: 'LIE', name: '連江縣',   lat: 26.1505, lng: 119.9289, athletes: 0,  maleCount: 0, femaleCount: 0, medals: { gold: 0, silver: 0, bronze: 0 } }
  ];

  // ─────────────────────────────────────────
  // 5. 選手資料 — 男子十項全能 18 位 + 女子七項全能 12 位
  //    前 4 項已完成（男：100m/跳遠/鉛球/跳高，女：100mH/跳高/鉛球/200m）
  //    選手類型：速度型(S)、力量型(P)、全能型(A)、耐力型(E)、技術型(T)
  // ─────────────────────────────────────────
  var athletes = [

    // ── 男子十項全能 ──────────────────────────

    // #1 速度型 — 短跑優異、跳遠出色、投擲普通
    {
      id: 'A001', name: '林柏宏', region: 'TPE', regionName: '臺北市',
      gender: 'M', birthYear: 2000, category: '十項全能',
      photoUrl: '/images/athletes/A001.jpg', bib: '001',
      personalBest: 8126,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 10.62, unit: '秒',  score: 948, wind: 1.3, rank: 1 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 7.45,  unit: '公尺', score: 920, wind: 0.8, rank: 1 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 12.30, unit: '公尺', score: 623, wind: null, rank: 11 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.91,  unit: '公尺', score: 726, wind: null, rank: 8 }
      ],
      cumulativeScore: 3217,
      currentRank: 1,
      rankChange: 0,
      radarProfile: { speed: 95, power: 58, endurance: 62, technique: 65, consistency: 78, growth: 72 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7856, rank: 2,
          events: [
            { eventName: '100 公尺', performance: 10.78, score: 900 },
            { eventName: '跳遠', performance: 7.32, score: 888 },
            { eventName: '鉛球', performance: 12.10, score: 610 },
            { eventName: '跳高', performance: 1.88, score: 703 },
            { eventName: '400 公尺', performance: 48.55, score: 838 },
            { eventName: '110 公尺跨欄', performance: 14.68, score: 820 },
            { eventName: '鐵餅', performance: 37.20, score: 595 },
            { eventName: '撐竿跳', performance: 4.40, score: 720 },
            { eventName: '標槍', performance: 55.80, score: 625 },
            { eventName: '1500 公尺', performance: 271.5, score: 657 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 8126, rank: 1,
          events: [
            { eventName: '100 公尺', performance: 10.65, score: 941 },
            { eventName: '跳遠', performance: 7.50, score: 932 },
            { eventName: '鉛球', performance: 12.50, score: 636 },
            { eventName: '跳高', performance: 1.93, score: 742 },
            { eventName: '400 公尺', performance: 48.12, score: 857 },
            { eventName: '110 公尺跨欄', performance: 14.52, score: 840 },
            { eventName: '鐵餅', performance: 38.50, score: 618 },
            { eventName: '撐竿跳', performance: 4.50, score: 742 },
            { eventName: '標槍', performance: 57.30, score: 642 },
            { eventName: '1500 公尺', performance: 268.0, score: 676 }
          ]
        }
      ]
    },

    // #2 全能型 — 各項平衡
    {
      id: 'A002', name: '陳冠宇', region: 'NWT', regionName: '新北市',
      gender: 'M', birthYear: 1999, category: '十項全能',
      photoUrl: '/images/athletes/A002.jpg', bib: '002',
      personalBest: 7892,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.05, unit: '秒',  score: 839, wind: 1.3, rank: 5 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 7.00,  unit: '公尺', score: 808, wind: 0.5, rank: 5 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 13.50, unit: '公尺', score: 699, wind: null, rank: 5 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.95,  unit: '公尺', score: 759, wind: null, rank: 5 }
      ],
      cumulativeScore: 3105,
      currentRank: 2,
      rankChange: 1,
      radarProfile: { speed: 76, power: 72, endurance: 74, technique: 75, consistency: 85, growth: 68 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7650, rank: 4,
          events: [
            { eventName: '100 公尺', performance: 11.12, score: 822 },
            { eventName: '跳遠', performance: 6.88, score: 778 },
            { eventName: '鉛球', performance: 13.20, score: 680 },
            { eventName: '跳高', performance: 1.93, score: 742 },
            { eventName: '400 公尺', performance: 49.20, score: 810 },
            { eventName: '110 公尺跨欄', performance: 15.02, score: 778 },
            { eventName: '鐵餅', performance: 40.50, score: 653 },
            { eventName: '撐竿跳', performance: 4.30, score: 698 },
            { eventName: '標槍', performance: 58.20, score: 653 },
            { eventName: '1500 公尺', performance: 265.0, score: 693 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7892, rank: 3,
          events: [
            { eventName: '100 公尺', performance: 11.08, score: 830 },
            { eventName: '跳遠', performance: 6.95, score: 796 },
            { eventName: '鉛球', performance: 13.40, score: 693 },
            { eventName: '跳高', performance: 1.96, score: 767 },
            { eventName: '400 公尺', performance: 48.80, score: 827 },
            { eventName: '110 公尺跨欄', performance: 14.85, score: 800 },
            { eventName: '鐵餅', performance: 41.80, score: 675 },
            { eventName: '撐竿跳', performance: 4.50, score: 742 },
            { eventName: '標槍', performance: 59.50, score: 668 },
            { eventName: '1500 公尺', performance: 262.0, score: 710 }
          ]
        }
      ]
    },

    // #3 全能型
    {
      id: 'A003', name: '張家豪', region: 'TYN', regionName: '桃園市',
      gender: 'M', birthYear: 2001, category: '十項全能',
      photoUrl: '/images/athletes/A003.jpg', bib: '003',
      personalBest: 7780,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.12, unit: '秒',  score: 822, wind: 1.3, rank: 7 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.85,  unit: '公尺', score: 770, wind: 1.0, rank: 8 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 13.80, unit: '公尺', score: 718, wind: null, rank: 4 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.98,  unit: '公尺', score: 783, wind: null, rank: 3 }
      ],
      cumulativeScore: 3093,
      currentRank: 3,
      rankChange: 2,
      radarProfile: { speed: 72, power: 74, endurance: 70, technique: 73, consistency: 80, growth: 82 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7520, rank: 5,
          events: [
            { eventName: '100 公尺', performance: 11.22, score: 798 },
            { eventName: '跳遠', performance: 6.72, score: 737 },
            { eventName: '鉛球', performance: 13.50, score: 699 },
            { eventName: '跳高', performance: 1.95, score: 759 },
            { eventName: '400 公尺', performance: 49.80, score: 786 },
            { eventName: '110 公尺跨欄', performance: 15.15, score: 762 },
            { eventName: '鐵餅', performance: 42.00, score: 679 },
            { eventName: '撐竿跳', performance: 4.20, score: 676 },
            { eventName: '標槍', performance: 56.80, score: 636 },
            { eventName: '1500 公尺', performance: 270.0, score: 665 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7780, rank: 4,
          events: [
            { eventName: '100 公尺', performance: 11.15, score: 815 },
            { eventName: '跳遠', performance: 6.80, score: 758 },
            { eventName: '鉛球', performance: 13.70, score: 712 },
            { eventName: '跳高', performance: 1.97, score: 775 },
            { eventName: '400 公尺', performance: 49.30, score: 806 },
            { eventName: '110 公尺跨欄', performance: 14.98, score: 783 },
            { eventName: '鐵餅', performance: 43.50, score: 705 },
            { eventName: '撐竿跳', performance: 4.40, score: 720 },
            { eventName: '標槍', performance: 58.00, score: 650 },
            { eventName: '1500 公尺', performance: 266.0, score: 688 }
          ]
        }
      ]
    },

    // #4 力量型 — 投擲強、跳高好，短跑普通
    {
      id: 'A004', name: '王志偉', region: 'TXG', regionName: '臺中市',
      gender: 'M', birthYear: 1998, category: '十項全能',
      photoUrl: '/images/athletes/A004.jpg', bib: '004',
      personalBest: 7950,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.42, unit: '秒',  score: 750, wind: 1.3, rank: 14 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.55,  unit: '公尺', score: 695, wind: 0.3, rank: 14 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 15.80, unit: '公尺', score: 845, wind: null, rank: 1 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.97,  unit: '公尺', score: 775, wind: null, rank: 4 }
      ],
      cumulativeScore: 3065,
      currentRank: 4,
      rankChange: 3,
      radarProfile: { speed: 55, power: 93, endurance: 58, technique: 68, consistency: 82, growth: 60 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7812, rank: 3,
          events: [
            { eventName: '100 公尺', performance: 11.50, score: 733 },
            { eventName: '跳遠', performance: 6.40, score: 661 },
            { eventName: '鉛球', performance: 15.50, score: 826 },
            { eventName: '跳高', performance: 1.95, score: 759 },
            { eventName: '400 公尺', performance: 50.80, score: 745 },
            { eventName: '110 公尺跨欄', performance: 15.30, score: 744 },
            { eventName: '鐵餅', performance: 48.50, score: 810 },
            { eventName: '撐竿跳', performance: 4.50, score: 742 },
            { eventName: '標槍', performance: 65.20, score: 754 },
            { eventName: '1500 公尺', performance: 280.0, score: 595 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7950, rank: 2,
          events: [
            { eventName: '100 公尺', performance: 11.45, score: 743 },
            { eventName: '跳遠', performance: 6.50, score: 684 },
            { eventName: '鉛球', performance: 16.00, score: 858 },
            { eventName: '跳高', performance: 1.98, score: 783 },
            { eventName: '400 公尺', performance: 50.50, score: 757 },
            { eventName: '110 公尺跨欄', performance: 15.20, score: 756 },
            { eventName: '鐵餅', performance: 49.80, score: 833 },
            { eventName: '撐竿跳', performance: 4.60, score: 764 },
            { eventName: '標槍', performance: 66.50, score: 770 },
            { eventName: '1500 公尺', performance: 278.0, score: 609 }
          ]
        }
      ]
    },

    // #5 全能型
    {
      id: 'A005', name: '許嘉峻', region: 'TNN', regionName: '臺南市',
      gender: 'M', birthYear: 2000, category: '十項全能',
      photoUrl: '/images/athletes/A005.jpg', bib: '005',
      personalBest: 7685,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.08, unit: '秒',  score: 830, wind: 1.3, rank: 6 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.92,  unit: '公尺', score: 788, wind: 0.6, rank: 6 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 13.20, unit: '公尺', score: 680, wind: null, rank: 7 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.96,  unit: '公尺', score: 767, wind: null, rank: 5 }
      ],
      cumulativeScore: 3065,
      currentRank: 5,
      rankChange: -1,
      radarProfile: { speed: 78, power: 68, endurance: 73, technique: 70, consistency: 76, growth: 75 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7480, rank: 6,
          events: [
            { eventName: '100 公尺', performance: 11.15, score: 815 },
            { eventName: '跳遠', performance: 6.82, score: 764 },
            { eventName: '鉛球', performance: 13.00, score: 667 },
            { eventName: '跳高', performance: 1.92, score: 734 },
            { eventName: '400 公尺', performance: 49.50, score: 798 },
            { eventName: '110 公尺跨欄', performance: 15.10, score: 768 },
            { eventName: '鐵餅', performance: 39.80, score: 641 },
            { eventName: '撐竿跳', performance: 4.30, score: 698 },
            { eventName: '標槍', performance: 57.00, score: 639 },
            { eventName: '1500 公尺', performance: 268.0, score: 676 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7685, rank: 5,
          events: [
            { eventName: '100 公尺', performance: 11.10, score: 825 },
            { eventName: '跳遠', performance: 6.90, score: 783 },
            { eventName: '鉛球', performance: 13.30, score: 686 },
            { eventName: '跳高', performance: 1.95, score: 759 },
            { eventName: '400 公尺', performance: 49.00, score: 818 },
            { eventName: '110 公尺跨欄', performance: 14.90, score: 794 },
            { eventName: '鐵餅', performance: 41.00, score: 662 },
            { eventName: '撐竿跳', performance: 4.40, score: 720 },
            { eventName: '標槍', performance: 58.50, score: 656 },
            { eventName: '1500 公尺', performance: 265.0, score: 693 }
          ]
        }
      ]
    },

    // #6 速度型
    {
      id: 'A006', name: '黃柏翰', region: 'KHH', regionName: '高雄市',
      gender: 'M', birthYear: 2001, category: '十項全能',
      photoUrl: '/images/athletes/A006.jpg', bib: '006',
      personalBest: 7820,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 10.78, unit: '秒',  score: 900, wind: 1.3, rank: 2 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 7.32,  unit: '公尺', score: 888, wind: 1.1, rank: 2 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 11.80, unit: '公尺', score: 591, wind: null, rank: 14 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.88,  unit: '公尺', score: 703, wind: null, rank: 10 }
      ],
      cumulativeScore: 3082,
      currentRank: 6,
      rankChange: -3,
      radarProfile: { speed: 92, power: 52, endurance: 65, technique: 68, consistency: 74, growth: 80 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7620, rank: 5,
          events: [
            { eventName: '100 公尺', performance: 10.85, score: 883 },
            { eventName: '跳遠', performance: 7.28, score: 879 },
            { eventName: '鉛球', performance: 11.50, score: 572 },
            { eventName: '跳高', performance: 1.85, score: 680 },
            { eventName: '400 公尺', performance: 48.80, score: 827 },
            { eventName: '110 公尺跨欄', performance: 14.60, score: 830 },
            { eventName: '鐵餅', performance: 35.80, score: 570 },
            { eventName: '撐竿跳', performance: 4.20, score: 676 },
            { eventName: '標槍', performance: 52.00, score: 580 },
            { eventName: '1500 公尺', performance: 270.0, score: 665 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7820, rank: 3,
          events: [
            { eventName: '100 公尺', performance: 10.80, score: 895 },
            { eventName: '跳遠', performance: 7.35, score: 895 },
            { eventName: '鉛球', performance: 11.90, score: 597 },
            { eventName: '跳高', performance: 1.90, score: 718 },
            { eventName: '400 公尺', performance: 48.30, score: 849 },
            { eventName: '110 公尺跨欄', performance: 14.45, score: 849 },
            { eventName: '鐵餅', performance: 36.50, score: 582 },
            { eventName: '撐竿跳', performance: 4.30, score: 698 },
            { eventName: '標槍', performance: 54.00, score: 603 },
            { eventName: '1500 公尺', performance: 267.0, score: 682 }
          ]
        }
      ]
    },

    // #7 全能型
    {
      id: 'A007', name: '劉建宏', region: 'TPE', regionName: '臺北市',
      gender: 'M', birthYear: 2002, category: '十項全能',
      photoUrl: '/images/athletes/A007.jpg', bib: '007',
      personalBest: 7560,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.15, unit: '秒',  score: 815, wind: 1.3, rank: 8 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.78,  unit: '公尺', score: 752, wind: 0.4, rank: 9 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 14.00, unit: '公尺', score: 732, wind: null, rank: 3 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.94,  unit: '公尺', score: 750, wind: null, rank: 6 }
      ],
      cumulativeScore: 3049,
      currentRank: 7,
      rankChange: 1,
      radarProfile: { speed: 70, power: 70, endurance: 72, technique: 74, consistency: 78, growth: 85 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7280, rank: 8,
          events: [
            { eventName: '100 公尺', performance: 11.25, score: 796 },
            { eventName: '跳遠', performance: 6.65, score: 720 },
            { eventName: '鉛球', performance: 13.60, score: 705 },
            { eventName: '跳高', performance: 1.90, score: 718 },
            { eventName: '400 公尺', performance: 50.00, score: 778 },
            { eventName: '110 公尺跨欄', performance: 15.28, score: 746 },
            { eventName: '鐵餅', performance: 39.00, score: 627 },
            { eventName: '撐竿跳', performance: 4.10, score: 654 },
            { eventName: '標槍', performance: 55.00, score: 616 },
            { eventName: '1500 公尺', performance: 272.0, score: 651 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7560, rank: 6,
          events: [
            { eventName: '100 公尺', performance: 11.18, score: 808 },
            { eventName: '跳遠', performance: 6.75, score: 745 },
            { eventName: '鉛球', performance: 13.90, score: 726 },
            { eventName: '跳高', performance: 1.93, score: 742 },
            { eventName: '400 公尺', performance: 49.60, score: 794 },
            { eventName: '110 公尺跨欄', performance: 15.05, score: 775 },
            { eventName: '鐵餅', performance: 40.80, score: 658 },
            { eventName: '撐竿跳', performance: 4.30, score: 698 },
            { eventName: '標槍', performance: 56.50, score: 633 },
            { eventName: '1500 公尺', performance: 269.0, score: 670 }
          ]
        }
      ]
    },

    // #8 耐力型 — 400m/1500m 有優勢
    {
      id: 'A008', name: '吳承翰', region: 'NWT', regionName: '新北市',
      gender: 'M', birthYear: 2000, category: '十項全能',
      photoUrl: '/images/athletes/A008.jpg', bib: '008',
      personalBest: 7350,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.35, unit: '秒',  score: 766, wind: 1.3, rank: 12 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.65,  unit: '公尺', score: 720, wind: 0.2, rank: 11 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 12.80, unit: '公尺', score: 655, wind: null, rank: 8 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.88,  unit: '公尺', score: 703, wind: null, rank: 10 }
      ],
      cumulativeScore: 2844,
      currentRank: 8,
      rankChange: 0,
      radarProfile: { speed: 60, power: 55, endurance: 90, technique: 62, consistency: 80, growth: 65 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7180, rank: 10,
          events: [
            { eventName: '100 公尺', performance: 11.42, score: 750 },
            { eventName: '跳遠', performance: 6.55, score: 695 },
            { eventName: '鉛球', performance: 12.50, score: 636 },
            { eventName: '跳高', performance: 1.85, score: 680 },
            { eventName: '400 公尺', performance: 47.80, score: 870 },
            { eventName: '110 公尺跨欄', performance: 15.50, score: 720 },
            { eventName: '鐵餅', performance: 36.00, score: 573 },
            { eventName: '撐竿跳', performance: 4.00, score: 632 },
            { eventName: '標槍', performance: 52.50, score: 586 },
            { eventName: '1500 公尺', performance: 255.0, score: 762 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7350, rank: 8,
          events: [
            { eventName: '100 公尺', performance: 11.38, score: 759 },
            { eventName: '跳遠', performance: 6.60, score: 708 },
            { eventName: '鉛球', performance: 12.70, score: 649 },
            { eventName: '跳高', performance: 1.87, score: 695 },
            { eventName: '400 公尺', performance: 47.50, score: 883 },
            { eventName: '110 公尺跨欄', performance: 15.40, score: 732 },
            { eventName: '鐵餅', performance: 37.00, score: 592 },
            { eventName: '撐竿跳', performance: 4.10, score: 654 },
            { eventName: '標槍', performance: 53.80, score: 601 },
            { eventName: '1500 公尺', performance: 252.0, score: 784 }
          ]
        }
      ]
    },

    // #9 力量型
    {
      id: 'A009', name: '李元皓', region: 'TXG', regionName: '臺中市',
      gender: 'M', birthYear: 1999, category: '十項全能',
      photoUrl: '/images/athletes/A009.jpg', bib: '009',
      personalBest: 7720,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.55, unit: '秒',  score: 720, wind: 1.3, rank: 16 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.38,  unit: '公尺', score: 656, wind: -0.2, rank: 16 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 16.20, unit: '公尺', score: 871, wind: null, rank: 1 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.95,  unit: '公尺', score: 759, wind: null, rank: 5 }
      ],
      cumulativeScore: 3006,
      currentRank: 9,
      rankChange: 4,
      radarProfile: { speed: 48, power: 96, endurance: 50, technique: 60, consistency: 78, growth: 55 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7580, rank: 4,
          events: [
            { eventName: '100 公尺', performance: 11.60, score: 708 },
            { eventName: '跳遠', performance: 6.30, score: 637 },
            { eventName: '鉛球', performance: 16.00, score: 858 },
            { eventName: '跳高', performance: 1.93, score: 742 },
            { eventName: '400 公尺', performance: 51.20, score: 729 },
            { eventName: '110 公尺跨欄', performance: 15.80, score: 686 },
            { eventName: '鐵餅', performance: 50.00, score: 836 },
            { eventName: '撐竿跳', performance: 4.30, score: 698 },
            { eventName: '標槍', performance: 67.00, score: 777 },
            { eventName: '1500 公尺', performance: 285.0, score: 560 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7720, rank: 4,
          events: [
            { eventName: '100 公尺', performance: 11.58, score: 713 },
            { eventName: '跳遠', performance: 6.35, score: 649 },
            { eventName: '鉛球', performance: 16.30, score: 878 },
            { eventName: '跳高', performance: 1.96, score: 767 },
            { eventName: '400 公尺', performance: 50.90, score: 741 },
            { eventName: '110 公尺跨欄', performance: 15.60, score: 709 },
            { eventName: '鐵餅', performance: 51.20, score: 858 },
            { eventName: '撐竿跳', performance: 4.40, score: 720 },
            { eventName: '標槍', performance: 68.00, score: 790 },
            { eventName: '1500 公尺', performance: 283.0, score: 574 }
          ]
        }
      ]
    },

    // #10 全能型
    {
      id: 'A010', name: '蔡文恩', region: 'KHH', regionName: '高雄市',
      gender: 'M', birthYear: 2002, category: '十項全能',
      photoUrl: '/images/athletes/A010.jpg', bib: '010',
      personalBest: 7480,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.20, unit: '秒',  score: 803, wind: 1.3, rank: 9 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.90,  unit: '公尺', score: 783, wind: 0.9, rank: 7 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 13.60, unit: '公尺', score: 705, wind: null, rank: 6 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.90,  unit: '公尺', score: 718, wind: null, rank: 9 }
      ],
      cumulativeScore: 3009,
      currentRank: 10,
      rankChange: -2,
      radarProfile: { speed: 73, power: 66, endurance: 68, technique: 70, consistency: 72, growth: 88 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7150, rank: 11,
          events: [
            { eventName: '100 公尺', performance: 11.32, score: 773 },
            { eventName: '跳遠', performance: 6.75, score: 745 },
            { eventName: '鉛球', performance: 13.20, score: 680 },
            { eventName: '跳高', performance: 1.88, score: 703 },
            { eventName: '400 公尺', performance: 50.20, score: 770 },
            { eventName: '110 公尺跨欄', performance: 15.35, score: 738 },
            { eventName: '鐵餅', performance: 38.50, score: 618 },
            { eventName: '撐竿跳', performance: 4.00, score: 632 },
            { eventName: '標槍', performance: 54.50, score: 609 },
            { eventName: '1500 公尺', performance: 273.0, score: 644 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7480, rank: 7,
          events: [
            { eventName: '100 公尺', performance: 11.22, score: 798 },
            { eventName: '跳遠', performance: 6.85, score: 770 },
            { eventName: '鉛球', performance: 13.50, score: 699 },
            { eventName: '跳高', performance: 1.90, score: 718 },
            { eventName: '400 公尺', performance: 49.80, score: 786 },
            { eventName: '110 公尺跨欄', performance: 15.10, score: 768 },
            { eventName: '鐵餅', performance: 40.00, score: 645 },
            { eventName: '撐竿跳', performance: 4.20, score: 676 },
            { eventName: '標槍', performance: 56.00, score: 628 },
            { eventName: '1500 公尺', performance: 270.0, score: 665 }
          ]
        }
      ]
    },

    // #11 速度型
    {
      id: 'A011', name: '鄭凱文', region: 'TYN', regionName: '桃園市',
      gender: 'M', birthYear: 2003, category: '十項全能',
      photoUrl: '/images/athletes/A011.jpg', bib: '011',
      personalBest: 7380,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 10.95, unit: '秒',  score: 862, wind: 1.3, rank: 3 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 7.15,  unit: '公尺', score: 845, wind: 1.5, rank: 3 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 12.10, unit: '公尺', score: 610, wind: null, rank: 12 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.93,  unit: '公尺', score: 742, wind: null, rank: 7 }
      ],
      cumulativeScore: 3059,
      currentRank: 11,
      rankChange: -4,
      radarProfile: { speed: 88, power: 50, endurance: 60, technique: 62, consistency: 65, growth: 90 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 6980, rank: 14,
          events: [
            { eventName: '100 公尺', performance: 11.05, score: 839 },
            { eventName: '跳遠', performance: 7.00, score: 808 },
            { eventName: '鉛球', performance: 11.80, score: 591 },
            { eventName: '跳高', performance: 1.88, score: 703 },
            { eventName: '400 公尺', performance: 49.80, score: 786 },
            { eventName: '110 公尺跨欄', performance: 14.80, score: 806 },
            { eventName: '鐵餅', performance: 34.50, score: 547 },
            { eventName: '撐竿跳', performance: 3.90, score: 610 },
            { eventName: '標槍', performance: 50.00, score: 556 },
            { eventName: '1500 公尺', performance: 275.0, score: 630 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7380, rank: 9,
          events: [
            { eventName: '100 公尺', performance: 10.98, score: 855 },
            { eventName: '跳遠', performance: 7.10, score: 833 },
            { eventName: '鉛球', performance: 12.00, score: 604 },
            { eventName: '跳高', performance: 1.91, score: 726 },
            { eventName: '400 公尺', performance: 49.20, score: 810 },
            { eventName: '110 公尺跨欄', performance: 14.65, score: 824 },
            { eventName: '鐵餅', performance: 35.50, score: 565 },
            { eventName: '撐竿跳', performance: 4.10, score: 654 },
            { eventName: '標槍', performance: 52.50, score: 586 },
            { eventName: '1500 公尺', performance: 272.0, score: 651 }
          ]
        }
      ]
    },

    // #12 全能型
    {
      id: 'A012', name: '楊旻叡', region: 'TNN', regionName: '臺南市',
      gender: 'M', birthYear: 2001, category: '十項全能',
      photoUrl: '/images/athletes/A012.jpg', bib: '012',
      personalBest: 7420,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.25, unit: '秒',  score: 791, wind: 1.3, rank: 10 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.72,  unit: '公尺', score: 737, wind: 0.7, rank: 10 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 13.40, unit: '公尺', score: 693, wind: null, rank: 6 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.93,  unit: '公尺', score: 742, wind: null, rank: 7 }
      ],
      cumulativeScore: 2963,
      currentRank: 12,
      rankChange: 0,
      radarProfile: { speed: 68, power: 67, endurance: 70, technique: 72, consistency: 82, growth: 70 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7250, rank: 9,
          events: [
            { eventName: '100 公尺', performance: 11.30, score: 779 },
            { eventName: '跳遠', performance: 6.62, score: 713 },
            { eventName: '鉛球', performance: 13.10, score: 674 },
            { eventName: '跳高', performance: 1.90, score: 718 },
            { eventName: '400 公尺', performance: 50.30, score: 766 },
            { eventName: '110 公尺跨欄', performance: 15.20, score: 756 },
            { eventName: '鐵餅', performance: 40.20, score: 648 },
            { eventName: '撐竿跳', performance: 4.20, score: 676 },
            { eventName: '標槍', performance: 56.50, score: 633 },
            { eventName: '1500 公尺', performance: 270.0, score: 665 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7420, rank: 8,
          events: [
            { eventName: '100 公尺', performance: 11.28, score: 785 },
            { eventName: '跳遠', performance: 6.68, score: 727 },
            { eventName: '鉛球', performance: 13.30, score: 686 },
            { eventName: '跳高', performance: 1.92, score: 734 },
            { eventName: '400 公尺', performance: 50.00, score: 778 },
            { eventName: '110 公尺跨欄', performance: 15.12, score: 766 },
            { eventName: '鐵餅', performance: 41.50, score: 670 },
            { eventName: '撐竿跳', performance: 4.30, score: 698 },
            { eventName: '標槍', performance: 57.80, score: 648 },
            { eventName: '1500 公尺', performance: 268.0, score: 676 }
          ]
        }
      ]
    },

    // #13 技術型 — 跨欄/撐竿跳強
    {
      id: 'A013', name: '趙宇翔', region: 'HSZ', regionName: '新竹市',
      gender: 'M', birthYear: 2002, category: '十項全能',
      photoUrl: '/images/athletes/A013.jpg', bib: '013',
      personalBest: 7280,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.40, unit: '秒',  score: 754, wind: 1.3, rank: 13 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.48,  unit: '公尺', score: 679, wind: 0.1, rank: 13 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 12.50, unit: '公尺', score: 636, wind: null, rank: 10 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.90,  unit: '公尺', score: 718, wind: null, rank: 9 }
      ],
      cumulativeScore: 2787,
      currentRank: 13,
      rankChange: 0,
      radarProfile: { speed: 58, power: 55, endurance: 62, technique: 88, consistency: 75, growth: 72 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 7050, rank: 12,
          events: [
            { eventName: '100 公尺', performance: 11.48, score: 735 },
            { eventName: '跳遠', performance: 6.40, score: 661 },
            { eventName: '鉛球', performance: 12.20, score: 617 },
            { eventName: '跳高', performance: 1.88, score: 703 },
            { eventName: '400 公尺', performance: 50.50, score: 757 },
            { eventName: '110 公尺跨欄', performance: 14.35, score: 862 },
            { eventName: '鐵餅', performance: 37.50, score: 600 },
            { eventName: '撐竿跳', performance: 4.70, score: 786 },
            { eventName: '標槍', performance: 53.00, score: 592 },
            { eventName: '1500 公尺', performance: 275.0, score: 630 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7280, rank: 10,
          events: [
            { eventName: '100 公尺', performance: 11.42, score: 750 },
            { eventName: '跳遠', performance: 6.45, score: 672 },
            { eventName: '鉛球', performance: 12.40, score: 630 },
            { eventName: '跳高', performance: 1.90, score: 718 },
            { eventName: '400 公尺', performance: 50.20, score: 770 },
            { eventName: '110 公尺跨欄', performance: 14.20, score: 880 },
            { eventName: '鐵餅', performance: 38.00, score: 609 },
            { eventName: '撐竿跳', performance: 4.80, score: 808 },
            { eventName: '標槍', performance: 54.20, score: 605 },
            { eventName: '1500 公尺', performance: 273.0, score: 644 }
          ]
        }
      ]
    },

    // #14 力量型
    {
      id: 'A014', name: '何宗翰', region: 'CHA', regionName: '彰化縣',
      gender: 'M', birthYear: 2000, category: '十項全能',
      photoUrl: '/images/athletes/A014.jpg', bib: '014',
      personalBest: 7150,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.68, unit: '秒',  score: 690, wind: 1.3, rank: 17 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.25,  unit: '公尺', score: 626, wind: -0.5, rank: 17 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 15.30, unit: '公尺', score: 813, wind: null, rank: 2 },
        { eventId: 'DE04', eventName: '跳高',      performance: 2.00,  unit: '公尺', score: 800, wind: null, rank: 2 }
      ],
      cumulativeScore: 2929,
      currentRank: 14,
      rankChange: 5,
      radarProfile: { speed: 45, power: 90, endurance: 48, technique: 58, consistency: 72, growth: 62 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 6920, rank: 15,
          events: [
            { eventName: '100 公尺', performance: 11.75, score: 674 },
            { eventName: '跳遠', performance: 6.15, score: 603 },
            { eventName: '鉛球', performance: 15.00, score: 794 },
            { eventName: '跳高', performance: 1.97, score: 775 },
            { eventName: '400 公尺', performance: 52.00, score: 696 },
            { eventName: '110 公尺跨欄', performance: 16.00, score: 664 },
            { eventName: '鐵餅', performance: 46.00, score: 766 },
            { eventName: '撐竿跳', performance: 4.00, score: 632 },
            { eventName: '標槍', performance: 62.00, score: 714 },
            { eventName: '1500 公尺', performance: 290.0, score: 525 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7150, rank: 11,
          events: [
            { eventName: '100 公尺', performance: 11.70, score: 685 },
            { eventName: '跳遠', performance: 6.20, score: 615 },
            { eventName: '鉛球', performance: 15.20, score: 807 },
            { eventName: '跳高', performance: 1.98, score: 783 },
            { eventName: '400 公尺', performance: 51.50, score: 717 },
            { eventName: '110 公尺跨欄', performance: 15.85, score: 680 },
            { eventName: '鐵餅', performance: 47.50, score: 792 },
            { eventName: '撐竿跳', performance: 4.10, score: 654 },
            { eventName: '標槍', performance: 63.50, score: 733 },
            { eventName: '1500 公尺', performance: 288.0, score: 539 }
          ]
        }
      ]
    },

    // #15 速度型 — 最年輕選手
    {
      id: 'A015', name: '周俊廷', region: 'PIF', regionName: '屏東縣',
      gender: 'M', birthYear: 2006, category: '十項全能',
      photoUrl: '/images/athletes/A015.jpg', bib: '015',
      personalBest: 6820,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 10.88, unit: '秒',  score: 879, wind: 1.3, rank: 4 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 7.28,  unit: '公尺', score: 879, wind: 1.2, rank: 4 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 11.50, unit: '公尺', score: 572, wind: null, rank: 16 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.85,  unit: '公尺', score: 680, wind: null, rank: 13 }
      ],
      cumulativeScore: 3010,
      currentRank: 15,
      rankChange: -5,
      radarProfile: { speed: 90, power: 42, endurance: 55, technique: 52, consistency: 58, growth: 95 },
      historicalData: [
        { year: 2024, competition: '2024 全國中等學校運動會', totalScore: 6350, rank: 3,
          events: [
            { eventName: '100 公尺', performance: 11.05, score: 839 },
            { eventName: '跳遠', performance: 7.00, score: 808 },
            { eventName: '鉛球', performance: 10.80, score: 528 },
            { eventName: '跳高', performance: 1.80, score: 641 },
            { eventName: '400 公尺', performance: 50.50, score: 757 },
            { eventName: '110 公尺跨欄', performance: 15.20, score: 756 },
            { eventName: '鐵餅', performance: 30.00, score: 468 },
            { eventName: '撐竿跳', performance: 3.60, score: 546 },
            { eventName: '標槍', performance: 45.00, score: 496 },
            { eventName: '1500 公尺', performance: 278.0, score: 609 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 6820, rank: 12,
          events: [
            { eventName: '100 公尺', performance: 10.92, score: 869 },
            { eventName: '跳遠', performance: 7.20, score: 862 },
            { eventName: '鉛球', performance: 11.30, score: 559 },
            { eventName: '跳高', performance: 1.83, score: 664 },
            { eventName: '400 公尺', performance: 49.80, score: 786 },
            { eventName: '110 公尺跨欄', performance: 14.95, score: 789 },
            { eventName: '鐵餅', performance: 32.50, score: 512 },
            { eventName: '撐竿跳', performance: 3.80, score: 588 },
            { eventName: '標槍', performance: 48.00, score: 533 },
            { eventName: '1500 公尺', performance: 275.0, score: 630 }
          ]
        }
      ]
    },

    // #16 力量型
    {
      id: 'A016', name: '郭奕辰', region: 'HUA', regionName: '花蓮縣',
      gender: 'M', birthYear: 1999, category: '十項全能',
      photoUrl: '/images/athletes/A016.jpg', bib: '016',
      personalBest: 7080,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.72, unit: '秒',  score: 681, wind: 1.3, rank: 18 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.10,  unit: '公尺', score: 593, wind: -0.3, rank: 18 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 14.80, unit: '公尺', score: 781, wind: null, rank: 3 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.92,  unit: '公尺', score: 734, wind: null, rank: 8 }
      ],
      cumulativeScore: 2789,
      currentRank: 16,
      rankChange: 2,
      radarProfile: { speed: 42, power: 85, endurance: 45, technique: 55, consistency: 70, growth: 50 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 6850, rank: 16,
          events: [
            { eventName: '100 公尺', performance: 11.80, score: 663 },
            { eventName: '跳遠', performance: 6.00, score: 570 },
            { eventName: '鉛球', performance: 14.50, score: 762 },
            { eventName: '跳高', performance: 1.90, score: 718 },
            { eventName: '400 公尺', performance: 52.50, score: 675 },
            { eventName: '110 公尺跨欄', performance: 16.20, score: 642 },
            { eventName: '鐵餅', performance: 45.00, score: 748 },
            { eventName: '撐竿跳', performance: 3.90, score: 610 },
            { eventName: '標槍', performance: 60.00, score: 689 },
            { eventName: '1500 公尺', performance: 292.0, score: 511 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 7080, rank: 12,
          events: [
            { eventName: '100 公尺', performance: 11.75, score: 674 },
            { eventName: '跳遠', performance: 6.05, score: 582 },
            { eventName: '鉛球', performance: 14.70, score: 775 },
            { eventName: '跳高', performance: 1.91, score: 726 },
            { eventName: '400 公尺', performance: 52.00, score: 696 },
            { eventName: '110 公尺跨欄', performance: 16.00, score: 664 },
            { eventName: '鐵餅', performance: 46.50, score: 775 },
            { eventName: '撐竿跳', performance: 4.00, score: 632 },
            { eventName: '標槍', performance: 61.00, score: 701 },
            { eventName: '1500 公尺', performance: 290.0, score: 525 }
          ]
        }
      ]
    },

    // #17 耐力型
    {
      id: 'A017', name: '孫宏毅', region: 'ILA', regionName: '宜蘭縣',
      gender: 'M', birthYear: 2003, category: '十項全能',
      photoUrl: '/images/athletes/A017.jpg', bib: '017',
      personalBest: 6950,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.58, unit: '秒',  score: 713, wind: 1.3, rank: 15 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.30,  unit: '公尺', score: 637, wind: 0.0, rank: 15 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 12.90, unit: '公尺', score: 661, wind: null, rank: 9 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.87,  unit: '公尺', score: 695, wind: null, rank: 12 }
      ],
      cumulativeScore: 2706,
      currentRank: 17,
      rankChange: 0,
      radarProfile: { speed: 52, power: 50, endurance: 85, technique: 58, consistency: 68, growth: 78 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 6680, rank: 17,
          events: [
            { eventName: '100 公尺', performance: 11.68, score: 690 },
            { eventName: '跳遠', performance: 6.20, score: 615 },
            { eventName: '鉛球', performance: 12.60, score: 643 },
            { eventName: '跳高', performance: 1.85, score: 680 },
            { eventName: '400 公尺', performance: 48.00, score: 862 },
            { eventName: '110 公尺跨欄', performance: 15.80, score: 686 },
            { eventName: '鐵餅', performance: 35.00, score: 556 },
            { eventName: '撐竿跳', performance: 3.80, score: 588 },
            { eventName: '標槍', performance: 50.00, score: 556 },
            { eventName: '1500 公尺', performance: 250.0, score: 798 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 6950, rank: 13,
          events: [
            { eventName: '100 公尺', performance: 11.60, score: 708 },
            { eventName: '跳遠', performance: 6.28, score: 632 },
            { eventName: '鉛球', performance: 12.80, score: 655 },
            { eventName: '跳高', performance: 1.86, score: 688 },
            { eventName: '400 公尺', performance: 47.60, score: 879 },
            { eventName: '110 公尺跨欄', performance: 15.60, score: 709 },
            { eventName: '鐵餅', performance: 36.00, score: 573 },
            { eventName: '撐竿跳', performance: 3.90, score: 610 },
            { eventName: '標槍', performance: 51.50, score: 574 },
            { eventName: '1500 公尺', performance: 248.0, score: 812 }
          ]
        }
      ]
    },

    // #18 全能型（偏弱）
    {
      id: 'A018', name: '洪聖翔', region: 'KEE', regionName: '基隆市',
      gender: 'M', birthYear: 2004, category: '十項全能',
      photoUrl: '/images/athletes/A018.jpg', bib: '018',
      personalBest: 6580,
      currentScores: [
        { eventId: 'DE01', eventName: '100 公尺',  performance: 11.30, unit: '秒',  score: 779, wind: 1.3, rank: 11 },
        { eventId: 'DE02', eventName: '跳遠',      performance: 6.60,  unit: '公尺', score: 708, wind: 0.6, rank: 12 },
        { eventId: 'DE03', eventName: '鉛球',      performance: 12.00, unit: '公尺', score: 604, wind: null, rank: 13 },
        { eventId: 'DE04', eventName: '跳高',      performance: 1.86,  unit: '公尺', score: 688, wind: null, rank: 11 }
      ],
      cumulativeScore: 2779,
      currentRank: 18,
      rankChange: -1,
      radarProfile: { speed: 65, power: 48, endurance: 58, technique: 55, consistency: 60, growth: 82 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 6320, rank: 18,
          events: [
            { eventName: '100 公尺', performance: 11.40, score: 754 },
            { eventName: '跳遠', performance: 6.45, score: 672 },
            { eventName: '鉛球', performance: 11.60, score: 578 },
            { eventName: '跳高', performance: 1.82, score: 656 },
            { eventName: '400 公尺', performance: 51.00, score: 737 },
            { eventName: '110 公尺跨欄', performance: 15.60, score: 709 },
            { eventName: '鐵餅', performance: 33.00, score: 521 },
            { eventName: '撐竿跳', performance: 3.70, score: 568 },
            { eventName: '標槍', performance: 48.00, score: 533 },
            { eventName: '1500 公尺', performance: 278.0, score: 609 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 6580, rank: 15,
          events: [
            { eventName: '100 公尺', performance: 11.35, score: 766 },
            { eventName: '跳遠', performance: 6.52, score: 688 },
            { eventName: '鉛球', performance: 11.80, score: 591 },
            { eventName: '跳高', performance: 1.85, score: 680 },
            { eventName: '400 公尺', performance: 50.80, score: 745 },
            { eventName: '110 公尺跨欄', performance: 15.45, score: 726 },
            { eventName: '鐵餅', performance: 34.00, score: 539 },
            { eventName: '撐竿跳', performance: 3.80, score: 588 },
            { eventName: '標槍', performance: 49.50, score: 550 },
            { eventName: '1500 公尺', performance: 275.0, score: 630 }
          ]
        }
      ]
    },

    // ── 女子七項全能 ──────────────────────────

    // #19 速度型 — 跨欄飛快、短跑出色
    {
      id: 'A019', name: '林芷萱', region: 'TPE', regionName: '臺北市',
      gender: 'F', birthYear: 2001, category: '七項全能',
      photoUrl: '/images/athletes/A019.jpg', bib: '101',
      personalBest: 6180,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 13.52, unit: '秒',  score: 978, wind: 0.8, rank: 1 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.72,  unit: '公尺', score: 830, wind: null, rank: 3 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 11.20, unit: '公尺', score: 563, wind: null, rank: 7 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 24.35, unit: '秒',  score: 890, wind: 0.5, rank: 1 }
      ],
      cumulativeScore: 3261,
      currentRank: 1,
      rankChange: 0,
      radarProfile: { speed: 95, power: 55, endurance: 68, technique: 82, consistency: 80, growth: 75 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5920, rank: 2,
          events: [
            { eventName: '100 公尺跨欄', performance: 13.72, score: 948 },
            { eventName: '跳高', performance: 1.70, score: 815 },
            { eventName: '鉛球', performance: 10.80, score: 538 },
            { eventName: '200 公尺', performance: 24.60, score: 862 },
            { eventName: '跳遠', performance: 5.85, score: 740 },
            { eventName: '標槍', performance: 38.50, score: 568 },
            { eventName: '800 公尺', performance: 132.0, score: 788 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 6180, rank: 1,
          events: [
            { eventName: '100 公尺跨欄', performance: 13.55, score: 974 },
            { eventName: '跳高', performance: 1.73, score: 838 },
            { eventName: '鉛球', performance: 11.00, score: 551 },
            { eventName: '200 公尺', performance: 24.40, score: 885 },
            { eventName: '跳遠', performance: 6.00, score: 770 },
            { eventName: '標槍', performance: 40.00, score: 590 },
            { eventName: '800 公尺', performance: 129.5, score: 820 }
          ]
        }
      ]
    },

    // #20 全能型
    {
      id: 'A020', name: '陳詩涵', region: 'NWT', regionName: '新北市',
      gender: 'F', birthYear: 2000, category: '七項全能',
      photoUrl: '/images/athletes/A020.jpg', bib: '102',
      personalBest: 5980,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 13.95, unit: '秒',  score: 913, wind: 0.8, rank: 3 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.75,  unit: '公尺', score: 853, wind: null, rank: 1 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 12.00, unit: '公尺', score: 615, wind: null, rank: 4 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.20, unit: '秒',  score: 797, wind: 0.5, rank: 5 }
      ],
      cumulativeScore: 3178,
      currentRank: 2,
      rankChange: 1,
      radarProfile: { speed: 78, power: 70, endurance: 72, technique: 76, consistency: 85, growth: 70 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5780, rank: 3,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.10, score: 890 },
            { eventName: '跳高', performance: 1.73, score: 838 },
            { eventName: '鉛球', performance: 11.80, score: 603 },
            { eventName: '200 公尺', performance: 25.40, score: 776 },
            { eventName: '跳遠', performance: 5.72, score: 714 },
            { eventName: '標槍', performance: 39.00, score: 576 },
            { eventName: '800 公尺', performance: 134.0, score: 762 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5980, rank: 2,
          events: [
            { eventName: '100 公尺跨欄', performance: 13.98, score: 908 },
            { eventName: '跳高', performance: 1.74, score: 846 },
            { eventName: '鉛球', performance: 11.90, score: 609 },
            { eventName: '200 公尺', performance: 25.25, score: 791 },
            { eventName: '跳遠', performance: 5.80, score: 730 },
            { eventName: '標槍', performance: 40.50, score: 598 },
            { eventName: '800 公尺', performance: 131.0, score: 801 }
          ]
        }
      ]
    },

    // #21 速度型
    {
      id: 'A021', name: '王羽彤', region: 'KHH', regionName: '高雄市',
      gender: 'F', birthYear: 2002, category: '七項全能',
      photoUrl: '/images/athletes/A021.jpg', bib: '103',
      personalBest: 5850,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 13.78, unit: '秒',  score: 938, wind: 0.8, rank: 2 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.68,  unit: '公尺', score: 800, wind: null, rank: 6 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 10.80, unit: '公尺', score: 538, wind: null, rank: 9 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 24.62, unit: '秒',  score: 860, wind: 0.5, rank: 2 }
      ],
      cumulativeScore: 3136,
      currentRank: 3,
      rankChange: 0,
      radarProfile: { speed: 90, power: 50, endurance: 65, technique: 75, consistency: 72, growth: 80 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5620, rank: 5,
          events: [
            { eventName: '100 公尺跨欄', performance: 13.95, score: 913 },
            { eventName: '跳高', performance: 1.65, score: 777 },
            { eventName: '鉛球', performance: 10.50, score: 519 },
            { eventName: '200 公尺', performance: 24.82, score: 838 },
            { eventName: '跳遠', performance: 5.68, score: 706 },
            { eventName: '標槍', performance: 36.00, score: 531 },
            { eventName: '800 公尺', performance: 136.0, score: 736 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5850, rank: 3,
          events: [
            { eventName: '100 公尺跨欄', performance: 13.80, score: 935 },
            { eventName: '跳高', performance: 1.67, score: 792 },
            { eventName: '鉛球', performance: 10.70, score: 531 },
            { eventName: '200 公尺', performance: 24.68, score: 853 },
            { eventName: '跳遠', performance: 5.78, score: 726 },
            { eventName: '標槍', performance: 37.50, score: 553 },
            { eventName: '800 公尺', performance: 134.5, score: 756 }
          ]
        }
      ]
    },

    // #22 力量型
    {
      id: 'A022', name: '張雅婷', region: 'TXG', regionName: '臺中市',
      gender: 'F', birthYear: 1999, category: '七項全能',
      photoUrl: '/images/athletes/A022.jpg', bib: '104',
      personalBest: 5920,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.55, unit: '秒',  score: 825, wind: 0.8, rank: 7 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.75,  unit: '公尺', score: 853, wind: null, rank: 1 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 13.50, unit: '公尺', score: 709, wind: null, rank: 1 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.80, unit: '秒',  score: 735, wind: 0.5, rank: 9 }
      ],
      cumulativeScore: 3122,
      currentRank: 4,
      rankChange: 3,
      radarProfile: { speed: 55, power: 92, endurance: 58, technique: 65, consistency: 80, growth: 62 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5780, rank: 4,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.70, score: 802 },
            { eventName: '跳高', performance: 1.73, score: 838 },
            { eventName: '鉛球', performance: 13.20, score: 690 },
            { eventName: '200 公尺', performance: 26.00, score: 714 },
            { eventName: '跳遠', performance: 5.50, score: 670 },
            { eventName: '標槍', performance: 42.50, score: 627 },
            { eventName: '800 公尺', performance: 138.0, score: 710 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5920, rank: 3,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.58, score: 821 },
            { eventName: '跳高', performance: 1.74, score: 846 },
            { eventName: '鉛球', performance: 13.40, score: 703 },
            { eventName: '200 公尺', performance: 25.85, score: 730 },
            { eventName: '跳遠', performance: 5.55, score: 680 },
            { eventName: '標槍', performance: 43.50, score: 642 },
            { eventName: '800 公尺', performance: 136.5, score: 730 }
          ]
        }
      ]
    },

    // #23 全能型
    {
      id: 'A023', name: '李欣妍', region: 'TNN', regionName: '臺南市',
      gender: 'F', birthYear: 2001, category: '七項全能',
      photoUrl: '/images/athletes/A023.jpg', bib: '105',
      personalBest: 5680,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.12, unit: '秒',  score: 883, wind: 0.8, rank: 4 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.71,  unit: '公尺', score: 823, wind: null, rank: 4 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 11.80, unit: '公尺', score: 603, wind: null, rank: 5 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.42, unit: '秒',  score: 774, wind: 0.5, rank: 6 }
      ],
      cumulativeScore: 3083,
      currentRank: 5,
      rankChange: 0,
      radarProfile: { speed: 75, power: 65, endurance: 72, technique: 73, consistency: 78, growth: 74 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5480, rank: 6,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.28, score: 860 },
            { eventName: '跳高', performance: 1.68, score: 800 },
            { eventName: '鉛球', performance: 11.50, score: 582 },
            { eventName: '200 公尺', performance: 25.60, score: 755 },
            { eventName: '跳遠', performance: 5.60, score: 690 },
            { eventName: '標槍', performance: 37.00, score: 546 },
            { eventName: '800 公尺', performance: 135.0, score: 749 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5680, rank: 5,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.15, score: 878 },
            { eventName: '跳高', performance: 1.70, score: 815 },
            { eventName: '鉛球', performance: 11.70, score: 596 },
            { eventName: '200 公尺', performance: 25.45, score: 771 },
            { eventName: '跳遠', performance: 5.65, score: 700 },
            { eventName: '標槍', performance: 38.00, score: 560 },
            { eventName: '800 公尺', performance: 133.5, score: 769 }
          ]
        }
      ]
    },

    // #24 速度型
    {
      id: 'A024', name: '黃子庭', region: 'TYN', regionName: '桃園市',
      gender: 'F', birthYear: 2003, category: '七項全能',
      photoUrl: '/images/athletes/A024.jpg', bib: '106',
      personalBest: 5520,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.05, unit: '秒',  score: 895, wind: 0.8, rank: 3 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.65,  unit: '公尺', score: 777, wind: null, rank: 8 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 11.50, unit: '公尺', score: 582, wind: null, rank: 6 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.10, unit: '秒',  score: 808, wind: 0.5, rank: 4 }
      ],
      cumulativeScore: 3062,
      currentRank: 6,
      rankChange: -2,
      radarProfile: { speed: 85, power: 52, endurance: 62, technique: 70, consistency: 68, growth: 88 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5280, rank: 8,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.22, score: 870 },
            { eventName: '跳高', performance: 1.62, score: 754 },
            { eventName: '鉛球', performance: 11.20, score: 563 },
            { eventName: '200 公尺', performance: 25.30, score: 786 },
            { eventName: '跳遠', performance: 5.48, score: 666 },
            { eventName: '標槍', performance: 35.00, score: 516 },
            { eventName: '800 公尺', performance: 137.0, score: 723 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5520, rank: 6,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.08, score: 891 },
            { eventName: '跳高', performance: 1.64, score: 762 },
            { eventName: '鉛球', performance: 11.40, score: 576 },
            { eventName: '200 公尺', performance: 25.15, score: 802 },
            { eventName: '跳遠', performance: 5.55, score: 680 },
            { eventName: '標槍', performance: 36.50, score: 538 },
            { eventName: '800 公尺', performance: 135.5, score: 743 }
          ]
        }
      ]
    },

    // #25 全能型
    {
      id: 'A025', name: '劉思妤', region: 'NWT', regionName: '新北市',
      gender: 'F', birthYear: 2002, category: '七項全能',
      photoUrl: '/images/athletes/A025.jpg', bib: '107',
      personalBest: 5580,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.30, unit: '秒',  score: 855, wind: 0.8, rank: 5 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.69,  unit: '公尺', score: 807, wind: null, rank: 5 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 12.30, unit: '公尺', score: 634, wind: null, rank: 3 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.55, unit: '秒',  score: 760, wind: 0.5, rank: 7 }
      ],
      cumulativeScore: 3056,
      currentRank: 7,
      rankChange: 1,
      radarProfile: { speed: 72, power: 68, endurance: 70, technique: 72, consistency: 82, growth: 72 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5380, rank: 7,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.45, score: 833 },
            { eventName: '跳高', performance: 1.67, score: 792 },
            { eventName: '鉛球', performance: 12.00, score: 615 },
            { eventName: '200 公尺', performance: 25.70, score: 745 },
            { eventName: '跳遠', performance: 5.62, score: 694 },
            { eventName: '標槍', performance: 38.00, score: 560 },
            { eventName: '800 公尺', performance: 135.0, score: 749 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5580, rank: 5,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.32, score: 852 },
            { eventName: '跳高', performance: 1.68, score: 800 },
            { eventName: '鉛球', performance: 12.20, score: 628 },
            { eventName: '200 公尺', performance: 25.58, score: 757 },
            { eventName: '跳遠', performance: 5.70, score: 710 },
            { eventName: '標槍', performance: 39.00, score: 575 },
            { eventName: '800 公尺', performance: 133.0, score: 775 }
          ]
        }
      ]
    },

    // #26 力量型
    {
      id: 'A026', name: '吳佳穎', region: 'KHH', regionName: '高雄市',
      gender: 'F', birthYear: 2000, category: '七項全能',
      photoUrl: '/images/athletes/A026.jpg', bib: '108',
      personalBest: 5480,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.82, unit: '秒',  score: 786, wind: 0.8, rank: 9 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.73,  unit: '公尺', score: 838, wind: null, rank: 2 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 13.20, unit: '公尺', score: 690, wind: null, rank: 2 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 26.05, unit: '秒',  score: 710, wind: 0.5, rank: 10 }
      ],
      cumulativeScore: 3024,
      currentRank: 8,
      rankChange: 2,
      radarProfile: { speed: 52, power: 88, endurance: 55, technique: 62, consistency: 76, growth: 60 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5320, rank: 7,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.95, score: 767 },
            { eventName: '跳高', performance: 1.71, score: 823 },
            { eventName: '鉛球', performance: 12.90, score: 671 },
            { eventName: '200 公尺', performance: 26.20, score: 694 },
            { eventName: '跳遠', performance: 5.40, score: 650 },
            { eventName: '標槍', performance: 41.50, score: 613 },
            { eventName: '800 公尺', performance: 139.0, score: 697 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5480, rank: 6,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.85, score: 782 },
            { eventName: '跳高', performance: 1.72, score: 830 },
            { eventName: '鉛球', performance: 13.10, score: 683 },
            { eventName: '200 公尺', performance: 26.08, score: 707 },
            { eventName: '跳遠', performance: 5.45, score: 660 },
            { eventName: '標槍', performance: 42.00, score: 620 },
            { eventName: '800 公尺', performance: 137.5, score: 716 }
          ]
        }
      ]
    },

    // #27 全能型
    {
      id: 'A027', name: '蔡沛晴', region: 'TXG', regionName: '臺中市',
      gender: 'F', birthYear: 2003, category: '七項全能',
      photoUrl: '/images/athletes/A027.jpg', bib: '109',
      personalBest: 5350,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.48, unit: '秒',  score: 829, wind: 0.8, rank: 6 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.66,  unit: '公尺', score: 785, wind: null, rank: 7 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 11.60, unit: '公尺', score: 589, wind: null, rank: 6 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.70, unit: '秒',  score: 745, wind: 0.5, rank: 8 }
      ],
      cumulativeScore: 2948,
      currentRank: 9,
      rankChange: -1,
      radarProfile: { speed: 68, power: 60, endurance: 65, technique: 68, consistency: 70, growth: 85 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5050, rank: 10,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.65, score: 805 },
            { eventName: '跳高', performance: 1.63, score: 762 },
            { eventName: '鉛球', performance: 11.30, score: 569 },
            { eventName: '200 公尺', performance: 25.90, score: 725 },
            { eventName: '跳遠', performance: 5.35, score: 640 },
            { eventName: '標槍', performance: 35.50, score: 523 },
            { eventName: '800 公尺', performance: 137.0, score: 723 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5350, rank: 7,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.50, score: 826 },
            { eventName: '跳高', performance: 1.65, score: 777 },
            { eventName: '鉛球', performance: 11.50, score: 582 },
            { eventName: '200 公尺', performance: 25.75, score: 739 },
            { eventName: '跳遠', performance: 5.45, score: 660 },
            { eventName: '標槍', performance: 36.50, score: 538 },
            { eventName: '800 公尺', performance: 135.5, score: 743 }
          ]
        }
      ]
    },

    // #28 速度型
    {
      id: 'A028', name: '鄭詠馨', region: 'TPE', regionName: '臺北市',
      gender: 'F', birthYear: 2004, category: '七項全能',
      photoUrl: '/images/athletes/A028.jpg', bib: '110',
      personalBest: 5250,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.22, unit: '秒',  score: 867, wind: 0.8, rank: 4 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.70,  unit: '公尺', score: 815, wind: null, rank: 4 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 10.50, unit: '公尺', score: 519, wind: null, rank: 10 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 24.88, unit: '秒',  score: 832, wind: 0.5, rank: 3 }
      ],
      cumulativeScore: 3033,
      currentRank: 10,
      rankChange: -2,
      radarProfile: { speed: 82, power: 45, endurance: 60, technique: 72, consistency: 62, growth: 92 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 4950, rank: 11,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.40, score: 840 },
            { eventName: '跳高', performance: 1.67, score: 792 },
            { eventName: '鉛球', performance: 10.20, score: 500 },
            { eventName: '200 公尺', performance: 25.05, score: 814 },
            { eventName: '跳遠', performance: 5.52, score: 674 },
            { eventName: '標槍', performance: 33.00, score: 486 },
            { eventName: '800 公尺', performance: 138.0, score: 710 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5250, rank: 8,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.25, score: 863 },
            { eventName: '跳高', performance: 1.69, score: 807 },
            { eventName: '鉛球', performance: 10.40, score: 513 },
            { eventName: '200 公尺', performance: 24.92, score: 827 },
            { eventName: '跳遠', performance: 5.60, score: 690 },
            { eventName: '標槍', performance: 34.50, score: 508 },
            { eventName: '800 公尺', performance: 136.0, score: 736 }
          ]
        }
      ]
    },

    // #29 力量型
    {
      id: 'A029', name: '楊心怡', region: 'MIA', regionName: '苗栗縣',
      gender: 'F', birthYear: 2001, category: '七項全能',
      photoUrl: '/images/athletes/A029.jpg', bib: '111',
      personalBest: 5150,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 15.10, unit: '秒',  score: 745, wind: 0.8, rank: 10 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.67,  unit: '公尺', score: 792, wind: null, rank: 7 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 12.80, unit: '公尺', score: 665, wind: null, rank: 3 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 26.30, unit: '秒',  score: 685, wind: 0.5, rank: 11 }
      ],
      cumulativeScore: 2887,
      currentRank: 11,
      rankChange: 1,
      radarProfile: { speed: 48, power: 82, endurance: 52, technique: 58, consistency: 72, growth: 58 },
      historicalData: [
        { year: 2024, competition: '2024 全國運動會', totalScore: 5020, rank: 10,
          events: [
            { eventName: '100 公尺跨欄', performance: 15.25, score: 724 },
            { eventName: '跳高', performance: 1.65, score: 777 },
            { eventName: '鉛球', performance: 12.50, score: 646 },
            { eventName: '200 公尺', performance: 26.50, score: 664 },
            { eventName: '跳遠', performance: 5.30, score: 630 },
            { eventName: '標槍', performance: 40.00, score: 590 },
            { eventName: '800 公尺', performance: 140.0, score: 685 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5150, rank: 9,
          events: [
            { eventName: '100 公尺跨欄', performance: 15.12, score: 742 },
            { eventName: '跳高', performance: 1.66, score: 785 },
            { eventName: '鉛球', performance: 12.70, score: 659 },
            { eventName: '200 公尺', performance: 26.35, score: 680 },
            { eventName: '跳遠', performance: 5.38, score: 646 },
            { eventName: '標槍', performance: 41.00, score: 606 },
            { eventName: '800 公尺', performance: 138.5, score: 704 }
          ]
        }
      ]
    },

    // #30 全能型（偏弱）
    {
      id: 'A030', name: '許芮寧', region: 'TTT', regionName: '臺東縣',
      gender: 'F', birthYear: 2005, category: '七項全能',
      photoUrl: '/images/athletes/A030.jpg', bib: '112',
      personalBest: 5020,
      currentScores: [
        { eventId: 'HE01', eventName: '100 公尺跨欄', performance: 14.68, unit: '秒',  score: 807, wind: 0.8, rank: 8 },
        { eventId: 'HE02', eventName: '跳高',         performance: 1.63,  unit: '公尺', score: 762, wind: null, rank: 9 },
        { eventId: 'HE03', eventName: '鉛球',         performance: 10.90, unit: '公尺', score: 544, wind: null, rank: 8 },
        { eventId: 'HE04', eventName: '200 公尺',     performance: 25.32, unit: '秒',  score: 784, wind: 0.5, rank: 5 }
      ],
      cumulativeScore: 2897,
      currentRank: 12,
      rankChange: 0,
      radarProfile: { speed: 70, power: 48, endurance: 62, technique: 60, consistency: 58, growth: 90 },
      historicalData: [
        { year: 2024, competition: '2024 全國中等學校運動會', totalScore: 4680, rank: 5,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.90, score: 775 },
            { eventName: '跳高', performance: 1.60, score: 739 },
            { eventName: '鉛球', performance: 10.50, score: 519 },
            { eventName: '200 公尺', performance: 25.60, score: 755 },
            { eventName: '跳遠', performance: 5.20, score: 610 },
            { eventName: '標槍', performance: 32.00, score: 471 },
            { eventName: '800 公尺', performance: 139.0, score: 697 }
          ]
        },
        { year: 2025, competition: '2025 全國田徑錦標賽', totalScore: 5020, rank: 10,
          events: [
            { eventName: '100 公尺跨欄', performance: 14.72, score: 801 },
            { eventName: '跳高', performance: 1.62, score: 754 },
            { eventName: '鉛球', performance: 10.80, score: 538 },
            { eventName: '200 公尺', performance: 25.38, score: 777 },
            { eventName: '跳遠', performance: 5.30, score: 630 },
            { eventName: '標槍', performance: 33.50, score: 494 },
            { eventName: '800 公尺', performance: 137.0, score: 723 }
          ]
        }
      ]
    }
  ];

  // ─────────────────────────────────────────
  // 1. 賽事資料
  // ─────────────────────────────────────────
  var competition = {
    id: 'COMP2026',
    name: '2026 全國田徑錦標賽 — 全能項目',
    venue: '臺北田徑場',
    dates: '2026-03-15 ~ 2026-03-16',
    currentEvent: {
      id: 'DE05',
      name: '400 公尺',
      order: 5,
      status: 'upcoming'
    },
    completedEvents: 4,
    totalEvents: 10,
    totalAthletes: 56,
    weather: {
      temp: 22,
      humidity: 65,
      windSpeed: 1.8,
      windDirection: 'NE',
      condition: '晴時多雲'
    }
  };

  // ─────────────────────────────────────────
  // 6. 紀錄資料 — 男子十項全能各子項目
  // ─────────────────────────────────────────
  var records = [
    {
      eventId: 'DE01', eventName: '100 公尺',
      meetingRecord: { performance: '10.55 秒', holder: '蘇炳強', year: 2022 },
      nationalRecord: { performance: '10.31 秒', holder: '楊俊瀚', year: 2018 },
      currentBest: { performance: '10.62 秒', holder: '林柏宏' },
      breakChance: 28
    },
    {
      eventId: 'DE02', eventName: '跳遠',
      meetingRecord: { performance: '7.62 m', holder: '林鑫華', year: 2019 },
      nationalRecord: { performance: '7.85 m', holder: '黃耀祖', year: 2017 },
      currentBest: { performance: '7.45 m', holder: '林柏宏' },
      breakChance: 15
    },
    {
      eventId: 'DE03', eventName: '鉛球',
      meetingRecord: { performance: '16.52 m', holder: '鄭兆村', year: 2021 },
      nationalRecord: { performance: '17.35 m', holder: '鄭兆村', year: 2019 },
      currentBest: { performance: '16.20 m', holder: '李元皓' },
      breakChance: 22
    },
    {
      eventId: 'DE04', eventName: '跳高',
      meetingRecord: { performance: '2.05 m', holder: '向俊賢', year: 2018 },
      nationalRecord: { performance: '2.17 m', holder: '向俊賢', year: 2017 },
      currentBest: { performance: '2.00 m', holder: '何宗翰' },
      breakChance: 18
    },
    {
      eventId: 'DE05', eventName: '400 公尺',
      meetingRecord: { performance: '47.20 秒', holder: '陳傑', year: 2020 },
      nationalRecord: { performance: '46.35 秒', holder: '陳傑', year: 2019 },
      currentBest: { performance: '-', holder: '-' },
      breakChance: 12
    },
    {
      eventId: 'DE06', eventName: '110 公尺跨欄',
      meetingRecord: { performance: '14.02 秒', holder: '陳奎儒', year: 2021 },
      nationalRecord: { performance: '13.55 秒', holder: '陳奎儒', year: 2018 },
      currentBest: { performance: '-', holder: '-' },
      breakChance: 8
    },
    {
      eventId: 'DE07', eventName: '鐵餅',
      meetingRecord: { performance: '50.85 m', holder: '鄭兆村', year: 2020 },
      nationalRecord: { performance: '52.30 m', holder: '鄭兆村', year: 2018 },
      currentBest: { performance: '-', holder: '-' },
      breakChance: 10
    },
    {
      eventId: 'DE08', eventName: '撐竿跳',
      meetingRecord: { performance: '4.95 m', holder: '李國任', year: 2019 },
      nationalRecord: { performance: '5.20 m', holder: '李國任', year: 2018 },
      currentBest: { performance: '-', holder: '-' },
      breakChance: 6
    },
    {
      eventId: 'DE09', eventName: '標槍',
      meetingRecord: { performance: '68.50 m', holder: '鄭兆村', year: 2022 },
      nationalRecord: { performance: '91.36 m', holder: '鄭兆村', year: 2017 },
      currentBest: { performance: '-', holder: '-' },
      breakChance: 5
    },
    {
      eventId: 'DE10', eventName: '1500 公尺',
      meetingRecord: { performance: '4:05.20', holder: '何盡平', year: 2021 },
      nationalRecord: { performance: '3:52.80', holder: '何盡平', year: 2019 },
      currentBest: { performance: '-', holder: '-' },
      breakChance: 8
    }
  ];

  // ─────────────────────────────────────────
  // 7. 獎牌統計 — 依金 > 銀 > 銅排序（歷屆累計）
  // ─────────────────────────────────────────
  var medalStandings = [
    { rank: 1,  region: '臺北市',  code: 'TPE', gold: 2, silver: 1, bronze: 1, total: 4 },
    { rank: 2,  region: '臺中市',  code: 'TXG', gold: 1, silver: 1, bronze: 1, total: 3 },
    { rank: 3,  region: '新北市',  code: 'NWT', gold: 1, silver: 2, bronze: 0, total: 3 },
    { rank: 4,  region: '桃園市',  code: 'TYN', gold: 1, silver: 0, bronze: 2, total: 3 },
    { rank: 5,  region: '高雄市',  code: 'KHH', gold: 1, silver: 1, bronze: 1, total: 3 },
    { rank: 6,  region: '臺南市',  code: 'TNN', gold: 0, silver: 1, bronze: 2, total: 3 },
    { rank: 7,  region: '彰化縣',  code: 'CHA', gold: 0, silver: 0, bronze: 1, total: 1 },
    { rank: 8,  region: '新竹市',  code: 'HSZ', gold: 0, silver: 0, bronze: 1, total: 1 },
    { rank: 9,  region: '基隆市',  code: 'KEE', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 10, region: '新竹縣',  code: 'HSH', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 11, region: '苗栗縣',  code: 'MIA', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 12, region: '南投縣',  code: 'NAN', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 13, region: '雲林縣',  code: 'YUN', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 14, region: '嘉義市',  code: 'CYI', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 15, region: '嘉義縣',  code: 'CYQ', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 16, region: '屏東縣',  code: 'PIF', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 17, region: '宜蘭縣',  code: 'ILA', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 18, region: '花蓮縣',  code: 'HUA', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 19, region: '臺東縣',  code: 'TTT', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 20, region: '澎湖縣',  code: 'PEN', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 21, region: '金門縣',  code: 'KIN', gold: 0, silver: 0, bronze: 0, total: 0 },
    { rank: 22, region: '連江縣',  code: 'LIE', gold: 0, silver: 0, bronze: 0, total: 0 }
  ];

  // ─────────────────────────────────────────
  // 8. 趣味統計
  // ─────────────────────────────────────────
  var funFacts = [
    { icon: '🏃', title: '最速之人', text: '100 公尺最快成績 10.62 秒，相當於時速 33.9 公里，比臺北市區汽車平均時速還快！' },
    { icon: '🧒', title: '最年輕選手', text: '本屆最年輕選手為屏東縣的周俊廷，年僅 20 歲，被譽為「新一代全能希望之星」。' },
    { icon: '🏋️', title: '鉛球王者', text: '李元皓以 16.20 公尺的鉛球成績領跑全場，距離大會紀錄僅差 0.32 公尺！' },
    { icon: '📊', title: '差距懸殊', text: '前四項結束後，第 1 名與第 18 名總分差距達 438 分，競爭相當激烈。' },
    { icon: '🗺️', title: '全島動員', text: '本屆共有 19 個縣市派出選手參賽，涵蓋台灣本島與離島，展現全國田徑發展實力。' },
    { icon: '🦘', title: '跳高驚喜', text: '何宗翰在跳高項目以 2.00 公尺追平個人最佳，從第 17 名一口氣衝上第 14 名！' },
    { icon: '📈', title: '黑馬竄起', text: '張家豪在跳高項目後排名上升 2 位至第 3，展現強勁的後半段實力。' },
    { icon: '👩', title: '巾幗不讓鬚眉', text: '女子七項全能領先者林芷萱的 100m 跨欄成績 13.52 秒，為本屆最快。' },
    { icon: '⚖️', title: '全能 vs 專項', text: '速度型選手在前 2 項領先，但力量型選手在鉛球與跳高後大幅追趕，戰局翻轉。' },
    { icon: '🎯', title: '穩定之王', text: '陳冠宇各項排名都在第 5 至第 7 之間，堪稱最穩定的全能選手。' },
    { icon: '🌱', title: '新秀崛起', text: '本屆 2003 年後出生的選手共 5 位，年輕世代正在崛起。' },
    { icon: '🌤️', title: '天公作美', text: '比賽首日天氣晴朗，氣溫 22°C、濕度 65%，堪稱完美的田徑比賽條件。' }
  ];

  // ─────────────────────────────────────────
  // 9. 賽程時間表
  // ─────────────────────────────────────────
  var schedule = [
    // ── 第一天 2026-03-15 ──
    { eventId: 'DE01', eventName: '100 公尺（男子十項）',       date: '2026-03-15', startTime: '09:00', endTime: '09:40',  status: 'completed' },
    { eventId: 'HE01', eventName: '100 公尺跨欄（女子七項）',  date: '2026-03-15', startTime: '09:50', endTime: '10:30',  status: 'completed' },
    { eventId: 'DE02', eventName: '跳遠（男子十項）',           date: '2026-03-15', startTime: '10:45', endTime: '12:30',  status: 'completed' },
    { eventId: 'HE02', eventName: '跳高（女子七項）',           date: '2026-03-15', startTime: '10:45', endTime: '12:45',  status: 'completed' },
    { eventId: 'DE03', eventName: '鉛球（男子十項）',           date: '2026-03-15', startTime: '13:30', endTime: '15:00',  status: 'completed' },
    { eventId: 'HE03', eventName: '鉛球（女子七項）',           date: '2026-03-15', startTime: '13:30', endTime: '15:00',  status: 'completed' },
    { eventId: 'DE04', eventName: '跳高（男子十項）',           date: '2026-03-15', startTime: '15:15', endTime: '17:15',  status: 'completed' },
    { eventId: 'HE04', eventName: '200 公尺（女子七項）',       date: '2026-03-15', startTime: '17:20', endTime: '17:50',  status: 'completed' },
    { eventId: 'DE05', eventName: '400 公尺（男子十項）',       date: '2026-03-15', startTime: '18:00', endTime: '18:40',  status: 'upcoming' },

    // ── 第二天 2026-03-16 ──
    { eventId: 'DE06', eventName: '110 公尺跨欄（男子十項）',   date: '2026-03-16', startTime: '09:00', endTime: '09:40',  status: 'upcoming' },
    { eventId: 'HE05', eventName: '跳遠（女子七項）',           date: '2026-03-16', startTime: '09:00', endTime: '11:00',  status: 'upcoming' },
    { eventId: 'DE07', eventName: '鐵餅（男子十項）',           date: '2026-03-16', startTime: '09:50', endTime: '11:30',  status: 'upcoming' },
    { eventId: 'HE06', eventName: '標槍（女子七項）',           date: '2026-03-16', startTime: '11:15', endTime: '13:00',  status: 'upcoming' },
    { eventId: 'DE08', eventName: '撐竿跳（男子十項）',         date: '2026-03-16', startTime: '13:00', endTime: '15:30',  status: 'upcoming' },
    { eventId: 'DE09', eventName: '標槍（男子十項）',           date: '2026-03-16', startTime: '15:00', endTime: '16:30',  status: 'upcoming' },
    { eventId: 'HE07', eventName: '800 公尺（女子七項）',       date: '2026-03-16', startTime: '16:45', endTime: '17:15',  status: 'upcoming' },
    { eventId: 'DE10', eventName: '1500 公尺（男子十項）',      date: '2026-03-16', startTime: '17:30', endTime: '18:10',  status: 'upcoming' }
  ];

  // ─────────────────────────────────────────
  // 匯出
  // ─────────────────────────────────────────
  return {
    competition: competition,
    decathlonEvents: decathlonEvents,
    heptathlonEvents: heptathlonEvents,
    regions: regions,
    athletes: athletes,
    records: records,
    medalStandings: medalStandings,
    funFacts: funFacts,
    schedule: schedule,
    scoringParams: scoringParams
  };

})();

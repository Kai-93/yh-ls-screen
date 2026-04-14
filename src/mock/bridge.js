// 桥梁 Mock 数据 - 丽水地区
export const bridgeList = [
  {
    id: 'B001',
    name: '紫金大桥',
    lng: 119.9228,
    lat: 28.4672,
    bridgeType: '梁桥',
    structureType: '预应力混凝土连续梁',
    buildYear: 2005,
    bridgeAge: 21,
    span: '3×30m',
    length: 120,
    width: 12.5,
    maintenanceCategory: '一类',
    techGrade: '一等',
    lastInspectionDate: '2026-03-15',
    healthStatus: '良好',
    defectCount: 3,
    maintenanceCount: 8
  },
  {
    id: 'B002',
    name: '南明湖大桥',
    lng: 119.9125,
    lat: 28.4505,
    bridgeType: '拱桥',
    structureType: '钢筋混凝土拱桥',
    buildYear: 2010,
    bridgeAge: 16,
    span: '1×80m',
    length: 100,
    width: 15,
    maintenanceCategory: '二类',
    techGrade: '一等',
    lastInspectionDate: '2026-02-28',
    healthStatus: '良好',
    defectCount: 1,
    maintenanceCount: 5
  },
  {
    id: 'B003',
    name: '好溪大桥',
    lng: 119.7312,
    lat: 28.6523,
    bridgeType: '梁桥',
    structureType: '简支T梁',
    buildYear: 1998,
    bridgeAge: 28,
    span: '5×20m',
    length: 130,
    width: 10,
    maintenanceCategory: '三类',
    techGrade: '二等',
    lastInspectionDate: '2026-01-20',
    healthStatus: '一般',
    defectCount: 12,
    maintenanceCount: 15
  },
  {
    id: 'B004',
    name: '松阴溪大桥',
    lng: 119.4851,
    lat: 28.4492,
    bridgeType: '斜拉桥',
    structureType: '预应力混凝土斜拉桥',
    buildYear: 2015,
    bridgeAge: 11,
    span: '主跨168m',
    length: 380,
    width: 22,
    maintenanceCategory: '一类',
    techGrade: '一等',
    lastInspectionDate: '2026-03-01',
    healthStatus: '优秀',
    defectCount: 0,
    maintenanceCount: 3
  },
  {
    id: 'B005',
    name: '龙泉溪大桥',
    lng: 119.1416,
    lat: 28.0742,
    bridgeType: '梁桥',
    structureType: '预应力混凝土箱梁',
    buildYear: 2001,
    bridgeAge: 25,
    span: '4×25m',
    length: 120,
    width: 11,
    maintenanceCategory: '二类',
    techGrade: '二等',
    lastInspectionDate: '2026-02-10',
    healthStatus: '一般',
    defectCount: 7,
    maintenanceCount: 12
  },
  {
    id: 'B006',
    name: '仙都大桥',
    lng: 120.0872,
    lat: 28.6418,
    bridgeType: '拱桥',
    structureType: '石拱桥',
    buildYear: 1992,
    bridgeAge: 34,
    span: '1×50m',
    length: 68,
    width: 8,
    maintenanceCategory: '四类',
    techGrade: '三等',
    lastInspectionDate: '2026-03-20',
    healthStatus: '较差',
    defectCount: 18,
    maintenanceCount: 22
  },
  {
    id: 'B007',
    name: '云和湖大桥',
    lng: 119.5732,
    lat: 28.1158,
    bridgeType: '悬索桥',
    structureType: '自锚式悬索桥',
    buildYear: 2018,
    bridgeAge: 8,
    span: '主跨200m',
    length: 420,
    width: 24.5,
    maintenanceCategory: '一类',
    techGrade: '一等',
    lastInspectionDate: '2026-03-10',
    healthStatus: '优秀',
    defectCount: 0,
    maintenanceCount: 2
  },
  {
    id: 'B008',
    name: '遂昌大桥',
    lng: 119.2763,
    lat: 28.5927,
    bridgeType: '梁桥',
    structureType: '钢筋混凝土连续梁',
    buildYear: 2008,
    bridgeAge: 18,
    span: '6×25m',
    length: 180,
    width: 13,
    maintenanceCategory: '二类',
    techGrade: '一等',
    lastInspectionDate: '2026-02-25',
    healthStatus: '良好',
    defectCount: 4,
    maintenanceCount: 9
  }
]

// 桥梁详情（含养护/巡检/病害历史记录）
export const bridgeDetailMap = {
  B001: {
    designInfo: { designUnit: '浙江省交通规划设计研究院', designLoad: '公路-I级', seismicGrade: '7度' },
    maintenanceRecords: [
      { date: '2025-12-10', type: '日常养护', content: '桥面清扫、排水疏通', status: '已完成' },
      { date: '2025-09-05', type: '专项养护', content: '伸缩缝更换', status: '已完成' },
      { date: '2025-06-18', type: '日常养护', content: '护栏修复', status: '已完成' }
    ],
    inspectionRecords: [
      { date: '2026-03-15', type: '定期检查', inspector: '张工', result: '良好', score: 88 },
      { date: '2025-09-20', type: '经常检查', inspector: '李工', result: '良好', score: 85 },
      { date: '2025-03-10', type: '定期检查', inspector: '张工', result: '良好', score: 82 }
    ],
    defectRecords: [
      { id: 'D001', type: '裂缝', location: '主梁跨中', severity: '轻微', status: '已处置', date: '2025-06-10' },
      { id: 'D002', type: '渗水', location: '桥台背墙', severity: '中等', status: '已处置', date: '2025-08-15' },
      { id: 'D003', type: '混凝土剥落', location: '桥墩', severity: '轻微', status: '监测中', date: '2026-01-20' }
    ],
    monitoringInfo: { hasMonitor: true, sensorCount: 12, lastDataTime: '2026-04-13 10:00:00' }
  },
  B003: {
    designInfo: { designUnit: '丽水市公路设计院', designLoad: '汽-20', seismicGrade: '6度' },
    maintenanceRecords: [
      { date: '2026-01-05', type: '大修工程', content: '桥面铺装更换', status: '进行中' },
      { date: '2025-08-12', type: '专项养护', content: '支座更换', status: '已完成' },
      { date: '2025-05-20', type: '日常养护', content: '桥面病害修补', status: '已完成' }
    ],
    inspectionRecords: [
      { date: '2026-01-20', type: '特殊检查', inspector: '王工', result: '一般', score: 62 },
      { date: '2025-07-15', type: '定期检查', inspector: '赵工', result: '一般', score: 65 }
    ],
    defectRecords: [
      { id: 'D010', type: '裂缝', location: '主梁L/4处', severity: '严重', status: '已处置', date: '2025-05-10' },
      { id: 'D011', type: '钢筋锈蚀', location: '桥墩', severity: '中等', status: '处置中', date: '2025-11-20' },
      { id: 'D012', type: '支座脱空', location: '2#桥台', severity: '严重', status: '已处置', date: '2025-08-12' }
    ],
    monitoringInfo: { hasMonitor: true, sensorCount: 8, lastDataTime: '2026-04-13 09:30:00' }
  }
}

// 桥梁统计数据
export const bridgeStatistics = {
  total: 8,
  totalLength: 1518,
  byAge: [
    { range: '0-10年', count: 2 },
    { range: '10-20年', count: 3 },
    { range: '20-30年', count: 2 },
    { range: '30年以上', count: 1 }
  ],
  byType: [
    { type: '梁桥', count: 4 },
    { type: '拱桥', count: 2 },
    { type: '斜拉桥', count: 1 },
    { type: '悬索桥', count: 1 }
  ],
  byStructure: [
    { type: '预应力混凝土', count: 3 },
    { type: '钢筋混凝土', count: 3 },
    { type: '石拱', count: 1 },
    { type: '钢结构', count: 1 }
  ],
  byCategory: [
    { category: '一类', count: 3 },
    { category: '二类', count: 3 },
    { category: '三类', count: 1 },
    { category: '四类', count: 1 }
  ]
}

// 综合看板关键指标
export const comprehensiveIndicators = {
  bridgeTotal: 8,
  maintenanceTotal: 76,
  inspectionTotal: 156,
  defectTotal: 45,
  defectHandled: 38,
  defectPending: 7,
  healthExcellent: 2,
  healthGood: 3,
  healthNormal: 2,
  healthPoor: 1
}

// 病害处置情况
export const defectSummary = {
  total: 45,
  handled: 38,
  pending: 7,
  byType: [
    { type: '裂缝', count: 15, handled: 13 },
    { type: '渗水', count: 8, handled: 7 },
    { type: '混凝土剥落', count: 7, handled: 6 },
    { type: '钢筋锈蚀', count: 5, handled: 4 },
    { type: '支座病害', count: 6, handled: 5 },
    { type: '其他', count: 4, handled: 3 }
  ]
}

// 巡检情况
export const inspectionSummary = {
  total: 156,
  completed: 148,
  completionRate: 94.9,
  monthlyTrend: [
    { month: '2025-07', count: 12 },
    { month: '2025-08', count: 14 },
    { month: '2025-09', count: 11 },
    { month: '2025-10', count: 15 },
    { month: '2025-11', count: 13 },
    { month: '2025-12', count: 16 },
    { month: '2026-01', count: 10 },
    { month: '2026-02', count: 12 },
    { month: '2026-03', count: 15 },
    { month: '2026-04', count: 8 }
  ]
}

// 养护工程统计
export const maintenanceProjectStats = {
  total: 12,
  completed: 9,
  inProgress: 2,
  planned: 1,
  completionRate: 75.0,
  totalInvestment: 2860 // 万元
}

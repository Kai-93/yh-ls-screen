import { bridgeList, bridgeDetailMap, bridgeStatistics, comprehensiveIndicators, defectSummary, inspectionSummary, maintenanceProjectStats } from '@/mock/bridge'

// 获取桥梁列表
export function getBridgeList(params = {}) {
  return Promise.resolve({
    code: 200,
    data: params.keyword
      ? bridgeList.filter(b => b.name.includes(params.keyword))
      : bridgeList
  })
}

// 获取桥梁详情
export function getBridgeDetail(id) {
  const bridge = bridgeList.find(b => b.id === id)
  const detail = bridgeDetailMap[id] || {
    designInfo: { designUnit: '-', designLoad: '-', seismicGrade: '-' },
    maintenanceRecords: [],
    inspectionRecords: [],
    defectRecords: [],
    monitoringInfo: { hasMonitor: false, sensorCount: 0, lastDataTime: '-' }
  }
  return Promise.resolve({
    code: 200,
    data: { ...bridge, ...detail }
  })
}

// 获取桥梁统计
export function getBridgeStatistics() {
  return Promise.resolve({
    code: 200,
    data: bridgeStatistics
  })
}

// 获取综合指标
export function getComprehensiveIndicators() {
  return Promise.resolve({
    code: 200,
    data: comprehensiveIndicators
  })
}

// 获取病害汇总
export function getDefectSummary() {
  return Promise.resolve({
    code: 200,
    data: defectSummary
  })
}

// 获取巡检汇总
export function getInspectionSummary() {
  return Promise.resolve({
    code: 200,
    data: inspectionSummary
  })
}

// 获取养护工程统计
export function getMaintenanceProjectStats() {
  return Promise.resolve({
    code: 200,
    data: maintenanceProjectStats
  })
}

<template>
  <div class="xunjian-qingkuang">
    <ScreenSubtitle name="巡检情况" :showExpirationDate="true" />
    <div class="content-wrap">
      <div class="summary-row">
        <div class="summary-item">
          <span class="value">{{ summary.total }}</span>
          <span class="label">巡检总数</span>
        </div>
        <div class="summary-item">
          <span class="value" style="color:#67C23A">{{ summary.completed }}</span>
          <span class="label">已完成</span>
        </div>
        <div class="summary-item">
          <span class="value" style="color:#E6A23C">{{ summary.completionRate }}%</span>
          <span class="label">完成率</span>
        </div>
      </div>
      <div ref="chart" class="chart-box"></div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import ScreenSubtitle from '@/components/ScreenSubtitle/index.vue'
import { getInspectionSummary } from '@/api/bridge'

export default {
  name: 'XunJianQingKuang',
  components: { ScreenSubtitle },
  data() {
    return {
      summary: { total: 0, completed: 0, completionRate: 0 },
      chart: null
    }
  },
  async mounted() {
    const res = await getInspectionSummary()
    if (res.code === 200) {
      this.summary = res.data
      this.$nextTick(() => this.renderChart(res.data.monthlyTrend))
    }
  },
  beforeDestroy() {
    if (this.chart) this.chart.dispose()
  },
  methods: {
    renderChart(data) {
      this.chart = echarts.init(this.$refs.chart)
      this.chart.setOption({
        tooltip: { trigger: 'axis' },
        grid: { left: 40, right: 20, top: 10, bottom: 30 },
        xAxis: {
          type: 'category',
          data: data.map(i => i.month.slice(5)),
          axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11 }
        },
        yAxis: {
          type: 'value',
          axisLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
          splitLine: { lineStyle: { color: 'rgba(41,94,151,0.3)' } }
        },
        series: [{
          type: 'line',
          data: data.map(i => i.count),
          smooth: true,
          lineStyle: { color: '#409EFF' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(64,158,255,0.3)' },
              { offset: 1, color: 'rgba(64,158,255,0.01)' }
            ])
          },
          itemStyle: { color: '#409EFF' }
        }]
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.xunjian-qingkuang {
  width: 490px;
}

.content-wrap {
  padding: 12px 16px;
}

.summary-row {
  display: flex;
  justify-content: space-around;
  margin-bottom: 8px;
}

.summary-item {
  text-align: center;
  .value {
    display: block;
    font-size: 30px;
    font-weight: 500;
    color: #edbe75;
    font-family: 'YJSZ';
    line-height: 1.14;
  }
  .label {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
  }
}

.chart-box {
  width: 100%;
  height: 160px;
}
</style>

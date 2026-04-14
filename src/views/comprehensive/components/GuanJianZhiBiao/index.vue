<template>
  <div class="guanjian-zhibiao">
    <ScreenSubtitle name="关键指标" :showExpirationDate="true" />
    <div class="content-wrap">
      <div class="health-row">
        <div class="health-item" v-for="item in healthItems" :key="item.label">
          <div class="health-value" :style="{ color: item.color }">{{ item.value }}</div>
          <div class="health-label">{{ item.label }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ScreenSubtitle from '@/components/ScreenSubtitle/index.vue'
import { getComprehensiveIndicators } from '@/api/bridge'

export default {
  name: 'GuanJianZhiBiao',
  components: { ScreenSubtitle },
  data() {
    return {
      healthItems: []
    }
  },
  async mounted() {
    const res = await getComprehensiveIndicators()
    if (res.code === 200) {
      const d = res.data
      this.healthItems = [
        { label: '优秀', value: d.healthExcellent, color: '#67C23A' },
        { label: '良好', value: d.healthGood, color: '#409EFF' },
        { label: '一般', value: d.healthNormal, color: '#E6A23C' },
        { label: '较差', value: d.healthPoor, color: '#F56C6C' }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.guanjian-zhibiao {
  width: 490px;
}

.content-wrap {
  padding: 12px 16px;
}

.health-row {
  display: flex;
  justify-content: space-around;
  gap: 8px;
}

.health-item {
  text-align: center;
  flex: 1;
  padding: 10px 8px;
  background: rgba(8, 32, 68, 0.5);
  border: 1px solid rgba(41, 94, 151, 0.3);
  border-radius: 6px;
}

.health-value {
  font-size: 34px;
  font-weight: 500;
  font-family: 'YJSZ';
  line-height: 1.14;
}

.health-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 2px;
}
</style>

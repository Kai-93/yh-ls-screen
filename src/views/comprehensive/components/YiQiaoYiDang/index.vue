<template>
  <div class="yiqiaoyidang">
    <ScreenSubtitle name="一桥一档" />
    <div class="content-wrap">
      <div
        class="bridge-card"
        v-for="bridge in bridgeList"
        :key="bridge.id"
        :class="{ active: selectedId === bridge.id }"
        @click="selectBridge(bridge)"
      >
        <div class="card-header">
          <span class="bridge-name" @click.stop="showDetail(bridge)">{{ bridge.name }}</span>
          <span class="health-tag" :class="'health-' + bridge.healthStatus">{{ bridge.healthStatus }}</span>
        </div>
        <div class="card-body">
          <span>{{ bridge.bridgeType }} | {{ bridge.structureType }}</span>
        </div>
        <div class="card-footer">
          <span>养护类别：{{ bridge.maintenanceCategory }}</span>
          <span>桥龄：{{ bridge.bridgeAge }}年</span>
        </div>
      </div>
    </div>

    <!-- 桥梁详情弹窗 -->
    <ProDialog :visible.sync="detailVisible" :title="detailBridge ? detailBridge.name : ''" width="700px">
      <div v-if="detailData" class="detail-content">
        <el-tabs v-model="activeTab" type="border-card">
          <el-tab-pane label="设计资料" name="design">
            <div class="info-grid">
              <div class="info-item"><span class="label">设计单位：</span>{{ detailData.designInfo.designUnit }}</div>
              <div class="info-item"><span class="label">设计荷载：</span>{{ detailData.designInfo.designLoad }}</div>
              <div class="info-item"><span class="label">抗震等级：</span>{{ detailData.designInfo.seismicGrade }}</div>
              <div class="info-item"><span class="label">桥长：</span>{{ detailData.length }}m</div>
              <div class="info-item"><span class="label">桥宽：</span>{{ detailData.width }}m</div>
              <div class="info-item"><span class="label">跨径：</span>{{ detailData.span }}</div>
            </div>
          </el-tab-pane>
          <el-tab-pane label="养护记录" name="maintenance">
            <el-table :data="detailData.maintenanceRecords" size="mini" style="width:100%">
              <el-table-column prop="date" label="日期" width="110" />
              <el-table-column prop="type" label="类型" width="90" />
              <el-table-column prop="content" label="内容" />
              <el-table-column prop="status" label="状态" width="80" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="检查记录" name="inspection">
            <el-table :data="detailData.inspectionRecords" size="mini" style="width:100%">
              <el-table-column prop="date" label="日期" width="110" />
              <el-table-column prop="type" label="类型" width="90" />
              <el-table-column prop="inspector" label="检查人" width="80" />
              <el-table-column prop="result" label="结果" width="60" />
              <el-table-column prop="score" label="评分" width="60" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="病害记录" name="defect">
            <el-table :data="detailData.defectRecords" size="mini" style="width:100%">
              <el-table-column prop="type" label="类型" width="90" />
              <el-table-column prop="location" label="位置" />
              <el-table-column prop="severity" label="严重程度" width="80" />
              <el-table-column prop="status" label="状态" width="80" />
              <el-table-column prop="date" label="发现日期" width="110" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="监测信息" name="monitor">
            <div class="info-grid">
              <div class="info-item"><span class="label">监测状态：</span>{{ detailData.monitoringInfo.hasMonitor ? '已布设' : '未布设' }}</div>
              <div class="info-item"><span class="label">传感器数量：</span>{{ detailData.monitoringInfo.sensorCount }}个</div>
              <div class="info-item"><span class="label">最新数据：</span>{{ detailData.monitoringInfo.lastDataTime }}</div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </ProDialog>
  </div>
</template>

<script>
import ScreenSubtitle from '@/components/ScreenSubtitle/index.vue'
import ProDialog from '@/components/ProDialog/index.vue'
import { getBridgeList, getBridgeDetail } from '@/api/bridge'

export default {
  name: 'YiQiaoYiDang',
  components: { ScreenSubtitle, ProDialog },
  data() {
    return {
      bridgeList: [],
      selectedId: null,
      detailVisible: false,
      detailBridge: null,
      detailData: null,
      activeTab: 'design'
    }
  },
  async mounted() {
    const res = await getBridgeList()
    if (res.code === 200) {
      this.bridgeList = res.data
    }
  },
  methods: {
    selectBridge(bridge) {
      this.selectedId = bridge.id
      this.$emit('selectBridge', bridge.id)
    },
    async showDetail(bridge) {
      this.detailBridge = bridge
      this.activeTab = 'design'
      const res = await getBridgeDetail(bridge.id)
      if (res.code === 200) {
        this.detailData = res.data
        this.detailVisible = true
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.yiqiaoyidang {
  width: 490px;
}

.content-wrap {
  padding: 8px 16px;
  max-height: 380px;
  overflow-y: auto;
}

.bridge-card {
  background: rgba(8, 32, 68, 0.5);
  border: 1px solid rgba(41, 94, 151, 0.3);
  border-radius: 6px;
  padding: 10px 14px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: all 0.3s;

  &:hover,
  &.active {
    border-color: #409EFF;
    background: rgba(64, 158, 255, 0.1);
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bridge-name {
  font-size: 14px;
  font-weight: 600;
  color: #8dccf5;
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: rgba(141, 204, 245, 0.4);
  text-underline-offset: 3px;
  &:hover { color: #409EFF; }
}

.health-tag {
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 3px;
  &.health-优秀 { background: #67C23A; color: #fff; }
  &.health-良好 { background: #409EFF; color: #fff; }
  &.health-一般 { background: #E6A23C; color: #fff; }
  &.health-较差 { background: #F56C6C; color: #fff; }
}

.card-body {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 4px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 4px;
}

.detail-content {
  ::v-deep .el-tabs {
    background: transparent;
    border-color: #295e97;
    .el-tabs__header { background: rgba(8, 32, 68, 0.5); }
    .el-tabs__item { color: rgba(255, 255, 255, 0.6); &.is-active { color: #409EFF; } }
    .el-tabs__content { padding: 12px; color: #fff; }
  }

  ::v-deep .el-table {
    background: transparent;
    color: #fff;
    &::before { background-color: #295e97; }
    th { background: rgba(8, 32, 68, 0.7); color: #8dccf5; border-color: #295e97; }
    td { background: transparent; border-color: rgba(41, 94, 151, 0.3); }
    tr:hover td { background: rgba(64, 158, 255, 0.1); }
  }
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.info-item {
  font-size: 13px;
  .label {
    color: rgba(255, 255, 255, 0.5);
  }
}
</style>

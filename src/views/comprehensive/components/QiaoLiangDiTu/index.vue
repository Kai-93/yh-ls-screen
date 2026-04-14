<template>
  <div class="map-container" id="bridgeMap">
    <div class="search-panel">
      <el-input
        v-model="keyword"
        placeholder="搜索桥梁名称"
        prefix-icon="el-icon-search"
        size="small"
        clearable
        @input="handleSearch"
      />
      <el-select v-model="filterType" placeholder="桥梁类型" size="small" clearable @change="handleFilter">
        <el-option label="梁桥" value="梁桥" />
        <el-option label="拱桥" value="拱桥" />
        <el-option label="斜拉桥" value="斜拉桥" />
        <el-option label="悬索桥" value="悬索桥" />
      </el-select>
    </div>
    <div class="bridge-info-panel" v-if="selectedBridge">
      <div class="info-header">
        <span class="bridge-name">{{ selectedBridge.name }}</span>
        <span class="health-tag" :class="'health-' + selectedBridge.healthStatus">{{ selectedBridge.healthStatus }}</span>
      </div>
      <div class="info-row">
        <span>桥型：{{ selectedBridge.bridgeType }}</span>
        <span>桥龄：{{ selectedBridge.bridgeAge }}年</span>
      </div>
      <div class="info-row">
        <span>跨径：{{ selectedBridge.span }}</span>
        <span>桥长：{{ selectedBridge.length }}m</span>
      </div>
      <div class="info-row">
        <span>养护类别：{{ selectedBridge.maintenanceCategory }}</span>
        <span>病害数：{{ selectedBridge.defectCount }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { getBridgeList } from '@/api/bridge'

export default {
  name: 'QiaoLiangDiTu',
  data() {
    return {
      map: null,
      keyword: '',
      filterType: '',
      bridgeList: [],
      selectedBridge: null,
      markers: []
    }
  },
  async mounted() {
    await this.loadBridgeData()
    this.initMap()
  },
  beforeDestroy() {
    if (this.map) {
      this.map.remove()
    }
  },
  methods: {
    async loadBridgeData() {
      const res = await getBridgeList()
      if (res.code === 200) {
        this.bridgeList = res.data
      }
    },
    initMap() {
      this.map = new maplibregl.Map({
        container: 'bridgeMap',
        style: {
          version: 8,
          sources: {
            osm: {
              type: 'raster',
              tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
              tileSize: 256,
              attribution: '© OpenStreetMap'
            }
          },
          layers: [
            {
              id: 'osm',
              type: 'raster',
              source: 'osm'
            }
          ]
        },
        center: [119.92, 28.45],
        zoom: 8,
        attributionControl: false
      })

      this.map.on('load', () => {
        this.addBridgeMarkers()
      })
    },
    addBridgeMarkers() {
      this.clearMarkers()

      const bridges = this.getFilteredBridges()
      bridges.forEach(bridge => {
        const el = document.createElement('div')
        el.className = 'bridge-marker'
        el.style.cssText = 'width:16px;height:16px;background:#409EFF;border:2px solid #fff;border-radius:50%;cursor:pointer;'

        if (bridge.healthStatus === '较差') {
          el.style.background = '#F56C6C'
        } else if (bridge.healthStatus === '一般') {
          el.style.background = '#E6A23C'
        }

        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([bridge.lng, bridge.lat])
          .addTo(this.map)

        el.addEventListener('click', () => {
          this.selectedBridge = bridge
          this.map.flyTo({ center: [bridge.lng, bridge.lat], zoom: 12 })
        })

        this.markers.push(marker)
      })
    },
    clearMarkers() {
      this.markers.forEach(m => m.remove())
      this.markers = []
    },
    getFilteredBridges() {
      let list = this.bridgeList
      if (this.keyword) {
        list = list.filter(b => b.name.includes(this.keyword))
      }
      if (this.filterType) {
        list = list.filter(b => b.bridgeType === this.filterType)
      }
      return list
    },
    handleSearch() {
      this.addBridgeMarkers()
    },
    handleFilter() {
      this.addBridgeMarkers()
    },
    focusBridge(id) {
      const bridge = this.bridgeList.find(b => b.id === id)
      if (bridge && this.map) {
        this.selectedBridge = bridge
        this.map.flyTo({ center: [bridge.lng, bridge.lat], zoom: 13 })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.map-container {
  width: 1920px;
  height: 1080px;
  position: relative;
}

.search-panel {
  position: absolute;
  top: 220px;
  left: 563px;
  z-index: 10;
  display: flex;
  gap: 8px;

  ::v-deep .el-input {
    width: 200px;
    .el-input__inner {
      background: rgba(8, 32, 68, 0.85);
      border: 1px solid #295e97;
      color: #fff;
    }
  }

  ::v-deep .el-select {
    width: 140px;
    .el-input__inner {
      background: rgba(8, 32, 68, 0.85);
      border: 1px solid #295e97;
      color: #fff;
    }
  }
}

.bridge-info-panel {
  position: absolute;
  bottom: 356px;
  left: 540px;
  z-index: 10;
  background: rgba(8, 32, 68, 0.9);
  border: 1px solid #295e97;
  border-radius: 8px;
  padding: 16px;
  min-width: 320px;
  color: #fff;
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.bridge-name {
  font-size: 16px;
  font-weight: 600;
  color: #8dccf5;
}

.health-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  &.health-优秀 { background: #67C23A; }
  &.health-良好 { background: #409EFF; }
  &.health-一般 { background: #E6A23C; }
  &.health-较差 { background: #F56C6C; }
}

.info-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4px;
}
</style>

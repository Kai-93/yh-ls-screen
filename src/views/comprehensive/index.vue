<template>
  <div class="container">
    <Layout>
      <template #header>
        <HeaderLayout>
          <template #left>
            <div class="header-left">
              <span class="org-name">丽水公路养护中心</span>
            </div>
          </template>
          <template #middle>
            <Logo leftTitle="丽水公路" rightTitle="综合看板" />
          </template>
          <template #right>
            <div class="right-menu">
              <div class="header-decoration-wrap">
                <TimeCounter />
                <FullScreen />
              </div>
            </div>
          </template>
        </HeaderLayout>
      </template>
      <template #back>
        <QiaoLiangDiTu ref="refBridgeMap" />
      </template>
      <template #top>
        <HeaderTop class="animeTop" />
      </template>
      <template #bottom>
        <YingYongChangJing class="animeBottom" />
      </template>
      <template #left>
        <GuanJianZhiBiao />
        <YiQiaoYiDang @selectBridge="handleSelectBridge" />
        <QiaoLiangXinXiTongJi />
      </template>
      <template #right>
        <BingHaiChuZhi />
        <XunJianQingKuang />
        <YangHuGongChengTongJi />
      </template>
    </Layout>
    <WaterMaker />
  </div>
</template>

<script>
import Layout from '@/components/Layout/aside.vue'
import { HeaderLayout, Logo, TimeCounter } from '@/components/Header/index.js'
import FullScreen from '@/components/FullScreen/index.vue'
import YingYongChangJing from '@/components/YingYongChangJing/index.vue'
import WaterMaker from '@/components/Watermaker/index.vue'

import QiaoLiangDiTu from './components/QiaoLiangDiTu/index.vue'
import HeaderTop from './components/HeaderTop/index.vue'
import GuanJianZhiBiao from './components/GuanJianZhiBiao/index.vue'
import YiQiaoYiDang from './components/YiQiaoYiDang/index.vue'
import QiaoLiangXinXiTongJi from './components/QiaoLiangXinXiTongJi/index.vue'
import BingHaiChuZhi from './components/BingHaiChuZhi/index.vue'
import XunJianQingKuang from './components/XunJianQingKuang/index.vue'
import YangHuGongChengTongJi from './components/YangHuGongChengTongJi/index.vue'

export default {
  name: 'ComprehensiveDashboard',
  components: {
    Layout,
    HeaderLayout,
    Logo,
    TimeCounter,
    FullScreen,
    YingYongChangJing,
    WaterMaker,
    QiaoLiangDiTu,
    HeaderTop,
    GuanJianZhiBiao,
    YiQiaoYiDang,
    QiaoLiangXinXiTongJi,
    BingHaiChuZhi,
    XunJianQingKuang,
    YangHuGongChengTongJi
  },
  methods: {
    handleSelectBridge(id) {
      this.$refs.refBridgeMap.focusBridge(id)
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 0;
  width: 1920px;

  ::v-deep .bottomLayout {
    height: auto !important;
  }
}

.header-left {
  display: flex;
  align-items: center;
  height: 50%;
  padding-left: 30px;
}

.org-name {
  color: rgba(255, 255, 255, 0.85);
  font-size: 16px;
  font-weight: 700;
  cursor: default;
}

.right-menu {
  width: 100%;
  height: 100%;
  position: relative;
  display: inline-block;

  .header-decoration-wrap {
    height: 50%;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 29px;
    font-size: 14px;
    position: relative;
  }
}
</style>

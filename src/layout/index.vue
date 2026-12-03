<template>
  <el-container class="min-hg100">
    <ComNav></ComNav>
    <el-container style="overflow-y: auto">
      <el-header>
        <ComHeader></ComHeader>
      </el-header>
      <div class="pd-t10 pd-b10 pd-l20 pd-r20 bor-gray breadcrumb-wrap">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item v-for="(item, index) in currentRouteArr" :key="index">
            {{ item.meta.title }}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <el-main style="overflow: hidden">
        <router-view></router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ComNav from '@/layout/ComNav.vue'
import ComHeader from '@/layout/ComHeader.vue'
// 获取路由
const router = useRoute()
// 当前路由
const currentRouteArr = ref([])
watch(
  () => router,
  (newRoute, oldRoute) => {
    currentRouteArr.value = newRoute.matched
  },
  { deep: true, immediate: true }
)
</script>

<style lang="scss" scoped>
.el-main {
  border: 20px solid #ebeef5;
}
</style>

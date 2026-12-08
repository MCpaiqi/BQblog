<script setup lang="ts" name="TeekLayoutProvider">
import Teek from "vitepress-theme-teek";
import ContributeChart from "./ContributeChart.vue";
import NotFound from "./404.vue";
import ReadingProgress from "./ReadingProgress.vue";
import LiquidGlassFilter from "./LiquidGlassFilter.vue";
</script>

<template>
  <Teek.Layout>
    <template #layout-top>
      <LiquidGlassFilter />
      <ReadingProgress />
    </template>

    <template #teek-archives-top-before>
      <ContributeChart />
    </template>

    <template #not-found>
      <NotFound />
    </template>
  </Teek.Layout>
</template>

<style lang="scss">
.tk-my.is-circle-bg {
  margin-bottom: 20px;

  .tk-my__avatar.circle-rotate {
    margin-top: 200px;
  }
}
</style>

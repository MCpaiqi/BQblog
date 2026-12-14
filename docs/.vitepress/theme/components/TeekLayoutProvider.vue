<script setup lang="ts" name="TeekLayoutProvider">
import Teek from "vitepress-theme-teek";
import ContactLinks from "./ContactLinks.vue";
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

    <template #teek-home-card-my-avatar-after>
      <ContactLinks class="blogger-links" />
    </template>

    <template #teek-footer-info-before>
      <ContactLinks class="footer-links tk-wallpaper-outside" />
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
.footer-links {
  justify-content: center;
  padding: 0 16px;
  margin-bottom: 10px;
}

.tk-my.is-circle-bg {
  margin-bottom: 20px;

  .tk-my__avatar.circle-rotate {
    margin-top: 200px;
  }
}
</style>

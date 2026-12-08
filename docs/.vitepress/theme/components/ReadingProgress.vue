<script setup lang="ts" name="ReadingProgress">
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { useData, useRoute } from "vitepress";

const { frontmatter } = useData();
const route = useRoute();

const progress = ref(0);
let rafId: number | null = null;

const isArticlePage = computed(() => {
  const layout = frontmatter.value.layout;
  return layout !== "home" && frontmatter.value.article !== false;
});

const updateProgress = () => {
  rafId = null;
  if (!isArticlePage.value) {
    progress.value = 0;
    return;
  }
  const docEl = document.documentElement;
  const scrollTop = window.scrollY || docEl.scrollTop;
  const scrollable = docEl.scrollHeight - window.innerHeight;
  progress.value = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
};

const onScroll = () => {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(updateProgress);
};

watch(
  () => route.path,
  () => {
    progress.value = 0;
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(updateProgress);
    }
  }
);

onMounted(() => {
  updateProgress();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (rafId !== null) window.cancelAnimationFrame(rafId);
});
</script>

<template>
  <div v-if="isArticlePage" class="bq-reading-progress" aria-hidden="true">
    <div
      class="bq-reading-progress__bar"
      :style="{ transform: `scaleX(${progress})` }"
    />
  </div>
</template>

<style scoped lang="scss">
.bq-reading-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 999;
  pointer-events: none;
  background: transparent;

  &__bar {
    width: 100%;
    height: 100%;
    transform-origin: left center;
    background: linear-gradient(
      90deg,
      var(--vp-c-brand-1),
      var(--vp-c-brand-2),
      color-mix(in srgb, var(--vp-c-brand-1) 70%, #a855f7)
    );
    box-shadow: 0 0 10px color-mix(in srgb, var(--vp-c-brand-1) 55%, transparent);
    will-change: transform;
  }
}
</style>

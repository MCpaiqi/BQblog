<script setup lang="ts" name="LiquidGlassFilter">
import { onMounted, onBeforeUnmount } from "vue";

const GLASS_SELECTOR =
  ".tk-post-item-list, .tk-post-item-card, .tk-page-card, .contribute__chart, .sponsor-card, .error-page__card";

let rafId: number | null = null;
let lastEvent: PointerEvent | null = null;
let activeEl: HTMLElement | null = null;

const updateSpecular = () => {
  rafId = null;
  if (!lastEvent) return;
  const target = (lastEvent.target as HTMLElement | null)?.closest?.(GLASS_SELECTOR) as HTMLElement | null;

  if (activeEl && activeEl !== target) {
    activeEl.style.removeProperty("--lg-active");
  }

  activeEl = target;
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const x = ((lastEvent.clientX - rect.left) / rect.width) * 100;
  const y = ((lastEvent.clientY - rect.top) / rect.height) * 100;
  target.style.setProperty("--lg-x", `${x.toFixed(1)}%`);
  target.style.setProperty("--lg-y", `${y.toFixed(1)}%`);
  target.style.setProperty("--lg-active", "1");
};

const onPointerMove = (e: PointerEvent) => {
  if (e.pointerType === "touch") return;
  lastEvent = e;
  if (rafId === null) {
    rafId = window.requestAnimationFrame(updateSpecular);
  }
};

const onPointerLeave = () => {
  if (activeEl) {
    activeEl.style.removeProperty("--lg-active");
    activeEl = null;
  }
};

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("pointermove", onPointerMove);
  document.removeEventListener("pointerleave", onPointerLeave);
  if (rafId !== null) window.cancelAnimationFrame(rafId);
});
</script>

<template>
  <!-- Hidden SVG optical refraction filters for iOS 26 Liquid Glass -->
  <svg
    class="bq-liquid-svg"
    width="0"
    height="0"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <!-- Subtle liquid lens refraction for floating navbar & pills -->
      <filter
        id="bq-liquid-refract"
        x="-10%"
        y="-10%"
        width="120%"
        height="120%"
        color-interpolation-filters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.008 0.012"
          numOctaves="2"
          seed="3"
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation="2" result="softNoise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="softNoise"
          scale="18"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      <!-- Ultra-gentle refraction for large content cards -->
      <filter
        id="bq-liquid-refract-soft"
        x="-5%"
        y="-5%"
        width="110%"
        height="110%"
        color-interpolation-filters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.004 0.006"
          numOctaves="1"
          seed="9"
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation="3" result="softNoise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="softNoise"
          scale="8"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  </svg>
</template>

<style scoped>
.bq-liquid-svg {
  position: fixed;
  width: 0;
  height: 0;
  pointer-events: none;
  overflow: hidden;
}
</style>

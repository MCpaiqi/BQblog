<script setup lang="ts">
import { withBase, useRouter } from "vitepress";

const router = useRouter();
const ns = "error-page";

const goBack = () => {
  if (typeof window !== "undefined" && window.history.length > 1) {
    window.history.back();
  } else {
    router.go("/");
  }
};
</script>

<template>
  <div :class="[ns, 'flx-center']">
    <div :class="`${ns}__card`">
      <img :src="withBase('/404.png')" :class="`${ns}__img`" alt="404 Not Found" />
      <div :class="[`${ns}__detail`, 'flx-column']">
        <span :class="`${ns}__badge`">PAGE NOT FOUND</span>
        <h2>404</h2>
        <h4>抱歉，您访问的页面不存在或已被移动</h4>
        <div :class="`${ns}__actions`">
          <button class="btn-primary" @click="router.go('/')">返回首页</button>
          <button class="btn-secondary" @click="goBack">返回上一页</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
$namespace: error-page;

.#{$namespace} {
  width: 100%;
  min-height: calc(100vh - var(--vp-nav-height));
  padding: 32px 20px;

  &__card {
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 64px;
    max-width: 860px;
    width: 100%;
    padding: 48px 56px;
    border-radius: var(--bq-radius-lg, 22px);
    background: var(--bq-glass-bg, var(--vp-c-bg-elv));
    backdrop-filter: blur(22px) saturate(195%);
    -webkit-backdrop-filter: blur(22px) saturate(195%);
    border: 1px solid var(--bq-glass-border, var(--vp-c-divider));
    outline: 1px solid var(--bq-glass-border-outer, transparent);
    box-shadow: var(--bq-glass-shadow, 0 12px 32px rgba(0, 0, 0, 0.08));

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      opacity: calc(var(--lg-active, 0) * 1);
      background: radial-gradient(
        380px circle at var(--lg-x, 50%) var(--lg-y, 50%),
        var(--bq-lg-sheen-color, rgba(255, 255, 255, 0.4)),
        transparent 65%
      );
      transition: opacity 0.35s ease;
    }
  }

  &__img {
    max-width: 280px;
    width: 100%;
    height: auto;
    user-select: none;
  }

  &__badge {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.12em;
    padding: 4px 12px;
    border-radius: 999px;
    color: var(--vp-c-brand-1);
    background: color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent);
    margin-bottom: 12px;
  }

  &__detail {
    align-items: flex-start;

    h2 {
      font-size: 64px;
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1;
      background: linear-gradient(135deg, var(--vp-c-brand-1), var(--vp-c-brand-2));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    h4 {
      margin: 14px 0 28px;
      font-size: 16px;
      font-weight: 400;
      color: var(--vp-c-text-2);
      line-height: 1.6;
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;

    button {
      height: 40px;
      padding: 0 22px;
      border-radius: var(--bq-radius-pill, 999px);
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: transform 0.32s var(--bq-ease-spring, ease), box-shadow 0.28s ease, background-color 0.22s ease, border-color 0.22s ease;
      user-select: none;

      &:hover {
        transform: translateY(-2px);
      }
    }

    .btn-primary {
      color: #ffffff;
      font-weight: 600;
      background: color-mix(in srgb, var(--vp-c-brand-1) 88%, #1d4ed8);
      border: 1px solid transparent;
      box-shadow: 0 6px 16px -4px color-mix(in srgb, var(--vp-c-brand-1) 50%, transparent);

      &:hover {
        background: var(--vp-c-brand-2);
      }
    }

    .btn-secondary {
      color: var(--vp-c-text-1);
      background: transparent;
      border: 1px solid var(--bq-glass-border, var(--vp-c-divider));

      &:hover {
        border-color: var(--vp-c-brand-1);
        color: var(--vp-c-brand-1);
      }
    }
  }

  @media (max-width: 768px) {
    &__card {
      flex-direction: column;
      gap: 32px;
      padding: 36px 24px;
      text-align: center;
    }

    &__img {
      max-width: 210px;
    }

    &__detail {
      align-items: center;
    }

    &__actions {
      justify-content: center;
    }
  }
}
</style>

---
title: 支持这个项目
date: 2025-08-06 23:53:30
sidebar: false
article: false
outline: false
---

如果你觉得我的博客内容对你有帮助，欢迎请我喝杯咖啡 ☕️

- Star 我的博客仓库 [BQblog](https://github.com/MCpaiqi/BQblog) 🚀
- 通过以下任意方式进行赞赏，感谢你的支持！❤️

<div class="sponsor-grid">
  <div class="sponsor-card">
    <div class="sponsor-card__label">微信赞赏</div>
    <img src="/qrcode/wechat-sponsor.jpg" alt="WeChat Sponsor QRcode" />
  </div>
  <div class="sponsor-card">
    <div class="sponsor-card__label">微信支付</div>
    <img src="/qrcode/wechat-pay.jpg" alt="WeChat QRcode" />
  </div>
  <div class="sponsor-card">
    <div class="sponsor-card__label">支付宝</div>
    <img src="/qrcode/alipay.jpg" alt="Alipay QRcode" />
  </div>
</div>

## 致谢

❤️ 感谢支持我的每一位朋友！

❤️ 本博客使用 [VitePress Theme Teek](https://github.com/Kele-Bingtang/vitepress-theme-teek) 搭建。

<style scoped>
.sponsor-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 20px;
  margin: 28px 0 36px;
}

.sponsor-card {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 22px 18px 24px;
  border-radius: var(--bq-radius-lg, 22px);
  background: var(--bq-glass-bg, var(--vp-c-bg-elv));
  backdrop-filter: blur(20px) saturate(190%);
  -webkit-backdrop-filter: blur(20px) saturate(190%);
  border: 1px solid var(--bq-glass-border, var(--vp-c-divider));
  outline: 1px solid var(--bq-glass-border-outer, transparent);
  box-shadow: var(--bq-glass-shadow, 0 6px 20px rgba(0, 0, 0, 0.06));
  transition: transform 0.35s var(--bq-ease-spring, cubic-bezier(0.32, 0.72, 0, 1)), border-color 0.28s ease, box-shadow 0.35s ease;
}

.sponsor-card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: calc(var(--lg-active, 0) * 1);
  background: radial-gradient(
    280px circle at var(--lg-x, 50%) var(--lg-y, 50%),
    var(--bq-lg-sheen-color, rgba(255, 255, 255, 0.4)),
    transparent 65%
  );
  transition: opacity 0.35s ease;
}

.sponsor-card:hover {
  transform: translateY(-4px) scale(1.01);
  border-color: var(--bq-glass-border-hover, var(--vp-c-brand-1));
  box-shadow: var(--bq-glass-shadow-hover, 0 14px 28px rgba(0, 0, 0, 0.1));
}

.sponsor-card__label {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-bottom: 14px;
}

.sponsor-card img {
  width: 180px;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
  margin: 0;
}
</style>

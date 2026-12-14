<script setup>
import { computed, ref } from 'vue'
import { aiOrders, byTask, byTool, digitalOrders, percent, snapshot } from '../serviceStats.mjs'

const showTools = ref(false)
const items = computed(() => showTools.value ? byTool : byTask)
const share = percent(aiOrders, digitalOrders)
</script>

<template>
  <figure class="experience">
    <figcaption>
      <span><strong>{{ aiOrders }}</strong> 笔 AI 技术服务订单</span>
      <div class="switch" role="group" aria-label="订单分类方式">
        <button type="button" :aria-pressed="!showTools" @click="showTools = false">按任务</button>
        <button type="button" :aria-pressed="showTools" @click="showTools = true">按工具</button>
      </div>
    </figcaption>
    <div class="charts">
      <div class="overview">
        <div class="dial">
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <circle class="track" cx="80" cy="80" r="67" />
            <circle class="arc" cx="80" cy="80" r="67" pathLength="100"
              transform="rotate(-90 80 80)" :stroke-dasharray="(aiOrders / digitalOrders * 100) + ' 100'" />
            <circle class="ticks" cx="80" cy="80" r="54" pathLength="100" stroke-dasharray=".25 1.75" />
          </svg>
          <span>{{ share }}</span>
        </div>
        <div>AI 技术服务占比<br /><small>共 {{ digitalOrders }} 笔数字订单</small></div>
      </div>
      <ul class="distribution" :class="{ tasks: !showTools }" aria-live="polite" aria-atomic="true" :aria-label="showTools ? '按工具统计' : '按任务统计'">
        <li v-for="row in items" :key="row.name">
          <div class="measure">
            <span>{{ row.name }}</span>
            <span><b>{{ row.count }}</b> 笔</span>
            <span>{{ percent(row.count, aiOrders) }}</span>
          </div>
          <div class="bar" aria-hidden="true"><i :style="{width: percent(row.count, aiOrders)}"></i></div>
          <small v-if="row.detail">{{ row.detail }}</small>
        </li>
      </ul>
    </div>
    <details>
      <summary>统计说明</summary>
      <p>依据 {{ snapshot }} 的闲鱼订单录屏，按列表位置和相邻画面去重，仅计入交易成功且未标记退款的付费数字订单。按订单计数，同一客户可有多笔订单，数据不代表企业客户数。</p>
      <p>环图以 {{ digitalOrders }} 笔数字订单为基数，条形图以其中 {{ aiOrders }} 笔 AI 技术服务为基数。按商品名称归类，含安装和接入的订单归入安装，Stata MCP 接入归入自动化。两种视图统计的是同一批订单。</p>
    </details>
  </figure>
</template>

<style scoped>
.experience {
  --blue: #2558cf;
  --ink: #152e54;
  --muted: #4a5f7e;
  --wash: rgba(250, 253, 255, .56);
  --track: rgba(65, 101, 165, .13);
  --bar: #345fd7;
  margin: 28px 0;
  padding: clamp(16px, 4vw, 28px);
  color: var(--ink);
  border: 1px solid var(--bq-glass-border);
  border-radius: var(--bq-radius-lg);
  background: var(--wash);
  box-shadow: var(--bq-lg-rim);
  font-variant-numeric: tabular-nums;
}

.dark .experience {
  --blue: #98b9ff;
  --ink: #e6eeff;
  --muted: #b3c6e5;
  --wash: rgba(15, 32, 59, .56);
  --track: rgba(160, 191, 238, .18);
  --bar: #84adff;
}

figcaption, .switch, .overview {
  display: flex;
  align-items: center;
}

figcaption {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 18px;
  font-weight: 600;
}

figcaption strong {
  color: var(--blue);
  font-size: 32px;
  letter-spacing: -.04em;
}

.switch {
  padding: 3px;
  border-radius: 12px;
  background: var(--track);
}

button {
  min-height: 34px;
  padding: 0 14px;
  font-size: 14px;
  line-height: 1.4;
  border-radius: 9px;
  color: var(--muted);
}

button[aria-pressed="true"] {
  color: var(--blue);
  background: var(--vp-c-bg);
  box-shadow: 0 1px 4px #0e285328;
}

button:hover, summary:hover { color: var(--blue); }
button:focus-visible, summary:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 3px;
}

.charts {
  display: grid;
  grid-template-columns: 30% 1fr;
  gap: 7%;
  align-items: center;
  margin: 20px 0;
}

.overview {
  text-align: center;
  flex-direction: column;
  gap: 6px;
  line-height: 1.7;
  font-size: 15px;
  font-weight: 600;
}

small, .measure > :last-child, details {
  font-size: 13px;
  color: var(--muted);
  font-weight: 400;
}

.dial {
  display: grid;
  place-items: center;
  width: min(100%, 166px);
  flex-shrink: 0;
  font-size: 26px;
  letter-spacing: -.04em;
  font-weight: 700;
}

.dial > * { grid-area: 1 / 1; }
.dial svg { width: 100%; fill: none; stroke-width: 14; }
.track { stroke: var(--track); }
.arc { stroke: var(--bar); }
.ticks { stroke-width: 3; stroke: var(--muted); opacity: .6; }

.distribution {
  list-style: none;
  display: grid;
  padding: 0;
  margin: 0;
  gap: 14px;
}

.measure {
  display: grid;
  grid-template-columns: 1fr auto 52px;
  align-items: baseline;
  text-align: right;
  font-size: 14px;
  line-height: 1.55;
  column-gap: 6px;
}

.measure > :first-child { text-align: left; }
.tasks .measure > :first-child { font-weight: 600; }
.tasks small { display: block; margin-top: 6px; line-height: 1.5; }
.tasks li:nth-child(2) { --bar: #09878b; }
.tasks li:nth-child(3) { --bar: #7961bf; }
.dark .tasks li:nth-child(2) { --bar: #56c9c2; }
.dark .tasks li:nth-child(3) { --bar: #b3a1ff; }
.bar {
  margin-top: 7px;
  background: var(--track);
  border-radius: 10px;
  height: 7px;
}

.bar i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--bar);
}

details {
  border-top: 1px solid var(--track);
  padding-top: 12px;
  line-height: 1.75;
}

summary { cursor: pointer; width: fit-content; }
details p { margin: 8px 0 0; }

@media (max-width: 700px) {
  .charts { grid-template-columns: 1fr; gap: 20px; }
  .overview { flex-direction: row; justify-content: center; text-align: left; gap: 14px; }
  .dial { width: 112px; font-size: 20px; }
}

@media (max-width: 480px) {
  .switch, .switch button { flex: 1; }
  .experience { margin-inline: -10px; }
  .distribution { padding-inline-end: 10px; }
  .measure { font-size: 13px; grid-template-columns: 1fr auto 45px; }
  .overview { gap: 10px; font-size: 14px; }
  .dial { width: 40%; font-size: clamp(16px, 5vw, 20px); }
  .tasks small { font-size: 12px; }
}
</style>

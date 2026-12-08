<script setup lang="ts" name="ContributeChart">
import * as echarts from "echarts";
import { ref, watch, nextTick, computed, useTemplateRef, onMounted, onBeforeUnmount } from "vue";
import { useData } from "vitepress";
import { formatDate, usePosts, useIntersectionObserver } from "vitepress-theme-teek";

const { isDark } = useData();
const posts = usePosts();

// 今天与一年前
const today = formatDate(new Date(), "yyyy-MM-dd");
const beforeOneYear = formatDate(new Date(Date.now() - 364 * 24 * 60 * 60 * 1000), "yyyy-MM-dd");

// 贡献图数据
const contributeList = computed<[string, number][]>(() => {
  const counts: Record<string, number> = {};

  posts.value.sortPostsByDate.forEach(item => {
    if (!item.date) return;
    const date = item.date.substring(0, 10);
    counts[date] = (counts[date] || 0) + 1;
  });

  return Object.entries(counts).reverse();
});

const totalLastYear = computed(() =>
  contributeList.value
    .filter(([date]) => date >= beforeOneYear && date <= today)
    .reduce((sum, [, count]) => sum + count, 0)
);

const chartRef = useTemplateRef<HTMLElement>("chartRef");
const contributeChart = ref<echarts.ECharts | null>(null);
let resizeObserver: ResizeObserver | null = null;

const buildOption = (data: [string, number][]) => {
  const dark = isDark.value;
  const textColor = dark ? "#9facba" : "#475569";
  const emptyCell = dark ? "#242834" : "#ebedf0";
  const cellBorder = dark ? "#1a1c24" : "#ffffff";

  return {
    tooltip: {
      backgroundColor: dark ? "rgba(22, 24, 31, 0.92)" : "rgba(255, 255, 255, 0.94)",
      borderColor: dark ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.08)",
      textStyle: {
        color: dark ? "#e2e8f0" : "#1e293b",
        fontSize: 13,
      },
      formatter: (params: any) => {
        const [date, count] = params.value || [];
        return `<div style="font-weight:600;margin-bottom:2px">${date}</div><div>${count || 0} 篇文章</div>`;
      },
    },
    visualMap: {
      show: false,
      min: 0,
      max: 5,
      inRange: {
        color: dark
          ? [emptyCell, "#1e3a5f", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"]
          : [emptyCell, "#dbeafe", "#93c5fd", "#60a5fa", "#3b82f6", "#2563eb"],
      },
    },
    calendar: {
      top: 32,
      left: "center",
      itemStyle: {
        color: emptyCell,
        borderWidth: 4,
        borderColor: cellBorder,
        borderRadius: 4,
        shadowBlur: 0,
      },
      cellSize: [18, 18],
      range: [beforeOneYear, today],
      splitLine: {
        show: true,
        lineStyle: {
          color: dark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.08)",
          width: 1,
        },
      },
      dayLabel: {
        firstDay: 7,
        nameMap: "ZH",
        color: textColor,
        fontSize: 12,
        margin: 8,
      },
      monthLabel: {
        color: textColor,
        fontSize: 12,
        margin: 8,
      },
      yearLabel: {
        show: false,
      },
    },
    series: {
      type: "heatmap",
      coordinateSystem: "calendar",
      data,
    },
  };
};

const renderChart = (data: [string, number][]) => {
  if (!chartRef.value) return;
  if (!contributeChart.value) {
    contributeChart.value = echarts.init(chartRef.value);
  }
  contributeChart.value.setOption(buildOption(data), true);
};

const { create } = useIntersectionObserver(
  chartRef,
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        requestAnimationFrame(() => {
          try {
            renderChart(contributeList.value);
          } catch (error) {
            console.error("初始化贡献图失败:", error);
          }
        });
      }
    });
  },
  0.1
);

watch(
  contributeList,
  async newValue => {
    await nextTick();
    renderChart(newValue);
  },
  { flush: "post" }
);

watch(isDark, async () => {
  await nextTick();
  renderChart(contributeList.value);
});

onMounted(() => {
  if (chartRef.value) {
    create();
    resizeObserver = new ResizeObserver(() => {
      contributeChart.value?.resize();
    });
    resizeObserver.observe(chartRef.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  if (contributeChart.value) {
    contributeChart.value.dispose();
    contributeChart.value = null;
  }
});
</script>

<template>
  <div class="contribute__chart">
    <div class="contribute__header">
      <span class="contribute__title">近一年文章更新记录</span>
      <span class="contribute__count">共 {{ totalLastYear }} 篇</span>
    </div>
    <div class="contribute__scroll">
      <div class="chart__box" ref="chartRef"></div>
    </div>
  </div>
</template>

<style lang="scss">
.tk-article-page.tk-archives {
  width: 100%;
  max-width: 1220px;
}

.tk-archives .contribute__chart {
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: 20px 24px 14px;
  margin-bottom: 24px;
  border-radius: var(--bq-radius-lg, 22px);
  background: var(--bq-glass-bg, var(--vp-c-bg-elv));
  backdrop-filter: blur(20px) saturate(190%);
  -webkit-backdrop-filter: blur(20px) saturate(190%);
  border: 1px solid var(--bq-glass-border, var(--vp-c-divider));
  outline: 1px solid var(--bq-glass-border-outer, transparent);
  box-shadow: var(--bq-glass-shadow, none);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: calc(var(--lg-active, 0) * 1);
    background: radial-gradient(
      360px circle at var(--lg-x, 50%) var(--lg-y, 50%),
      var(--bq-lg-sheen-color, rgba(255, 255, 255, 0.35)),
      transparent 65%
    );
    transition: opacity 0.35s ease;
  }
}

.tk-archives .contribute__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.tk-archives .contribute__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.tk-archives .contribute__count {
  font-size: 13px;
  padding: 2px 10px;
  border-radius: 999px;
  color: var(--vp-c-brand-1);
  background: color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent);
}

.tk-archives .contribute__scroll {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
}

.tk-archives .contribute__chart .chart__box {
  margin: auto;
  min-width: 960px;
  width: 100%;
  height: 210px;
}
</style>

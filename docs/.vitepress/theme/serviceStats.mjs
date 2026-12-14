// 2026-12-14 订单列表录屏。只保留汇总数，每笔订单按主要任务计一次。
// 同时包含安装与接入的订单归入安装，Stata MCP 归入自动化。
export const snapshot = '2026-12-14'
export const digitalOrders = 320
const tasks = [
  { name: '模型接入与配置', detail: '为 Claude 和 OpenCode 接入 DeepSeek 等模型' },
  { name: 'AI 工具安装与部署', detail: '安装 Codex、OpenCode、Claude Code 等工具' },
  { name: '数据分析自动化与集成', detail: '用 Stata 进行自动化分析，或通过 MCP 连接 Claude' },
]
const tools = [
  // 各列依次对应上方 tasks
  { name: 'Claude 接入与配置', counts: [150, 0, 0] },
  { name: 'OpenCode', counts: [56, 20, 0] },
  { name: 'Codex', counts: [0, 28, 0] },
  { name: 'Stata 自动化与 MCP', counts: [0, 0, 7] },
  { name: 'Claude Code 远程安装', counts: [0, 2, 0] },
  { name: '其他 AI 软件部署', counts: [0, 2, 0] },
]

const sum = values => values.reduce((total, value) => total + value, 0)
export const byTask = tasks.map((task, i) => ({
  ...task,
  count: sum(tools.map(tool => tool.counts[i])),
}))
export const byTool = tools.map(({ name, counts }) => ({ name, count: sum(counts) }))
export const aiOrders = sum(byTask.map(task => task.count))
export const percent = (value, total) => (100 * value / total).toFixed(1) + '%'

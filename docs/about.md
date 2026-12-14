---
title: 关于我
description: Lucian Zhuang 的技术服务记录与个人项目。面向团队提供 AI 工具接入、业务流程自动化、企业信息研究助手和 Web 原型开发服务。
layout: page
sidebar: false
article: false
---

<script setup>
import { useData, withBase } from 'vitepress'
import ContactLinks from './.vitepress/theme/components/ContactLinks.vue'
import ServiceStats from './.vitepress/theme/components/ServiceStats.vue'

const { theme } = useData()
</script>

<article class="profile">
  <img class="cover" src="/blog/bg1.webp" alt="" />
  <div class="intro">
    <img class="avatar" :src="withBase(theme.blogger.avatar)" alt="" />
    <h1>你好，我是 <span>{{ theme.blogger.name }}</span></h1>
    <p class="motto">{{ theme.blogger.slogan }}</p>

我是独立开发者，专注于 **AI 工具接入与业务自动化**。我帮团队配置开发环境，也能将每周重复的资料检索、数据核对和报告整理做成可试用的 Web 工具。

<div class="profile-actions">
  <a href="#联系我">沟通需求</a>
  <a :href="withBase('/lucian-zhuang-ai-services.pdf')" download>下载服务介绍 <span>PDF</span></a>
</div>

<ServiceStats />

## 企业合作

| 业务需求 | 可交付的成果 | 如何验收 |
| --- | --- | --- |
| 团队接入 AI 工具 | 为 Claude、Codex 或 OpenCode 配置模型和环境，整理配置说明 | 团队成员按文档在自己的环境中跑通约定任务 |
| 企业资料整理 | 将公开资料整理成带有来源链接的企业清单，生成市场报告初稿 | 抽查关键字段，核对原始来源和缺失项 |
| 业务流程自动化 | 对接现有 API，完成数据校验、去重、结果回写，保留处理日志 | 用正常、重复和缺失数据分别测试，核对结果和异常记录 |

### 个人项目示例 · Recon-AI 外贸市场情报工具

外贸调研往往要逐家搜索企业，再把资料和出处复制到表格里。我在 Recon-AI 中把搜索服务与大模型接起来。指定目标市场和行业后，工具会整理企业清单、保留信息来源，并生成可供复核的报告初稿。

<details class="background">
<summary>个人简介与技术能力</summary>

熟练使用 Codex、Claude 等 AI 工具辅助软件开发，具备需求拆解、任务编排、接口集成、问题排查与迭代验证经验，能自己搭建 AI 中转站等。

独立推进过外贸市场情报、链上数据分析等个人项目，能够结合业务需求开发 Web 原型、数据处理工具与定制工作流。注重功能验证、数据来源追踪和版本管理，持续推进项目从需求构想到可运行、可演示的版本。

- **AI 辅助开发** 熟练使用 Codex、Claude、ChatGPT 等 AI 工具开展需求分析、任务拆解、辅助编码、调试与代码审查，具备多模型协作和分阶段迭代经验，能够将业务需求转化为可执行、可验证的开发任务。
- **自动化工作流定制** 具备业务流程分析与自动化工作流搭建经验，能够围绕数据采集、信息提取、规则校验、接口调用、结果保存等环节设计流程，并结合脚本和现有接口减少重复性操作。
- **AI 应用与业务助手开发** 具备将大模型、搜索服务和业务数据结合的项目实践，可开发资料整理、企业信息分析、市场研究、报告及文案草稿生成等应用功能。
- **Web 应用与产品原型开发** 具备从需求梳理到可运行 Demo 的项目实践，能够借助 AI 工具完成业务页面、管理后台、数据展示、第三方接口集成及前后端联调，支持产品功能验证与持续迭代。
- **API 对接与数据处理** 具备第三方数据接口和模型接口集成经验，能够完成数据采集、字段映射、结构化整理与存储，并针对请求失败、调用限额、数据缺失等情况完善处理逻辑。
- **项目管理与交付验证** 熟悉 Git／GitHub 版本管理和分阶段开发流程，具有 Docker Compose 测试环境搭建实践，能够结合运行日志、接口检查、自动化测试和浏览器验证推进问题定位、修复与结果验收。

### 开发与维护服务

| 服务方向 | 可以提供的具体内容 |
| --- | --- |
| **AI 应用定制开发** | 根据业务需求搭建信息整理助手、研究工具、报告生成工具、内容生成与审核辅助功能 |
| **业务工作流定制** | 梳理人工操作步骤，设计数据输入、处理、校验、接口调用和结果回写流程，开发对应脚本或原型 |
| **网站与 Web 工具开发** | 产品展示网站、业务管理页面、数据看板、内部工具及可演示的 MVP |
| **第三方 API 与数据集成** | 对接模型服务、搜索服务和业务数据源，实现数据获取、转换、同步及展示 |
| **已有项目完善与维护** | 功能补充、接口联调、问题排查、缺陷修复、测试环境配置及开发文档整理 |

</details>

## 联系我

最想省下哪一步人工操作？发来一份脱敏样例，告诉我你正在使用的工具和期望的结果，我们一起确定试点范围与验收标准。

<ContactLinks class="profile-links" />

  </div>
</article>

<style scoped>
.profile {
  max-width: 900px;
  margin: clamp(24px, 5vw, 56px) auto 96px;
  width: calc(100% - 32px);
  overflow: hidden;
  border-radius: var(--bq-radius-lg);
  border: 1px solid var(--bq-glass-border);
  background: var(--bq-glass-bg);
  box-shadow: var(--bq-glass-shadow);
}

.cover {
  width: 100%;
  height: clamp(128px, 22vw, 184px);
  object-fit: cover;
  object-position: center 43%;
}

.intro {
  padding: 0 clamp(20px, 6vw, 52px) 28px;
}

.avatar {
  width: clamp(80px, 12vw, 96px);
  aspect-ratio: 1;
  object-fit: cover;
  position: relative;
  margin-top: clamp(-48px, -6vw, -40px);
  border-radius: 50%;
  border: 4px solid var(--vp-c-bg);
  box-shadow: var(--bq-glass-shadow);
}

h1 {
  margin-top: 18px;
  font-size: clamp(24px, 4vw, 36px);
  font-weight: 700;
  line-height: 1.3;
}

h1 span {
  white-space: nowrap;
}

p, li {
  line-height: 1.9;
}

p {
  margin-top: 18px;
}

.motto {
  margin-top: 4px;
  color: var(--vp-c-text-2);
}

h2 {
  position: relative;
  margin: 36px 0 16px;
  scroll-margin-top: 100px;
  font-size: 22px;
  line-height: 1.4;
  font-weight: 700;
}

.profile-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px clamp(12px, 4vw, 20px);
  margin-top: 20px;
}

.profile-actions a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  font-size: 14px;
  gap: 6px;
}

.profile-actions a:first-child {
  padding: 0 18px;
  border-radius: var(--bq-radius-pill);
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}

.profile-actions a:hover, summary:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.profile-actions span {
  border: 1px solid currentColor;
  border-radius: 4px;
  line-height: 1.4;
  font-size: 11px;
  padding: 0 4px;
}

h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 28px 0 0;
}

.background {
  margin-top: 28px;
  border-block: 1px solid var(--tk-line-color);
  padding: 18px 0;
}

summary {
  cursor: pointer;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

summary:focus-visible, .profile-actions a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}

.profile-links {
  margin-top: 16px;
}

ul {
  padding-left: 0;
}

li + li {
  border-top: 1px solid var(--tk-line-color);
  padding-top: 14px;
}

li {
  margin-top: 20px;
}

li strong {
  display: block;
  margin-bottom: 4px;
  font-size: 17px;
  font-weight: 600;
}

table {
  width: 100%;
  border-spacing: 0;
  border-collapse: separate;
  border: 1px solid var(--tk-line-color);
  border-radius: var(--bq-radius-md);
  overflow: hidden;
  line-height: 1.75;
  font-size: 15px;
  text-align: left;
}

th, td {
  padding: 13px 16px;
  vertical-align: top;
}

th {
  background: var(--vp-c-brand-soft);
}

td {
  border-top: 1px solid var(--tk-line-color);
}

td:first-child {
  white-space: nowrap;
  font-weight: 600;
}

@media (max-width: 700px) {
  table, tbody, tr, td {
    display: block;
  }

  thead {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  td {
    border: 0;
    padding: 0 14px 14px;
  }

  td:first-child {
    padding: 14px 14px 4px;
    white-space: normal;
    font-size: 16px;
  }

  td:nth-child(3)::before {
    content: "验收方式";
    margin-right: 8px;
    color: var(--vp-c-brand-1);
    font-weight: 600;
  }

  tr + tr {
    border-top: 1px solid var(--tk-line-color);
  }
}

</style>

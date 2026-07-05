const backgroundSection = {
  title: "背景锚定：非标消失不是终点，是范式切换的起点",
  points: [
    { label: "硬数据", text: "非标正在加速出清，机构资产配置结构被迫重构。" },
    { label: "政策推力", text: "长钱入市与长周期考核，引导资金从非标转向标准化资产。" },
    { label: "基煜的位置", text: "交易底座已就绪，缺的是投研侧的「显微镜 + 导航仪」。" }
  ],
  conclusion:
    "机构从「配非标躺赢」转向「配基金做组合」，投研工作量指数级上升，现有工具无法满足需求。基煜 AI 投研助手填补「基金零件级显微镜 + 配置导航仪」这一市场空白。"
};

const coreChain = {
  title: "产品内核：从「黑盒」到「白盒」的进化链",
  subtitle: "核心壁垒不是单一算法，而是全链路能力 · 点击查看详情",
  stages: [
    {
      id: 1,
      step: "①",
      name: "显微镜级透视",
      problem: "基金是黑盒，看不清底层和变动",
      capability: "穿透层（回归 + 调研 + 持仓递进）"
    },
    {
      id: 2,
      step: "②",
      name: "基金零件化",
      problem: "基金太多，不知如何筛选和分类",
      capability: "DNA标签化+基金深度归因质检"
    },
    {
      id: 3,
      step: "③",
      name: "决策白盒化",
      problem: "AI 方案是黑箱，不敢给 CIO 汇报",
      capability: "L1-L5 全链路溯源（需求→零件→选型→对照→压力测试）"
    },
    {
      id: 4,
      step: "④",
      name: "工作智能化",
      problem: "投研人效低，大量重复劳动",
      capability: "自定义编排 + 内嵌工具双引擎"
    }
  ]
};

const coreDetails = {
  1: {
    kernelName: "显微镜级透视",
    step: "①",
    advantageTitle: "基金穿透与变动监控（显微镜级）",
    title: "基金穿透与变动监控（显微镜级）",
    aiTag: "AI 暴露度计算",
    painPoint: "季报滞后 15-20 天，期间基金经理换人、风格漂移无人知晓。",
    solution: [
      "日频净值回归：利用每日净值反推风格暴露，实时计算「AI 暴露度」，填补季报滞后黑窗。",
      "调研情报网：基构云 265+ 场路演/年，捕捉经理异动，T+3 内发出预警。",
      "持仓递进穿透：季报披露后，拆解至个券/个股层面。"
    ],
    effect: "实现基金实时监控，掌握风格漂移、经理异动、规模臃肿、异常净值等异常情况",
    hasScenes: true
  },
  2: {
    kernelName: "基金零件化",
    step: "②",
    title: "DNA标签化与深度归因质检",
    solutionLabel: "DNA标签化与深度归因质检",
    aiTag: "DNA + 深度归因质检",
    painPoint: "基金太多，不知如何筛选和分类，难以快速匹配配置需求。",
    solution: [
      "DNA 标签化：基于基金实际用途，构建本金安全件/收益增厚件等零件标签。",
      "基金深度归因：L2 风格因子 + L3 经理 α 因子，拆解基金真实收益特征。"
    ],
    effect: "从数千只基金中快速圈选候选池，搭建符合约束的组合方案，辅助真正的选基决策。",
    hasScenes: true
  },
  3: {
    kernelName: "决策白盒化",
    step: "③",
    advantageTitle: "智能决策白盒化",
    title: "智能决策白盒化",
    aiTag: "双场景白盒输出",
    painPoint: "机构面临「决策信任危机」：传统 AI 方案黑箱，投研不敢向上汇报。",
    solution: [
      "非标替代白盒：上传非标合同 → AI 抽取特征 → 转化为配置约束 → 生成 L1-L5 白盒方案。",
      "通用配置白盒：任意场景输入需求 → AI 生成 L1-L5 白盒方案。",
      "白盒层级标准化：L1（需求回显）→ L2（零件拆解）→ L3（选型理由）→ L4（对照表）→ L5（压力测试），确保可汇报性。"
    ],
    effect: "提升决策信心与效率，向上汇报统一各方白盒语言，降低沟通成本。",
    hasScenes: true
  },
  4: {
    kernelName: "工作智能化",
    step: "④",
    advantageTitle: "投研逻辑AI化",
    title: "投研逻辑 AI 化",
    aiTag: "自定义编排 + 内嵌工具",
    painPoint:
      "重复性投研操作消耗大量人力，传统工具功能堆砌、模块割裂，腰尾部机构缺乏自动化、效率低易出错。",
    solutionLabel: "「自定义编排 + 内嵌工具」双引擎",
    solution: [
      "自定义工作流编排：配置 AI 任务流（归因→报告→推送），支持 Skill / Agent / MCP 组件。",
      "内嵌高频工具库：平台内置常用 AI 工具（如净值跟进、周报生成、基金池筛查），一键触发，无需配置，直接提升效率。",
      "工作流闭环：AI 任务结果自动同步至基构通交易台账，形成「投研→决策→交易」闭环。"
    ],
    effect:
      "理财子 FOF 台每周节省 4-6 小时、每月释放 50+ 小时，流程标准化降错，内嵌工具赋能腰尾部机构。",
    hasScenes: true
  }
};

function getDetailScenesHTML(id) {
  const detail = coreDetails[id];
  if (!detail || !detail.hasScenes) return "";
  if (id === 1 && typeof renderMicroscopeScenesHTML === "function") return renderMicroscopeScenesHTML();
  if (id === 2 && typeof renderPartScenesHTML === "function") return renderPartScenesHTML();
  if (id === 3 && typeof renderWhiteboxScenesHTML === "function") return renderWhiteboxScenesHTML();
  if (id === 4 && typeof renderWorkflowScenesHTML === "function") return renderWorkflowScenesHTML();
  return "";
}

function initDetailScenes(id) {
  const detail = coreDetails[id];
  if (!detail || !detail.hasScenes) return;
  if (id === 1 && typeof initMicroscopeDemo === "function") initMicroscopeDemo();
  if (id === 2 && typeof initPartDemo === "function") initPartDemo();
  if (id === 3 && typeof initWhiteboxDemo === "function") initWhiteboxDemo();
  if (id === 4 && typeof initWorkflowDemo === "function") initWorkflowDemo();
}

function highlightEffect(text) {
  return text
    .replace(/(\d+[\-+]?[\d.]*%?\+?)/g, '<strong class="effect-highlight">$1</strong>')
    .replace(/「([^」]+)」/g, '<strong class="effect-highlight">「$1」</strong>');
}

function renderBackground() {
  const container = document.getElementById("backgroundSection");
  if (!container) return;

  container.innerHTML = `
    <div class="proposal-section-header">
      <span class="proposal-chapter">一</span>
      <h2 class="proposal-section-title">${backgroundSection.title}</h2>
    </div>
    <ul class="background-points">
      ${backgroundSection.points
        .map(
          (p) => `
        <li class="background-point">
          <span class="background-point-label">${p.label}</span>
          <span class="background-point-text">${p.text}</span>
        </li>
      `
        )
        .join("")}
    </ul>
    <div class="conclusion-box">
      <span class="conclusion-label">结论</span>
      <p>${backgroundSection.conclusion}</p>
    </div>
  `;
}

function renderCoreChain() {
  const container = document.getElementById("coreChainSection");
  if (!container) return;

  container.innerHTML = `
    <div class="proposal-section-header">
      <span class="proposal-chapter">二</span>
      <h2 class="proposal-section-title">${coreChain.title}</h2>
      <p class="proposal-section-desc">${coreChain.subtitle}</p>
    </div>
    <div class="core-module-grid">
      ${coreChain.stages
        .map(
          (s) => `
        <a href="detail.html?id=${s.id}" class="core-module-card">
          <div class="core-module-top">
            <span class="evolution-step">${s.step}</span>
            <span class="core-module-name">${s.name}</span>
            <span class="core-module-arrow">→</span>
          </div>
          <p class="core-module-problem">${s.problem}</p>
          <p class="core-module-capability">${s.capability}</p>
        </a>
      `
        )
        .join("")}
    </div>
  `;
}

function renderDetail() {
  const container = document.getElementById("detailContent");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const detail = coreDetails[id];

  if (!detail) {
    container.innerHTML = `
      <div class="detail-not-found">
        <h2>未找到对应模块</h2>
        <p>请从首页产品内核选择有效模块。</p>
        <a href="index.html" class="btn btn-primary">返回首页</a>
      </div>
    `;
    document.title = "模块未找到 · 基煜基金 AI 投研";
    return;
  }

  document.title = `${detail.kernelName} · 基煜基金 AI 投研`;

  const breadcrumb = document.getElementById("detailBreadcrumb");
  if (breadcrumb) breadcrumb.textContent = detail.kernelName;

  container.innerHTML = `
    <article class="advantage-card detail-page-card">
      <header class="advantage-header">
        <span class="advantage-num">${detail.step} ${detail.kernelName}</span>
        <h1 class="advantage-title">${detail.advantageTitle ? `超越点：${detail.advantageTitle}` : detail.title}</h1>
        <span class="advantage-ai-tag">${detail.aiTag}</span>
      </header>
      <div class="advantage-body">
        <section class="advantage-section pain-section">
          <div class="section-label pain-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            痛点
          </div>
          ${
            Array.isArray(detail.painPoint)
              ? `<ul class="pain-list">${detail.painPoint.map((p) => `<li>${p}</li>`).join("")}</ul>`
              : `<p class="pain-text">${detail.painPoint}</p>`
          }
        </section>
        <section class="advantage-section solution-section">
          <div class="section-label solution-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
            ${detail.solutionLabel || "基煜方案"}
          </div>
          <ul class="solution-list">
            ${detail.solution.map((point) => `<li>${point}</li>`).join("")}
          </ul>
        </section>
        <section class="advantage-section effect-section">
          <div class="section-label effect-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            效果
          </div>
          ${
            Array.isArray(detail.effect)
              ? `<ul class="effect-list">${detail.effect.map((e) => `<li>${highlightEffect(e)}</li>`).join("")}</ul>`
              : `<p class="effect-text">${highlightEffect(detail.effect)}</p>`
          }
        </section>
      </div>
    </article>
    ${getDetailScenesHTML(id)}
    <div class="detail-nav-siblings">
      ${id > 1 ? `<a href="detail.html?id=${id - 1}" class="btn btn-ghost">← ${coreDetails[id - 1].kernelName}</a>` : "<span></span>"}
      ${id < 4 ? `<a href="detail.html?id=${id + 1}" class="btn btn-ghost">${coreDetails[id + 1].kernelName} →</a>` : "<span></span>"}
    </div>
  `;

  initDetailScenes(id);

  const detailContainer = document.querySelector(".detail-container");
  if (detailContainer && detail.hasScenes) {
    detailContainer.classList.add("has-scenes");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderBackground();
  renderCoreChain();
  renderDetail();
});

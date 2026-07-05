
function renderMicroscopeScenesHTML() {
  return `
    <section class="detail-scenes">
      <div class="detail-scene">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景一</span>
          <span class="detail-scene-desc">基金详情页黄色预警</span>
        </div>
        <div class="detail-scene-body">
        <div class="fund-detail-mock">
          <div class="fund-detail-top">
            <div>
              <h3 class="fund-detail-name">易方达蓝筹精选混合</h3>
              <span class="fund-detail-code">005827 · 混合型</span>
            </div>
            <span class="fund-detail-tag">持仓中</span>
          </div>
          <div class="style-drift-alert" role="alert">
            <span class="style-drift-icon">!</span>
            <div class="style-drift-body">
              <strong>风格偏移预警</strong>
              <p>基金风格产生偏移，科技赛道占比提升。建议关注组合风格暴露变化。</p>
            </div>
          </div>
          <div class="fund-detail-metrics">
            <div class="fund-metric">
              <span class="fund-metric-label">最新净值</span>
              <span class="fund-metric-value">2.1847</span>
              <span class="fund-metric-change positive">+0.32%</span>
            </div>
            <div class="fund-metric">
              <span class="fund-metric-label">AI 科技暴露度</span>
              <span class="fund-metric-value warn">62.4%</span>
              <span class="fund-metric-delta">↑ 较上季 +18.6%</span>
            </div>
            <div class="fund-metric">
              <span class="fund-metric-label">规模</span>
              <span class="fund-metric-value">678.2 亿</span>
              <span class="fund-metric-delta">近一月 +12%</span>
            </div>
          </div>
          <div class="fund-style-bars">
            <div class="fund-style-row">
              <span>科技</span>
              <div class="fund-style-bar"><div class="fund-style-fill tech" style="width:62%"></div></div>
              <span>62%</span>
            </div>
            <div class="fund-style-row">
              <span>消费</span>
              <div class="fund-style-bar"><div class="fund-style-fill consume" style="width:21%"></div></div>
              <span>21%</span>
            </div>
            <div class="fund-style-row">
              <span>金融</span>
              <div class="fund-style-bar"><div class="fund-style-fill finance" style="width:17%"></div></div>
              <span>17%</span>
            </div>
          </div>
        </div>
        </div>
      </div>

      <div class="detail-scene">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景二</span>
          <span class="detail-scene-desc">微信服务号实时推送</span>
        </div>
        <div class="detail-scene-body detail-scene-body-wechat">
        <div class="wechat-phone" id="wechatDemo">
          <div class="wechat-screen wechat-notif-view" id="wechatNotifView">
            <div class="wechat-status-bar">
              <span>09:41</span>
              <span class="wechat-status-icons">●●●</span>
            </div>
            <div class="wechat-notif-header">微信</div>
            <button type="button" class="wechat-push-card" id="wechatPushBtn" aria-label="打开经理异动提醒">
              <div class="wechat-push-app">
                <span class="wechat-app-icon">基</span>
                <span>基煜基金服务号</span>
                <span class="wechat-push-time">刚刚</span>
              </div>
              <div class="wechat-push-title">经理异动提醒</div>
              <div class="wechat-push-preview">您持仓中的易方达蓝筹精选混合基金经理发生变动…</div>
            </button>
            <p class="wechat-hint">点击通知查看详情</p>
          </div>
          <div class="wechat-screen wechat-chat-view hidden" id="wechatChatView">
            <div class="wechat-status-bar">
              <span>09:41</span>
              <span class="wechat-status-icons">●●●</span>
            </div>
            <div class="wechat-chat-header">
              <button type="button" class="wechat-back-btn" id="wechatBackBtn" aria-label="返回">‹</button>
              <span class="wechat-chat-title">基煜基金</span>
            </div>
            <div class="wechat-chat-body">
              <div class="wechat-msg-time">今天 09:38</div>
              <div class="wechat-msg-row">
                <span class="wechat-avatar">基</span>
                <div class="wechat-bubble">
                  <div class="wechat-bubble-title">经理异动提醒</div>
                  <p>您持仓中的<strong>易方达蓝筹精选混合</strong>（005827）公募基金的基金经理发生变动：</p>
                  <div class="wechat-manager-change">
                    <span class="wechat-manager-old">张坤</span>
                    <span class="wechat-manager-arrow">→</span>
                    <span class="wechat-manager-new">张坤 + 何一铖 + 杨思亮</span>
                  </div>
                  <p class="wechat-bubble-foot">请及时评估持仓影响，如需调仓建议可前往基构通查看。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  `;
}

function initMicroscopeDemo() {
  const pushBtn = document.getElementById("wechatPushBtn");
  const backBtn = document.getElementById("wechatBackBtn");
  const notifView = document.getElementById("wechatNotifView");
  const chatView = document.getElementById("wechatChatView");

  if (pushBtn && notifView && chatView) {
    pushBtn.addEventListener("click", () => {
      notifView.classList.add("hidden");
      chatView.classList.remove("hidden");
    });
  }

  if (backBtn && notifView && chatView) {
    backBtn.addEventListener("click", () => {
      chatView.classList.add("hidden");
      notifView.classList.remove("hidden");
    });
  }
}

// 兼容旧函数名
function renderMicroscopeCasesHTML() {
  return renderMicroscopeScenesHTML();
}

function renderPartScenesHTML() {
  return `
    <section class="detail-scenes">
      <div class="detail-scene">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景</span>
          <span class="detail-scene-desc">DNA标签化与深度归因质检 · AI Agent 问答</span>
        </div>
        <div class="detail-scene-body">
          <div class="agent-demo" id="partAgentDemo">
            <div class="agent-demo-header">
              <span class="agent-demo-badge">智研 AI 助手</span>
              <span class="agent-demo-sub">DNA标签化与深度归因质检 · 机构投研 Copilot</span>
            </div>
            <div class="agent-chat-area" id="partChatArea">
              <div class="agent-welcome" id="partWelcome">
                <p class="agent-welcome-hint">试试这样问：</p>
                <button type="button" class="agent-chip" id="partSuggestBtn">上周易方达蓝筹的业绩表现为什么是这个样子的？</button>
              </div>
            </div>
            <div class="agent-input-area">
              <div class="agent-input-box">
                <textarea id="partChatInput" rows="1" placeholder="输入您的问题，例如：上周易方达蓝筹的业绩表现为什么是这个样子的？"></textarea>
                <button type="button" class="agent-send-btn" id="partSendBtn" title="发送">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function getPartAttributionReportHTML() {
  return `
    <div class="attr-report">
      <div class="attr-report-head">
        <h4>易方达蓝筹 · 上周业绩深度归因质检报告</h4>
        <span class="attr-report-meta">005827 · 张坤 · 统计区间：上周</span>
        <div class="attr-dna-tags">
          <span class="attr-dna-label">DNA 零件标签</span>
          <span class="attr-dna-tag">收益增厚件</span>
          <span class="attr-dna-tag">消费暴露偏高</span>
          <span class="attr-dna-tag">Signature 稳定</span>
        </div>
      </div>
      <div class="attr-report-body">
        <section class="attr-section">
          <h5 class="attr-section-title">DNA 标签</h5>
          <ul class="attr-rows">
            <li><span>零件定位</span><strong>收益增厚件</strong><em>适合作为组合收益增强模块</em></li>
            <li><span>风格 DNA</span><strong>消费 + 港股</strong><em>消费暴露 45% · 港股暴露 22%</em></li>
            <li><span>经理 DNA</span><strong>Signature 稳定</strong><em>同经理产品线风格一致，Alpha 波动来自赛道</em></li>
          </ul>
        </section>
        <section class="attr-section">
          <h5 class="attr-section-title">L1 归因</h5>
          <ul class="attr-rows">
            <li><span>资产配置贡献</span><strong class="positive">+0.2pct</strong><em>高权益仓位</em></li>
            <li><span>行业选择贡献</span><strong class="negative">-0.8pct</strong><em>白酒拖累</em></li>
            <li><span>个基选择贡献</span><strong class="positive">+0.3pct</strong><em>腾讯贡献</em></li>
          </ul>
        </section>
        <section class="attr-section">
          <h5 class="attr-section-title">L2 风格归因</h5>
          <ul class="attr-rows">
            <li><span>消费因子</span><strong class="positive">+1.5pct</strong><em>白酒板块反弹</em></li>
            <li><span>恒生科技</span><strong class="positive">+0.8pct</strong><em>港股上涨</em></li>
            <li><span>大盘价值</span><strong class="negative">-0.3pct</strong></li>
            <li><span>汇率影响</span><strong class="negative">-0.2pct</strong><em>人民币升值</em></li>
          </ul>
        </section>
        <section class="attr-section">
          <h5 class="attr-section-title">L3 深度归因</h5>
          <ul class="attr-rows highlight-rows">
            <li><span>赛道贡献（消费+港股）</span><strong class="positive">+2.1pct</strong></li>
            <li><span>经理贡献（张坤 Alpha）</span><strong class="negative">-0.3pct</strong></li>
          </ul>
          <div class="attr-note">
            <strong>判断依据</strong>
            <ul>
              <li>同经理三只基金 Signature 一致</li>
              <li>2021 年以来 Alpha 转负，判断为赛道问题而非能力问题</li>
              <li>2024 年 5 月投资逻辑与持仓仍一致</li>
            </ul>
          </div>
        </section>
        <section class="attr-section">
          <h5 class="attr-section-title">白话解读</h5>
          <p class="attr-plain">易方达蓝筹上周 <strong>+1.8%</strong>，但跑输同类 <strong>+2.5%</strong>。主要原因是经理张坤在白酒反弹中配置偏保守（45% vs 同类 60%），港股仓位偏低（22% vs 同类 30%）。经理 Alpha 为负（-0.3pct），但投资 Signature 稳定，判断是<strong>赛道配置问题</strong>而非能力下滑。</p>
        </section>
        <section class="attr-section">
          <h5 class="attr-section-title">决策建议</h5>
          <ul class="attr-actions">
            <li><strong>若看好消费</strong>：可换仓配置消费暴露更高的基金</li>
            <li><strong>若看好经理</strong>：可保留但降低仓位</li>
            <li><strong>推荐替换</strong>：XX 消费精选（消费暴露 65%）</li>
          </ul>
        </section>
      </div>
    </div>
  `;
}

function initPartDemo() {
  const sendBtn = document.getElementById("partSendBtn");
  const suggestBtn = document.getElementById("partSuggestBtn");
  const input = document.getElementById("partChatInput");
  const chatArea = document.getElementById("partChatArea");
  const welcome = document.getElementById("partWelcome");
  const question = "上周易方达蓝筹的业绩表现为什么是这个样子的？";

  if (!sendBtn || !chatArea) return;

  let submitted = false;

  function submitQuestion() {
    if (submitted) return;
    submitted = true;
    if (welcome) welcome.remove();
    sendBtn.disabled = true;
    if (input) input.disabled = true;

    chatArea.innerHTML += `
      <div class="agent-msg agent-msg-user">
        <div class="agent-msg-bubble">${question}</div>
      </div>
      <div class="agent-msg agent-msg-ai" id="partTyping">
        <span class="agent-msg-avatar">AI</span>
        <div class="agent-msg-bubble">
          <div class="typing-indicator"><span></span><span></span><span></span></div>
        </div>
      </div>
    `;

    setTimeout(() => {
      const typing = document.getElementById("partTyping");
      if (typing) {
        typing.innerHTML = `
          <span class="agent-msg-avatar">AI</span>
          <div class="agent-msg-bubble agent-msg-report">
            ${getPartAttributionReportHTML()}
          </div>
        `;
      }
    }, 1200);
  }

  sendBtn.addEventListener("click", submitQuestion);
  if (suggestBtn) suggestBtn.addEventListener("click", submitQuestion);
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitQuestion();
      }
    });
  }
}

function renderWhiteboxScenesHTML() {
  return `
    <section class="detail-scenes">
      <div class="detail-scene detail-scene-wide">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景一</span>
          <span class="detail-scene-desc">非标替代白盒 · 城投信托转标</span>
        </div>
        <div class="detail-scene-body">
          <div class="wb-interactive" id="whiteboxDemo">
            <aside class="wb-steps">
              <p class="wb-steps-title">白盒层级</p>
              <button type="button" class="wb-step-btn active" data-wb-step="1">
                <span class="wb-step-num">L1</span>
                <span class="wb-step-name">需求回显</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="2">
                <span class="wb-step-num">L2</span>
                <span class="wb-step-name">零件拆解</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="3">
                <span class="wb-step-num">L3</span>
                <span class="wb-step-name">选型理由</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="4">
                <span class="wb-step-num">L4</span>
                <span class="wb-step-name">对照表</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="5">
                <span class="wb-step-num">L5</span>
                <span class="wb-step-name">压力测试</span>
              </button>
            </aside>
            <div class="wb-main">
              <div class="context-banner wb-context">
                <div class="context-icon">⚠</div>
                <div>
                  <strong>50 亿「城投非标信托」转标</strong>
                  <p>信托经理需生成可向 CIO 汇报的非标替代白盒方案</p>
                </div>
              </div>

              <!-- L1 -->
              <div class="wb-panel active" data-wb-panel="1">
                <div class="wb-panel-head">
                  <h4>L1 · 非标特征抽取 · 需求回显</h4>
                  <p>上传合同，AI 抽取要素并转译为配置约束</p>
                </div>
                <div class="wb-upload-zone" id="wbUploadZone">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <p>点击上传《城投非标信托计划.pdf》</p>
                  <button type="button" class="btn btn-outline btn-sm" id="wbUploadBtn">选择文件</button>
                </div>
                <div class="wb-l1-result hidden" id="wbL1Result">
                  <div class="extract-grid">
                    <div class="extract-card"><span class="extract-label">预期年化</span><span class="extract-value highlight">7.5%</span></div>
                    <div class="extract-card"><span class="extract-label">产品期限</span><span class="extract-value">2 年</span></div>
                    <div class="extract-card"><span class="extract-label">付息方式</span><span class="extract-value">按季付息</span></div>
                    <div class="extract-card"><span class="extract-label">产品规模</span><span class="extract-value">50 亿</span></div>
                  </div>
                  <div class="wb-constraint-box">
                    <span class="wb-constraint-label">AI 转译约束</span>
                    <div class="wb-constraint-tags">
                      <span>年化 ≥ 6%</span>
                      <span>期限 1.5–2 年</span>
                      <span>按季现金流</span>
                    </div>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wbL1Next">下一步：零件拆解 →</button>
                </div>
              </div>

              <!-- L2 -->
              <div class="wb-panel" data-wb-panel="2">
                <div class="wb-panel-head">
                  <h4>L2 · 零件拆解</h4>
                  <p>AI 生成标品组合并按零件逻辑标注</p>
                </div>
                <div class="wb-plan-card">
                  <div class="wb-plan-header">
                    <span class="wb-plan-badge">推荐方案</span>
                    <span class="wb-plan-yield">预期年化 <strong>6.2%</strong></span>
                  </div>
                  <div class="wb-mix-bars">
                    <div class="wb-mix-row">
                      <span class="wb-mix-name">短债基金</span>
                      <div class="wb-mix-bar"><div style="width:60%"></div></div>
                      <span class="wb-mix-pct">60%</span>
                      <span class="wb-part-tag safety">本金安全件</span>
                    </div>
                    <div class="wb-mix-row">
                      <span class="wb-mix-name">量化中性</span>
                      <div class="wb-mix-bar quant"><div style="width:25%"></div></div>
                      <span class="wb-mix-pct">25%</span>
                      <span class="wb-part-tag yield">收益增厚件</span>
                    </div>
                    <div class="wb-mix-row">
                      <span class="wb-mix-name">红利/REITs</span>
                      <div class="wb-mix-bar cash"><div style="width:15%"></div></div>
                      <span class="wb-mix-pct">15%</span>
                      <span class="wb-part-tag cashflow">现金流件</span>
                    </div>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="1">← L1</button>
                  <button type="button" class="btn btn-primary btn-sm" data-wb-goto="3">查看选型理由 →</button>
                </div>
              </div>

              <!-- L3 -->
              <div class="wb-panel" data-wb-panel="3">
                <div class="wb-panel-head">
                  <h4>L3 · 选型理由</h4>
                  <p>点击基金查看白盒选型依据与数据来源</p>
                </div>
                <div class="wb-fund-list">
                  <button type="button" class="wb-fund-item active" data-fund="bond">
                    <div class="wb-fund-top"><span>XX 短债 A</span><span class="wb-fund-weight">60%</span></div>
                    <span class="wb-fund-tag">本金安全件</span>
                  </button>
                  <button type="button" class="wb-fund-item" data-fund="quant">
                    <div class="wb-fund-top"><span>XX 量化中性</span><span class="wb-fund-weight">25%</span></div>
                    <span class="wb-fund-tag">收益增厚件</span>
                  </button>
                  <button type="button" class="wb-fund-item" data-fund="reit">
                    <div class="wb-fund-top"><span>XX 红利 REITs</span><span class="wb-fund-weight">15%</span></div>
                    <span class="wb-fund-tag">现金流件</span>
                  </button>
                </div>
                <div class="wb-reason-card" id="wbReasonCard">
                  <h5>XX 短债 A · 选型理由</h5>
                  <ul class="wb-reason-list">
                    <li><span>久期 1.2 年</span><em>匹配原非标期限</em></li>
                    <li><span>最大回撤 0.28%</span><em>同类最优</em></li>
                    <li><span>费率 0.25%</span><em>低费率</em></li>
                  </ul>
                  <p class="wb-reason-source">数据来源：基构云基金评分 + 2025 年 3 月调研纪要</p>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="2">← L2</button>
                  <button type="button" class="btn btn-primary btn-sm" data-wb-goto="4">查看对照表 →</button>
                </div>
              </div>

              <!-- L4 -->
              <div class="wb-panel" data-wb-panel="4">
                <div class="wb-panel-head">
                  <h4>L4 · 对照表</h4>
                  <p>与原非标逐项对照，清晰界定 trade-off</p>
                </div>
                <table class="compare-table wb-compare">
                  <thead>
                    <tr><th>维度</th><th>原非标</th><th>标品方案 A</th><th>差异说明</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>预期收益</td><td>7.5%</td><td>5.2%</td><td class="negative">折让 2%</td></tr>
                    <tr><td>久期</td><td>2.0 年</td><td>1.7 年</td><td class="positive">基本一致</td></tr>
                    <tr><td>现金流</td><td>按季付息</td><td>按季分红</td><td class="positive">近似匹配</td></tr>
                    <tr><td>流动性</td><td>低</td><td>T+1 赎回</td><td class="positive">显著改善</td></tr>
                  </tbody>
                </table>
                <div class="wb-tradeoff">
                  <strong>Trade-off 总结</strong>
                  <p>牺牲约 2% 收益，换取标准化流动性与合规可追溯性</p>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="3">← L3</button>
                  <button type="button" class="btn btn-primary btn-sm" data-wb-goto="5">运行压力测试 →</button>
                </div>
              </div>

              <!-- L5 -->
              <div class="wb-panel" data-wb-panel="5">
                <div class="wb-panel-head">
                  <h4>L5 · 压力测试</h4>
                  <p>极端场景验证，支撑最终决策</p>
                </div>
                <button type="button" class="btn btn-outline" id="wbStressBtn">运行压力测试</button>
                <div class="stress-test hidden" id="wbStressResult">
                  <div class="stress-scenario">
                    <span class="stress-label">场景 1 · 利率 +50bp</span>
                    <p>组合回撤 <strong class="positive">1.1%</strong>，短债部分扛住冲击</p>
                  </div>
                  <div class="stress-result safe">
                    <span class="stress-label">场景 2 · 红利回撤 15%</span>
                    <p>合计影响 <strong>+0.9%</strong>（红利仓位仅 20%）</p>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="4">← L4</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-scene detail-scene-wide">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景二</span>
          <span class="detail-scene-desc">通用配置白盒 · 理财子 FOF 配置</span>
        </div>
        <div class="detail-scene-body">
          <div class="wb-interactive" id="whiteboxDemo2">
            <aside class="wb-steps">
              <p class="wb-steps-title">白盒层级</p>
              <button type="button" class="wb-step-btn active" data-wb-step="1">
                <span class="wb-step-num">L1</span>
                <span class="wb-step-name">需求回显</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="2">
                <span class="wb-step-num">L2</span>
                <span class="wb-step-name">零件拆解</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="3">
                <span class="wb-step-num">L3</span>
                <span class="wb-step-name">选型理由</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="4">
                <span class="wb-step-num">L4</span>
                <span class="wb-step-name">对照表</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="5">
                <span class="wb-step-num">L5</span>
                <span class="wb-step-name">压力测试</span>
              </button>
            </aside>
            <div class="wb-main">
              <div class="context-banner wb-context">
                <div class="context-icon">⚠</div>
                <div>
                  <strong>理财子 FOF · 下季度配置方案</strong>
                  <p>约束：波动率 ≤ 5%、跑赢中证 800、期限 3 个月 · 传统工具只给三案无理由</p>
                </div>
              </div>

              <div class="wb-panel active" data-wb-panel="1">
                <div class="wb-panel-head">
                  <h4>L1 · 需求输入 · 需求回显</h4>
                  <p>自然语言输入配置需求，AI 解析为结构化约束</p>
                </div>
                <div class="wb-input-demo">
                  <textarea id="wb2Input" rows="2">波动率≤5%，跑赢中证800，期限3个月</textarea>
                  <button type="button" class="btn btn-primary btn-sm" id="wb2ParseBtn">AI 解析需求</button>
                </div>
                <div class="wb-l1-result hidden" id="wb2L1Result">
                  <div class="wb-constraint-box">
                    <span class="wb-constraint-label">结构化约束</span>
                    <div class="wb-constraint-tags">
                      <span>波动率 ≤ 5%</span>
                      <span>超额基准：中证 800</span>
                      <span>配置期限 3 个月</span>
                    </div>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wb2L1Next">生成三套方案 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="2">
                <div class="wb-panel-head">
                  <h4>L2 · 零件拆解</h4>
                  <p>AI 生成三套方案并标注零件权重（点击切换）</p>
                </div>
                <div class="wb-plans-row">
                  <button type="button" class="wb-plan-option" data-plan="conservative">
                    <span class="wb-plan-option-label">保守型</span>
                    <div class="wb-plan-option-mix">红利 20% + 成长 15%</div>
                  </button>
                  <button type="button" class="wb-plan-option active recommended" data-plan="neutral">
                    <span class="wb-plan-option-label">中性型 · 推荐</span>
                    <div class="wb-plan-option-mix">红利 18% + 成长 20%</div>
                  </button>
                  <button type="button" class="wb-plan-option" data-plan="aggressive">
                    <span class="wb-plan-option-label">积极型</span>
                    <div class="wb-plan-option-mix">红利 15% + 成长 25%</div>
                  </button>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="1">← L1</button>
                  <button type="button" class="btn btn-primary btn-sm" data-wb-goto="3">查看选型理由 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="3">
                <div class="wb-panel-head">
                  <h4>L3 · 选型理由</h4>
                  <p>点击零件查看指标与数据来源</p>
                </div>
                <div class="wb-fund-list">
                  <button type="button" class="wb-fund-item active" data-fund="dividend">
                    <div class="wb-fund-top"><span>红利 ETF</span><span class="wb-fund-weight">18%</span></div>
                    <span class="wb-fund-tag">红利零件 · 中性方案</span>
                  </button>
                  <button type="button" class="wb-fund-item" data-fund="growth">
                    <div class="wb-fund-top"><span>成长 ETF</span><span class="wb-fund-weight">20%</span></div>
                    <span class="wb-fund-tag">成长零件 · 中性方案</span>
                  </button>
                </div>
                <div class="wb-reason-card" id="wb2ReasonCard">
                  <h5>红利 ETF · 选型理由</h5>
                  <ul class="wb-reason-list">
                    <li><span>股息率 4.3%</span><em>提供稳定现金流</em></li>
                    <li><span>波动率 12%</span><em>控组合整体波动</em></li>
                    <li><span>跟踪误差 0.02%</span><em>紧密跟踪指数</em></li>
                  </ul>
                  <p class="wb-reason-source">数据来源：基构云标签库 + 历史回测</p>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="2">← L2</button>
                  <button type="button" class="btn btn-primary btn-sm" data-wb-goto="4">查看对照表 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="4">
                <div class="wb-panel-head">
                  <h4>L4 · 对照表</h4>
                  <p>与基准中证 800 对照，明确风险收益特征</p>
                </div>
                <table class="compare-table wb-compare">
                  <thead>
                    <tr><th>方案</th><th>胜率 vs 中证800</th><th>最大回撤</th><th>波动率</th></tr>
                  </thead>
                  <tbody>
                    <tr class="wb-compare-highlight"><td>保守型</td><td class="positive">78%</td><td>2.1%</td><td>3.8%</td></tr>
                    <tr><td>中性型</td><td class="positive">72%</td><td>2.8%</td><td>4.5%</td></tr>
                    <tr><td>积极型</td><td class="positive">65%</td><td>3.6%</td><td>4.9%</td></tr>
                  </tbody>
                </table>
                <div class="wb-tradeoff">
                  <strong>风险收益特征</strong>
                  <p>保守型胜率最高、回撤最小，适合当前「控波动 + 跑赢基准」约束</p>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="3">← L3</button>
                  <button type="button" class="btn btn-primary btn-sm" data-wb-goto="5">运行压力测试 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="5">
                <div class="wb-panel-head">
                  <h4>L5 · 压力测试</h4>
                  <p>历史极端场景验证</p>
                </div>
                <button type="button" class="btn btn-outline" id="wb2StressBtn">运行历史极端场景测试</button>
                <div class="stress-test hidden" id="wb2StressResult">
                  <div class="stress-scenario">
                    <span class="stress-label">2022 年债灾</span>
                    <p>保守型回撤 <strong class="positive">2.1%</strong>，满足波动约束</p>
                  </div>
                  <div class="stress-result safe">
                    <span class="stress-label">2018 年贸易战</span>
                    <p>积极型回撤 <strong>5.6%</strong>，接近波动上限</p>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="4">← L4</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

const wbFundReasons = {
  bond: {
    title: "XX 短债 A · 选型理由",
    items: [
      { val: "久期 1.2 年", note: "匹配原非标期限" },
      { val: "最大回撤 0.28%", note: "同类最优" },
      { val: "费率 0.25%", note: "低费率" }
    ],
    source: "数据来源：基构云基金评分 + 2025 年 3 月调研纪要"
  },
  quant: {
    title: "XX 量化中性 · 选型理由",
    items: [
      { val: "年化超额 +1.2%", note: "收益增厚核心" },
      { val: "与市场低相关", note: "平滑组合波动" },
      { val: "回撤 1.5%", note: "控回撤达标" }
    ],
    source: "数据来源：基构云策略评级 + 量化因子库"
  },
  reit: {
    title: "XX 红利 REITs · 选型理由",
    items: [
      { val: "股息率 4.8%", note: "匹配按季现金流" },
      { val: "实物资产底层", note: "替代城投抵押逻辑" },
      { val: "分红频率 季度", note: "对齐原非标付息" }
    ],
    source: "数据来源：基构云 REITs 专题库"
  }
};

function setupWhiteboxNav(root) {
  const stepBtns = root.querySelectorAll(".wb-step-btn");
  const panels = root.querySelectorAll(".wb-panel");
  const gotoBtns = root.querySelectorAll("[data-wb-goto]");

  function goToStep(n) {
    stepBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.wbStep) === n));
    panels.forEach((p) => p.classList.toggle("active", Number(p.dataset.wbPanel) === n));
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => goToStep(Number(btn.dataset.wbStep)));
  });

  gotoBtns.forEach((btn) => {
    btn.addEventListener("click", () => goToStep(Number(btn.dataset.wbGoto)));
  });

  return goToStep;
}

function setupFundReasons(root, reasonCardId, reasonsMap) {
  const fundItems = root.querySelectorAll(".wb-fund-item");
  const reasonCard = root.querySelector(`#${reasonCardId}`);

  fundItems.forEach((item) => {
    item.addEventListener("click", () => {
      fundItems.forEach((f) => f.classList.remove("active"));
      item.classList.add("active");
      const data = reasonsMap[item.dataset.fund];
      if (!data || !reasonCard) return;
      reasonCard.innerHTML = `
        <h5>${data.title}</h5>
        <ul class="wb-reason-list">
          ${data.items.map((i) => `<li><span>${i.val}</span><em>${i.note}</em></li>`).join("")}
        </ul>
        <p class="wb-reason-source">${data.source}</p>
      `;
    });
  });
}

function setupStressBtn(btnId, resultId) {
  const stressBtn = document.getElementById(btnId);
  const stressResult = document.getElementById(resultId);
  if (stressBtn && stressResult) {
    stressBtn.addEventListener("click", () => {
      stressBtn.textContent = "测试完成 ✓";
      stressBtn.disabled = true;
      stressResult.classList.remove("hidden");
    });
  }
}

const wb2FundReasons = {
  dividend: {
    title: "红利 ETF · 选型理由",
    items: [
      { val: "股息率 4.3%", note: "提供稳定现金流" },
      { val: "波动率 12%", note: "控组合整体波动" },
      { val: "跟踪误差 0.02%", note: "紧密跟踪指数" }
    ],
    source: "数据来源：基构云标签库 + 历史回测"
  },
  growth: {
    title: "成长 ETF · 选型理由",
    items: [
      { val: "近一年超额 +3.2%", note: "跑赢中证 800" },
      { val: "Beta 1.05", note: "适度暴露成长因子" },
      { val: "费率 0.15%", note: "低成本工具" }
    ],
    source: "数据来源：基构云因子库 + 同类对比"
  }
};

function initWhiteboxDemo() {
  const root = document.getElementById("whiteboxDemo");
  if (root) {
    const goToStep = setupWhiteboxNav(root);

    const uploadBtn = document.getElementById("wbUploadBtn");
    const uploadZone = document.getElementById("wbUploadZone");
    const l1Result = document.getElementById("wbL1Result");
    const l1Next = document.getElementById("wbL1Next");
    let uploading = false;

    function runUpload() {
      if (!uploadZone || !l1Result || uploading || l1Result.classList.contains("visible")) return;
      uploading = true;
      uploadZone.innerHTML = `<div class="wb-uploading"><span class="ai-dot"></span> AI 正在抽取合同要素…</div>`;
      setTimeout(() => {
        uploadZone.classList.add("hidden");
        l1Result.classList.remove("hidden");
        l1Result.classList.add("visible");
        l1Next.classList.remove("hidden");
        uploading = false;
      }, 1400);
    }

    if (uploadBtn) uploadBtn.addEventListener("click", runUpload);
    if (uploadZone) {
      uploadZone.addEventListener("click", (e) => {
        if (e.target === uploadBtn) return;
        runUpload();
      });
    }
    if (l1Next) l1Next.addEventListener("click", () => goToStep(2));

    setupFundReasons(root, "wbReasonCard", wbFundReasons);
    setupStressBtn("wbStressBtn", "wbStressResult");
  }

  const root2 = document.getElementById("whiteboxDemo2");
  if (root2) {
    const goToStep2 = setupWhiteboxNav(root2);

    const parseBtn = document.getElementById("wb2ParseBtn");
    const l1Result2 = document.getElementById("wb2L1Result");
    const l1Next2 = document.getElementById("wb2L1Next");
    let parsing = false;

    if (parseBtn && l1Result2) {
      parseBtn.addEventListener("click", () => {
        if (parsing || l1Result2.classList.contains("visible")) return;
        parsing = true;
        parseBtn.textContent = "解析中…";
        parseBtn.disabled = true;
        setTimeout(() => {
          l1Result2.classList.remove("hidden");
          l1Result2.classList.add("visible");
          l1Next2.classList.remove("hidden");
          parseBtn.textContent = "解析完成 ✓";
          parsing = false;
        }, 1000);
      });
    }
    if (l1Next2) l1Next2.addEventListener("click", () => goToStep2(2));

    root2.querySelectorAll(".wb-plan-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        root2.querySelectorAll(".wb-plan-option").forEach((o) => o.classList.remove("active"));
        opt.classList.add("active");
      });
    });

    setupFundReasons(root2, "wb2ReasonCard", wb2FundReasons);
    setupStressBtn("wb2StressBtn", "wb2StressResult");
  }
}

function renderWorkflowScenesHTML() {
  return `
    <section class="detail-scenes">
      <div class="detail-scene detail-scene-wide">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景一</span>
          <span class="detail-scene-desc">自定义工作流编排 · 理财子 FOF</span>
        </div>
        <div class="detail-scene-body">
          <div class="wb-interactive" id="workflowDemo1">
            <aside class="wb-steps">
              <p class="wb-steps-title">工作流步骤</p>
              <button type="button" class="wb-step-btn active" data-wb-step="1">
                <span class="wb-step-num">1</span>
                <span class="wb-step-name">工作流配置</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="2">
                <span class="wb-step-num">2</span>
                <span class="wb-step-name">自动执行</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="3">
                <span class="wb-step-num">3</span>
                <span class="wb-step-name">闭环同步</span>
              </button>
            </aside>
            <div class="wb-main">
              <div class="context-banner wb-context">
                <div class="context-icon">⚠</div>
                <div>
                  <strong>理财子 FOF · 每周一归因报告</strong>
                  <p>需自动生成组合归因报告并推送 CIO · 传统方式人工导出、拆 Brinson、写报告，耗时 3 小时</p>
                </div>
              </div>

              <div class="wb-panel active" data-wb-panel="1">
                <div class="wb-panel-head">
                  <h4>1 · 工作流配置</h4>
                  <p>进入「AI 工作流」→ 新建流程，保存为「周一归因工作流」</p>
                </div>
                <div class="wf-flow-builder">
                  <div class="wf-flow-trigger">
                    <span class="wf-flow-label">触发</span>
                    <span class="wf-flow-value">每周一 8:00</span>
                  </div>
                  <div class="wf-flow-tasks">
                    <div class="wf-flow-task">
                      <span class="wf-task-num">任务 1</span>
                      <div>
                        <strong>自动归因（组合 ID）</strong>
                        <p>→ 生成 L3 归因看板</p>
                      </div>
                      <span class="wf-cap-tag">Skill</span>
                    </div>
                    <div class="wf-flow-task">
                      <span class="wf-task-num">任务 2</span>
                      <div>
                        <strong>AI 生成「晨会一页纸」</strong>
                        <p>基于归因结果自动撰写</p>
                      </div>
                      <span class="wf-cap-tag agent">Agent</span>
                    </div>
                    <div class="wf-flow-task">
                      <span class="wf-task-num">任务 3</span>
                      <div>
                        <strong>推送企业微信</strong>
                        <p>CIO + 投研团队</p>
                      </div>
                      <span class="wf-cap-tag">MCP</span>
                    </div>
                  </div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="wf1SaveBtn">保存为「周一归因工作流」</button>
                <div class="wf-save-result hidden" id="wf1SaveResult">
                  <span class="wf-save-icon">✓</span>
                  <span>工作流已保存</span>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf1Step1Next" data-wb-goto="2">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="2">
                <div class="wb-panel-head">
                  <h4>2 · 自动执行</h4>
                  <p>周一 8:00 系统自动运行，归因看板 + 晨会一页纸自动生成并推送</p>
                </div>
                <button type="button" class="btn btn-outline" id="wf1RunBtn">模拟周一 8:00 自动运行</button>
                <div class="wf-run-result hidden" id="wf1RunResult">
                  <div class="wf-output-grid">
                    <div class="wf-output-card">
                      <span class="wf-output-label">L3 归因看板</span>
                      <ul class="wf-output-metrics">
                        <li><span>组合超额</span><strong class="positive">+0.42%</strong></li>
                        <li><span>行业贡献</span><strong class="negative">-0.18%</strong></li>
                        <li><span>个基贡献</span><strong class="positive">+0.60%</strong></li>
                      </ul>
                    </div>
                    <div class="wf-output-card">
                      <span class="wf-output-label">晨会一页纸</span>
                      <p class="wf-brief-text">本周组合跑赢基准 0.42%，主要贡献来自科技板块个基选择。建议关注消费板块低配风险…</p>
                    </div>
                  </div>
                  <div class="wf-push-preview">
                    <span class="wechat-app-icon">企</span>
                    <div>
                      <strong>已推送企业微信</strong>
                      <p>CIO + 投研团队 · 周一 8:03</p>
                    </div>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="1">← 步骤 1</button>
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf1Step2Next" data-wb-goto="3">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="3">
                <div class="wb-panel-head">
                  <h4>3 · 闭环同步</h4>
                  <p>点击「同步基构通」，归因结果自动更新至交易台账</p>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="wf1SyncBtn">同步基构通</button>
                <div class="wf-sync-result hidden" id="wf1SyncResult">
                  <div class="wf-ledger-row">
                    <span>组合 FOF-2024-A</span>
                    <span class="wf-ledger-status">归因结果已更新</span>
                    <span class="positive">+0.42%</span>
                  </div>
                  <div class="wf-ledger-row">
                    <span>交易台账</span>
                    <span class="wf-ledger-status">同步完成</span>
                    <span>刚刚</span>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="2">← 步骤 2</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-scene detail-scene-wide">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景二</span>
          <span class="detail-scene-desc">内嵌工具直接使用 · 信托转标</span>
        </div>
        <div class="detail-scene-body">
          <div class="wb-interactive" id="workflowDemo2">
            <aside class="wb-steps">
              <p class="wb-steps-title">工具步骤</p>
              <button type="button" class="wb-step-btn active" data-wb-step="1">
                <span class="wb-step-num">1</span>
                <span class="wb-step-name">净值跟进</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="2">
                <span class="wb-step-num">2</span>
                <span class="wb-step-name">风格筛查</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="3">
                <span class="wb-step-num">3</span>
                <span class="wb-step-name">一键报告</span>
              </button>
            </aside>
            <div class="wb-main">
              <div class="context-banner wb-context">
                <div class="context-icon">⚠</div>
                <div>
                  <strong>信托经理 · 每日净值与风格监控</strong>
                  <p>需每日跟进基金净值并筛查风格漂移 · 传统方式手动查净值、算暴露，耗时 1 小时/天</p>
                </div>
              </div>

              <div class="wb-panel active" data-wb-panel="1">
                <div class="wb-panel-head">
                  <h4>1 · 使用内嵌工具</h4>
                  <p>进入「AI 工具库」→ 点击「每日净值跟进」</p>
                </div>
                <div class="wf-tool-grid">
                  <button type="button" class="wf-tool-card active" id="wf2NavBtn">
                    <span class="wf-tool-icon">📊</span>
                    <strong>每日净值跟进</strong>
                    <span>自动拉取组合净值</span>
                  </button>
                  <div class="wf-tool-card disabled">
                    <span class="wf-tool-icon">🔍</span>
                    <strong>风格漂移筛查</strong>
                    <span>步骤 2 使用</span>
                  </div>
                  <div class="wf-tool-card disabled">
                    <span class="wf-tool-icon">📝</span>
                    <strong>生成日评</strong>
                    <span>步骤 3 使用</span>
                  </div>
                </div>
                <div class="wf-nav-table-wrap hidden" id="wf2NavResult">
                  <table class="compare-table wf-nav-table">
                    <thead>
                      <tr><th>基金</th><th>日涨跌</th><th>异动</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>易方达蓝筹精选</td><td class="positive">+1.8%</td><td><span class="wf-alert-tag">涨 &gt; 1%</span></td></tr>
                      <tr><td>XX 短债 A</td><td>+0.12%</td><td>—</td></tr>
                      <tr><td>XX 量化中性</td><td class="negative">-0.35%</td><td>—</td></tr>
                      <tr><td>XX 红利 REITs</td><td class="positive">+1.2%</td><td><span class="wf-alert-tag">涨 &gt; 1%</span></td></tr>
                    </tbody>
                  </table>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf2Step1Next" data-wb-goto="2">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="2">
                <div class="wb-panel-head">
                  <h4>2 · 风格漂移筛查</h4>
                  <p>点击「风格漂移筛查」，自动计算组合基金风格暴露</p>
                </div>
                <button type="button" class="btn btn-outline" id="wf2StyleBtn">运行风格漂移筛查</button>
                <div class="wf-style-result hidden" id="wf2StyleResult">
                  <table class="compare-table wf-nav-table">
                    <thead>
                      <tr><th>基金</th><th>漂移评分</th><th>状态</th></tr>
                    </thead>
                    <tbody>
                      <tr class="wf-drift-row"><td>易方达蓝筹精选</td><td><strong>82</strong></td><td><span class="wf-drift-tag">漂移 &gt; 70</span></td></tr>
                      <tr><td>XX 短债 A</td><td>12</td><td>正常</td></tr>
                      <tr><td>XX 量化中性</td><td>28</td><td>正常</td></tr>
                      <tr><td>XX 红利 REITs</td><td>45</td><td>正常</td></tr>
                    </tbody>
                  </table>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="1">← 步骤 1</button>
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf2Step2Next" data-wb-goto="3">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="3">
                <div class="wb-panel-head">
                  <h4>3 · 一键报告</h4>
                  <p>点击「生成日评」，AI 生成每日市场回顾 + 组合表现短文</p>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="wf2ReportBtn">生成日评</button>
                <div class="wf-report-result hidden" id="wf2ReportResult">
                  <div class="wf-report-card">
                    <span class="wf-report-date">2026-07-05 · 每日市场回顾</span>
                    <p>今日 A 股震荡收涨，科技板块领涨。组合整体 <strong>+0.68%</strong>，跑赢基准 0.32%。</p>
                    <p><strong>异动关注：</strong>易方达蓝筹精选涨 1.8%，风格漂移评分 82 分，建议复核科技暴露是否超出约束。</p>
                    <p><strong>组合表现：</strong>短债与量化中性平稳，红利 REITs 涨 1.2% 贡献正向。</p>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="2">← 步骤 2</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-scene detail-scene-wide">
        <div class="detail-scene-header">
          <span class="detail-scene-label">场景三</span>
          <span class="detail-scene-desc">自定义工作流编排 · 银行理财子</span>
        </div>
        <div class="detail-scene-body">
          <div class="wb-interactive" id="workflowDemo3">
            <aside class="wb-steps">
              <p class="wb-steps-title">AI 工作流</p>
              <button type="button" class="wb-step-btn active" data-wb-step="1">
                <span class="wb-step-num">1</span>
                <span class="wb-step-name">景气度扫描</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="2">
                <span class="wb-step-num">2</span>
                <span class="wb-step-name">拥挤度计算</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="3">
                <span class="wb-step-num">3</span>
                <span class="wb-step-name">风格漂移</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="4">
                <span class="wb-step-num">4</span>
                <span class="wb-step-name">调仓建议</span>
              </button>
              <button type="button" class="wb-step-btn" data-wb-step="5">
                <span class="wb-step-num">5</span>
                <span class="wb-step-name">同步台账</span>
              </button>
            </aside>
            <div class="wb-main">
              <div class="context-banner wb-context">
                <div class="context-icon">⚠</div>
                <div>
                  <strong>银行理财子 · 行业轮动 + 拥挤度监控</strong>
                  <p>AI 工作流编排 · 每周一自动运行 · FOF 经理不用每天盯盘，周一 9:00 收到策略报告</p>
                </div>
              </div>
              <ul class="wf-traits">
                <li><strong>负债端</strong>短期产品（3-6 个月），客户对回撤极度敏感</li>
                <li><strong>考核逻辑</strong>相对收益（跑赢基准）+ 最大回撤控制</li>
                <li><strong>思考方式</strong>怕踏空，但不能接受站在山顶（防回撤）</li>
              </ul>

              <div class="wb-panel active" data-wb-panel="1">
                <div class="wb-panel-head">
                  <h4>1 · 景气度扫描</h4>
                  <p>调用基金研究库 + 宏观数据 API，判断当前处于「衰退/复苏/过热」哪一阶段</p>
                </div>
                <button type="button" class="btn btn-outline" id="wf3ScanBtn">运行景气度扫描</button>
                <div class="wf-macro-result hidden" id="wf3ScanResult">
                  <div class="wf-macro-card">
                    <span class="wf-macro-phase">当前周期：复苏期</span>
                    <p>宏观指标指向经济温和复苏，流动性充裕，权益资产性价比提升。</p>
                    <div class="wf-macro-suggest">
                      <span>建议股债比</span>
                      <strong>55 : 45</strong>
                    </div>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf3Step1Next" data-wb-goto="2">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="2">
                <div class="wb-panel-head">
                  <h4>2 · 行业拥挤度计算</h4>
                  <p>计算各申万一级行业成交额占比、换手率、偏离度，识别过热板块</p>
                </div>
                <button type="button" class="btn btn-outline" id="wf3CrowdBtn">计算行业拥挤度</button>
                <div class="wf-crowd-result hidden" id="wf3CrowdResult">
                  <table class="compare-table wf-nav-table">
                    <thead>
                      <tr><th>申万行业</th><th>成交额占比</th><th>拥挤度</th><th>状态</th></tr>
                    </thead>
                    <tbody>
                      <tr class="wf-drift-row"><td>计算机（AI）</td><td>18.2%</td><td><strong>92</strong></td><td><span class="wf-alert-tag">过热</span></td></tr>
                      <tr class="wf-drift-row"><td>银行（红利）</td><td>12.6%</td><td><strong>85</strong></td><td><span class="wf-alert-tag">过热</span></td></tr>
                      <tr><td>医药生物</td><td>6.1%</td><td>38</td><td>正常</td></tr>
                      <tr><td>机械设备</td><td>4.8%</td><td>29</td><td>偏低</td></tr>
                    </tbody>
                  </table>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="1">← 步骤 1</button>
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf3Step2Next" data-wb-goto="3">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="3">
                <div class="wb-panel-head">
                  <h4>3 · 风格漂移监控</h4>
                  <p>扫描持仓基金风格暴露（L2 归因），确保「均衡基金」未偷偷变成「AI 基金」</p>
                </div>
                <button type="button" class="btn btn-outline" id="wf3DriftBtn">扫描风格漂移</button>
                <div class="wf-drift-result hidden" id="wf3DriftResult">
                  <table class="compare-table wf-nav-table">
                    <thead>
                      <tr><th>持仓基金</th><th>标签</th><th>科技暴露</th><th>漂移</th></tr>
                    </thead>
                    <tbody>
                      <tr class="wf-drift-row"><td>XX 均衡配置混合</td><td>均衡型</td><td>58%</td><td><span class="wf-drift-tag">漂移 &gt; 70</span></td></tr>
                      <tr><td>XX 价值精选</td><td>价值型</td><td>22%</td><td>正常</td></tr>
                      <tr><td>XX 固收+</td><td>固收+</td><td>8%</td><td>正常</td></tr>
                    </tbody>
                  </table>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="2">← 步骤 2</button>
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf3Step3Next" data-wb-goto="4">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="4">
                <div class="wb-panel-head">
                  <h4>4 · 生成调仓建议</h4>
                  <p>输出「减配过热行业 + 增配低位复苏行业」清单，附带 L3 归因数据</p>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="wf3RebalBtn">生成调仓建议</button>
                <div class="wf-rebal-result hidden" id="wf3RebalResult">
                  <div class="wf-rebal-list">
                    <div class="wf-rebal-item reduce">
                      <span class="wf-rebal-action">减配</span>
                      <div>
                        <strong>计算机（AI）· XX 科技成长混合</strong>
                        <p>L3 归因：赛道贡献 +2.1pct，但拥挤度 92 分，追高风险高</p>
                      </div>
                      <span class="wf-rebal-pct">-5%</span>
                    </div>
                    <div class="wf-rebal-item reduce">
                      <span class="wf-rebal-action">减配</span>
                      <div>
                        <strong>银行（红利）· XX 红利精选</strong>
                        <p>L3 归因：股息贡献稳定，但成交额占比超历史 90 分位</p>
                      </div>
                      <span class="wf-rebal-pct">-3%</span>
                    </div>
                    <div class="wf-rebal-item add">
                      <span class="wf-rebal-action">增配</span>
                      <div>
                        <strong>机械设备 · XX 先进制造混合</strong>
                        <p>L3 归因：复苏期受益，拥挤度 29 分，估值低位</p>
                      </div>
                      <span class="wf-rebal-pct positive">+5%</span>
                    </div>
                    <div class="wf-rebal-item add">
                      <span class="wf-rebal-action">增配</span>
                      <div>
                        <strong>医药生物 · XX 医药健康混合</strong>
                        <p>L3 归因：行业景气回升，组合低配 4.2pct</p>
                      </div>
                      <span class="wf-rebal-pct positive">+3%</span>
                    </div>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="3">← 步骤 3</button>
                  <button type="button" class="btn btn-primary btn-sm hidden" id="wf3Step4Next" data-wb-goto="5">下一步 →</button>
                </div>
              </div>

              <div class="wb-panel" data-wb-panel="5">
                <div class="wb-panel-head">
                  <h4>5 · 同步交易台账</h4>
                  <p>生成「卖过热 / 买低位」指令，交易员一键执行</p>
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="wf3SyncBtn">同步基构通</button>
                <div class="wf-sync-result hidden" id="wf3SyncResult">
                  <div class="wf-trade-list">
                    <div class="wf-trade-row"><span class="wf-trade-dir sell">卖出</span><span>XX 科技成长混合</span><span>500 万</span></div>
                    <div class="wf-trade-row"><span class="wf-trade-dir sell">卖出</span><span>XX 红利精选</span><span>300 万</span></div>
                    <div class="wf-trade-row"><span class="wf-trade-dir buy">买入</span><span>XX 先进制造混合</span><span>500 万</span></div>
                    <div class="wf-trade-row"><span class="wf-trade-dir buy">买入</span><span>XX 医药健康混合</span><span>300 万</span></div>
                  </div>
                  <div class="wf-effect-note">
                    <strong>效果</strong>
                    <p>每周一 9:00 收到 AI 策略报告，聚焦「防踏空 + 防回撤」，可直接用于晨会。</p>
                  </div>
                </div>
                <div class="wb-panel-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-wb-goto="4">← 步骤 4</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function initWorkflowDemo() {
  const root1 = document.getElementById("workflowDemo1");
  if (root1) {
    setupWhiteboxNav(root1);

    const saveBtn = document.getElementById("wf1SaveBtn");
    const saveResult = document.getElementById("wf1SaveResult");
    const step1Next = document.getElementById("wf1Step1Next");
    if (saveBtn && saveResult) {
      saveBtn.addEventListener("click", () => {
        if (saveResult.classList.contains("visible")) return;
        saveBtn.textContent = "已保存 ✓";
        saveBtn.disabled = true;
        saveResult.classList.remove("hidden");
        saveResult.classList.add("visible");
        if (step1Next) step1Next.classList.remove("hidden");
      });
    }

    const runBtn = document.getElementById("wf1RunBtn");
    const runResult = document.getElementById("wf1RunResult");
    const step2Next = document.getElementById("wf1Step2Next");
    if (runBtn && runResult) {
      runBtn.addEventListener("click", () => {
        if (runResult.classList.contains("visible")) return;
        runBtn.textContent = "运行完成 ✓";
        runBtn.disabled = true;
        runResult.classList.remove("hidden");
        runResult.classList.add("visible");
        if (step2Next) step2Next.classList.remove("hidden");
      });
    }

    const syncBtn = document.getElementById("wf1SyncBtn");
    const syncResult = document.getElementById("wf1SyncResult");
    if (syncBtn && syncResult) {
      syncBtn.addEventListener("click", () => {
        if (syncResult.classList.contains("visible")) return;
        syncBtn.textContent = "同步完成 ✓";
        syncBtn.disabled = true;
        syncResult.classList.remove("hidden");
        syncResult.classList.add("visible");
      });
    }
  }

  const root2 = document.getElementById("workflowDemo2");
  if (root2) {
    setupWhiteboxNav(root2);

    const navBtn = document.getElementById("wf2NavBtn");
    const navResult = document.getElementById("wf2NavResult");
    const step1Next = document.getElementById("wf2Step1Next");
    if (navBtn && navResult) {
      navBtn.addEventListener("click", () => {
        if (navResult.classList.contains("visible")) return;
        navResult.classList.remove("hidden");
        navResult.classList.add("visible");
        if (step1Next) step1Next.classList.remove("hidden");
      });
    }

    const styleBtn = document.getElementById("wf2StyleBtn");
    const styleResult = document.getElementById("wf2StyleResult");
    const step2Next = document.getElementById("wf2Step2Next");
    if (styleBtn && styleResult) {
      styleBtn.addEventListener("click", () => {
        if (styleResult.classList.contains("visible")) return;
        styleBtn.textContent = "筛查完成 ✓";
        styleBtn.disabled = true;
        styleResult.classList.remove("hidden");
        styleResult.classList.add("visible");
        if (step2Next) step2Next.classList.remove("hidden");
      });
    }

    const reportBtn = document.getElementById("wf2ReportBtn");
    const reportResult = document.getElementById("wf2ReportResult");
    if (reportBtn && reportResult) {
      reportBtn.addEventListener("click", () => {
        if (reportResult.classList.contains("visible")) return;
        reportBtn.textContent = "生成完成 ✓";
        reportBtn.disabled = true;
        reportResult.classList.remove("hidden");
        reportResult.classList.add("visible");
      });
    }
  }

  const root3 = document.getElementById("workflowDemo3");
  if (root3) {
    setupWhiteboxNav(root3);

    const steps = [
      { btn: "wf3ScanBtn", result: "wf3ScanResult", next: "wf3Step1Next", done: "扫描完成 ✓" },
      { btn: "wf3CrowdBtn", result: "wf3CrowdResult", next: "wf3Step2Next", done: "计算完成 ✓" },
      { btn: "wf3DriftBtn", result: "wf3DriftResult", next: "wf3Step3Next", done: "扫描完成 ✓" },
      { btn: "wf3RebalBtn", result: "wf3RebalResult", next: "wf3Step4Next", done: "生成完成 ✓" }
    ];

    steps.forEach(({ btn, result, next, done }) => {
      const btnEl = document.getElementById(btn);
      const resultEl = document.getElementById(result);
      const nextEl = document.getElementById(next);
      if (!btnEl || !resultEl) return;
      btnEl.addEventListener("click", () => {
        if (resultEl.classList.contains("visible")) return;
        btnEl.textContent = done;
        btnEl.disabled = true;
        resultEl.classList.remove("hidden");
        resultEl.classList.add("visible");
        if (nextEl) nextEl.classList.remove("hidden");
      });
    });

    const syncBtn = document.getElementById("wf3SyncBtn");
    const syncResult = document.getElementById("wf3SyncResult");
    if (syncBtn && syncResult) {
      syncBtn.addEventListener("click", () => {
        if (syncResult.classList.contains("visible")) return;
        syncBtn.textContent = "同步完成 ✓";
        syncBtn.disabled = true;
        syncResult.classList.remove("hidden");
        syncResult.classList.add("visible");
      });
    }
  }
}

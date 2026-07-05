const chatArea = document.getElementById('chatArea');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

const demoResponses = {
  '分析当前持仓的久期风险和收益结构': `根据您的持仓分析，当前组合加权久期为 <strong>2.8 年</strong>，处于中等偏低水平。

<strong>久期结构：</strong>
• 短久期（&lt;1年）：占比 28%，主要为货币型基金
• 中久期（1-3年）：占比 45%，债券型基金为主
• 长久期（&gt;3年）：占比 27%，含部分信用债

<strong>风险提示：</strong>若利率上行 25bp，组合估值影响约 -0.7%。建议关注央行货币政策信号，可适当缩短久期。`,

  '推荐3只适合当前市场环境的短债基金': `结合当前利率环境和您的风险偏好，推荐以下短债基金：

<strong>1. 招商产业债券A（217022）</strong>
近1年收益 4.2% · 最大回撤 -0.3% · 规模 85亿

<strong>2. 鹏华普天债券A（160602）</strong>
近1年收益 3.8% · 最大回撤 -0.2% · 规模 120亿

<strong>3. 广发纯债债券A（270048）</strong>
近1年收益 3.5% · 最大回撤 -0.15% · 规模 200亿

以上三只均符合您授信池白名单，可直接发起申购。`,

  '对比易方达稳健收益和南方多元债券近一年表现': `<strong>近一年业绩对比</strong>

| 指标 | 易方达稳健收益A | 南方多元债券A |
| 近1年收益 | +4.12% | +3.85% |
| 最大回撤 | -0.82% | -1.05% |
| 夏普比率 | 2.31 | 1.98 |
| 组合占比 | 16.9% | 12.8% |

<strong>结论：</strong>易方达稳健收益在收益和风控上均略优，南方多元债券信用下沉更深、弹性更大。当前市场环境下，维持现有配置比例较为合理。`,

  '生成今日固收类持仓调仓建议': `<strong>今日调仓建议（仅供参考）</strong>

<strong>建议减仓：</strong>
• 博时信用债券A：减 500 万（信用利差走阔，缩短信用暴露）

<strong>建议加仓：</strong>
• 华夏现金增利货币A：加 300 万（提高流动性缓冲）
• 易方达稳健收益债券A：加 200 万（利率债占比高，防御性好）

调仓后预计组合久期降至 2.6 年，流动性提升至 31%。是否需要我生成交易指令？`,
};

const defaultResponse = `感谢您的提问。作为智研 AI 助手，我可以帮您：

• 分析持仓结构与风险指标
• 筛选和对比基金产品
• 解读市场研报与政策
• 生成调仓和交易方案

请尝试上方快捷问题，或输入更具体的需求。`;

function autoResize(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
}

function hideWelcome() {
  const welcome = chatArea.querySelector('.chat-welcome');
  if (welcome) welcome.remove();
}

function appendMessage(role, content) {
  hideWelcome();
  const msg = document.createElement('div');
  msg.className = `msg msg-${role}`;

  if (role === 'user') {
    msg.innerHTML = `<div class="msg-bubble">${escapeHtml(content)}</div>`;
  } else {
    msg.innerHTML = `
      <div class="msg-ai-avatar">AI</div>
      <div class="msg-bubble">${content}</div>
    `;
  }

  chatArea.appendChild(msg);
  chatArea.scrollTop = chatArea.scrollHeight;
  return msg;
}

function showTyping() {
  hideWelcome();
  const msg = document.createElement('div');
  msg.className = 'msg msg-ai';
  msg.id = 'typingMsg';
  msg.innerHTML = `
    <div class="msg-ai-avatar">AI</div>
    <div class="msg-bubble">
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  chatArea.appendChild(msg);
  chatArea.scrollTop = chatArea.scrollHeight;
}

function removeTyping() {
  const typing = document.getElementById('typingMsg');
  if (typing) typing.remove();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function getResponse(query) {
  for (const [key, value] of Object.entries(demoResponses)) {
    if (query.includes(key) || key.includes(query)) {
      return value;
    }
  }
  return defaultResponse;
}

function sendMessage(text) {
  const query = text.trim();
  if (!query) return;

  chatInput.value = '';
  autoResize(chatInput);
  sendBtn.disabled = true;

  appendMessage('user', query);
  showTyping();

  setTimeout(() => {
    removeTyping();
    appendMessage('ai', getResponse(query));
    sendBtn.disabled = false;
    chatInput.focus();
  }, 800 + Math.random() * 600);
}

chatInput.addEventListener('input', () => autoResize(chatInput));

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage(chatInput.value);
  }
});

sendBtn.addEventListener('click', () => sendMessage(chatInput.value));

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    sendMessage(chip.dataset.prompt);
  });
});

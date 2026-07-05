# 基煜基金 · AI 投研助手 Demo

面向机构投资者的 AI 投研能力演示，界面风格参考基构通（基煜基金）。

## 页面结构

| 页面 | 文件 | 说明 |
|------|------|------|
| 首页 | `index.html` | 产品方案（背景锚定 · 产品内核） |
| 内核详情 | `detail.html?id=1~4` | 四大内核模块详情页 |
| 场景介绍 | `scene1-intro.html` | 场景一介绍 |
| 场景演示 | `scene1.html` | 场景一完整演示（7 步流程） |
| 附加 | `home.html` | 早期工作台首页（AI 对话 + 持仓看板） |

## 演示路径

```
index.html → scene1-intro.html → scene1.html
```

场景一流程：入口 → 上传合同 → 要素提取 → AI 约束翻译 → 方案生成 → 白盒透视 → 落地同步

## 快速预览

直接用浏览器打开 `index.html`，或将整个文件夹打包发给好友。

```powershell
cd C:\Users\Willa\Projects\institutional-fund-demo
python -m http.server 8080
# 访问 http://localhost:8080
```

## 技术说明

纯静态 HTML / CSS / JavaScript，无需安装依赖。

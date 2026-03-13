# 修仙H5游戏 - UI设计规范

> 基于《一念逍遥》视觉风格设计

---

## 1. 配色方案

### 1.1 主色调

| 颜色名称 | 色值 | 使用场景 |
|---------|------|----------|
| **金黄色** | `#D4AF37` | 主强调色、边框、重要文字 |
| **亮金色** | `#F4D03F` | 高亮状态、hover效果 |
| **暗金色** | `#B8860B` | 按钮渐变底层、阴影 |
| **紫金色** | `#8B5CF6` | 突破、稀有品质 |
| **亮紫色** | `#A78BFA` | 紫色高亮状态 |
| **朱红色** | `#EF4444` | 战斗、危险、HP条 |
| **亮红色** | `#F87171` | 危险状态高亮 |
| **青绿色** | `#10B981` | 恢复、成功状态 |
| **天蓝色** | `#3B82F6` | 灵气、法力条 |

### 1.2 背景色

| 颜色名称 | 色值 | 使用场景 |
|---------|------|----------|
| **深渊黑** | `#0A0A14` | 最底层背景 |
| **幽冥紫** | `#12121F` | 主要背景 |
| **夜幕蓝** | `#1A1A2E` | 卡片背景 |
| **古韵灰** | `#252542` | 次级背景 |
| **云纹紫** | `#2A2A45` | 悬浮层、输入框 |

### 1.3 文字色

| 颜色名称 | 色值 | 使用场景 |
|---------|------|----------|
| **白玉** | `#F5F5F5` | 主文字 |
| **银霜** | `#C0C0D0` | 次级文字 |
| **灰雾** | `#808090` | 辅助说明 |
| **暗纹** | `#505060` | 禁用文字 |

### 1.4 光晕效果

| 光晕名称 | 色值 | 使用场景 |
|---------|------|----------|
| 金色光晕 | `rgba(212, 175, 55, 0.4)` | 金色元素发光 |
| 紫色光晕 | `rgba(139, 92, 246, 0.4)` | 突破/稀有发光 |
| 红色光晕 | `rgba(239, 68, 68, 0.4)` | 战斗/警告发光 |
| 青色光晕 | `rgba(16, 185, 129, 0.3)` | 成功/恢复发光 |

---

## 2. 字体规范

### 2.1 字体家族

| 用途 | 字体 | 备选 |
|------|------|------|
| 标题/境界名 | `'Kaiti', '楷体', 'STKaiti', '华文楷体'` | serif |
| 正文/数字 | `'Microsoft YaHei', '微软雅黑'` | sans-serif |
| 数值显示 | `'Courier New', monospace` | 数字等宽 |

### 2.2 字号规范

| 元素 | 字号 |
|------|------|
| 游戏大标题 | 32px |
| 章节标题 | 24px |
| 卡片标题 | 18px |
| 正文 | 14px |
| 辅助说明 | 12px |
| 数值显示 | 16-20px |

---

## 3. 组件设计规范

### 3.1 卡片组件

```css
.card {
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.95) 0%, rgba(37, 37, 66, 0.95) 100%);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 20px;
  backdrop-filter: blur(10px);
}

/* 金色四角装饰 */
.card::before,
.card::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  border: 2px solid var(--gold);
  opacity: 0.6;
}

.card::before {
  top: 8px;
  left: 8px;
  border-right: none;
  border-bottom: none;
}

.card::after {
  bottom: 8px;
  right: 8px;
  border-left: none;
  border-top: none;
}
```

### 3.2 按钮组件

| 按钮类型 | 渐变 | 边框色 | 光晕 |
|---------|------|--------|------|
| 主按钮 | 金色渐变 | gold | glow-gold |
| 突破按钮 | 紫色渐变 | purple | glow-purple |
| 战斗按钮 | 红色渐变 | red | glow-red |
| 次按钮 | 深色渐变 | gold(50%透明度) | 无 |

```css
.btn {
  border-radius: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: bold;
  border: 2px solid;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

/* 流光效果 */
.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s;
}

.btn:hover::before {
  left: 100%;
}
```

### 3.3 进度条

| 类型 | 渐变 | 边框色 |
|------|------|--------|
| 修为条 | 金色渐变 | gold |
| HP条 | 红色渐变 | red |
| 灵气条 | 青色渐变 | blue |

```css
.progress-bar {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid var(--gold);
  border-radius: 12px;
  height: 24px;
  overflow: hidden;
}

.progress-fill {
  background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light));
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 14px;
  color: #1a1a1a;
}
```

### 3.4 标签导航

```css
.tabs {
  display: flex;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 4px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.tab {
  flex: 1;
  padding: 12px 8px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--text-2);
  cursor: pointer;
  transition: all 0.3s;
}

.tab.active {
  background: linear-gradient(135deg, var(--gold-dark), var(--gold));
  color: #1a1a1a;
  font-weight: bold;
}
```

### 3.5 底部导航

```css
.bottom-nav {
  background: linear-gradient(180deg, transparent 0%, rgba(10, 10, 20, 0.98) 30%);
  padding: 12px 16px 24px;
  border-top: 1px solid rgba(212, 175, 55, 0.2);
}

.nav-btn {
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  padding: 10px 8px;
}

.nav-btn.active {
  background: linear-gradient(135deg, var(--gold-dark), var(--gold));
  color: #1a1a1a;
  border-color: var(--gold);
}
```

---

## 4. 动画效果规范

### 4.1 浮动动画

```css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.floating {
  animation: float 3s ease-in-out infinite;
}
```

### 4.2 流光效果

```css
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.progress-fill::after,
.btn::before {
  content: '';
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: shimmer 2s infinite;
}
```

### 4.3 脉冲动画

```css
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.02); }
}

/* 突破按钮专用 */
@keyframes pulse-gold {
  0%, 100% { box-shadow: 0 0 20px var(--glow-gold); }
  50% { box-shadow: 0 0 40px var(--glow-gold); }
}

.breakthrough-btn {
  animation: pulse-gold 2s infinite;
}
```

### 4.4 弹窗动画

```css
@keyframes popup {
  0% { transform: scale(0.5); opacity: 0; }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes fade-in {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

### 4.5 境界升级特效

```css
@keyframes realm-upgrade {
  0% { 
    transform: scale(0.3); 
    opacity: 0;
    filter: blur(10px);
  }
  50% {
    transform: scale(1.2);
    opacity: 1;
    filter: blur(0);
  }
  100% { 
    transform: scale(1); 
    opacity: 1;
  }
}

@keyframes golden-rain {
  0% { transform: translateY(-20px); opacity: 1; }
  100% { transform: translateY(100px); opacity: 0; }
}
```

---

## 5. 界面布局规范

### 5.1 主界面结构

```
┌─────────────────────────────┐
│     顶部状态栏 (境界/资源)    │  ← 固定高度 60px
├─────────────────────────────┤
│                             │
│      主内容区域              │  ← 自适应
│      (修炼/战斗/背包)        │
│                             │
├─────────────────────────────┤
│     底部导航栏               │  ← 固定高度 70px
└─────────────────────────────┘
```

### 5.2 顶部状态栏

```css
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
}
```

### 5.3 背包格子

```css
.inventory-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}

.inventory-slot {
  aspect-ratio: 1;
  background: rgba(0, 0, 0, 0.4);
  border: 2px solid rgba(212, 175, 55, 0.3);
  border-radius: 8px;
}

.inventory-slot:hover:not(.empty) {
  border-color: var(--gold);
  box-shadow: 0 0 15px var(--glow-gold);
}
```

---

## 6. 品质颜色

| 品质 | 边框色 | 光晕 | 代表 |
|------|--------|------|------|
| 普通 | 灰色 | 无 | 常见物品 |
| 优秀 | 绿色 | 绿色 | 绿色装备 |
| 稀有 | 蓝色 | 蓝色 | 蓝色装备 |
| 史诗 | 紫色 | 紫色 | 紫色装备 |
| 传说 | 金色 | 金色 | 金色装备 |

---

## 7. 弹窗设计

### 7.1 确认弹窗

- 背景: 半透明黑色 `rgba(0, 0, 0, 0.85)`
- 卡片: 金色边框，圆角16px
- 按钮: 居中排列，主按钮在右

### 7.2 提示弹窗

- 从顶部滑入
- 2秒后自动消失
- 可设置成功(绿色)/警告(红色)类型

---

## 8. 特殊效果

### 8.1 突破特效

1. 全屏闪烁（紫色→金色）
2. 境界文字放大动画
3. 金色粒子下落效果
4. 背景云纹旋转

### 8.2 战斗打击感

1. 受击时目标闪烁
2. 伤害数字飘字
3. HP条平滑减少动画

### 8.3 获得物品

1. 物品图标放大弹入
2. 边框流光闪烁
3. 品质颜色光晕

---

## 9. 响应式适配

```css
/* 移动端优先 */
.container {
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
  padding-bottom: 90px;
}

/* 安全区域适配 */
@supports (padding-bottom: env(safe-area-inset-bottom)) {
  .bottom-nav {
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
  }
}
```

---

## 10. 设计资源

### 10.1 推荐图标风格

- 使用简洁的emoji作为图标
- 或使用古风线条图标
- 避免复杂的彩色图标

### 10.2 背景装饰

- 径向渐变营造氛围
- 云纹/祥云元素
- 星辰粒子效果

### 10.3 音效建议

- 修炼: 舒缓的笛声/古筝
- 战斗: 打击音效
- 突破: 雷鸣/钟声

---

*文档版本: 1.0*  
*创建日期: 2024*

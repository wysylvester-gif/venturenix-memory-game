# Venturenix LAB Memory Game — 設計方案

<response>
<idea>
**Design Movement**: Dark Glassmorphism × Emerald Tech

**Core Principles**:
1. 深邃暗色底（#0F172A）搭配半透明玻璃態卡片，製造層次感
2. 主色 Emerald Green (#10B981) 作為互動焦點與品牌識別
3. 3D CSS 翻牌動畫強調物理感與回饋感
4. 極簡頂部統計欄，資訊清晰不干擾遊戲

**Color Philosophy**:
- 背景：#0F172A（深海藍黑）→ 讓卡片在視覺上浮起
- 主色：#10B981（Emerald）→ 成功狀態、標題、按鈕
- 卡片背面：rgba(255,255,255,0.08) + backdrop-blur → 玻璃感
- 成功發光：0 0 20px rgba(16,185,129,0.6) → 翠綠光暈

**Layout Paradigm**:
- 頂部統計欄（固定）+ 居中 3×4 卡片網格
- 卡片等比例，generous padding，響應式縮放

**Signature Elements**:
1. 卡片背面顯示「Venturenix LAB」文字（Poppins bold，emerald色）
2. 成功配對後卡片邊框發出翠綠光暈 glow 效果
3. hover 時卡片輕微上浮 + scale(1.03)

**Interaction Philosophy**:
- 點擊即翻，600ms cubic-bezier 3D flip
- 不匹配：1000ms 後自動翻回，流暢動畫
- 新遊戲按鈕：瞬間洗牌重置

**Animation**:
- 翻牌：rotateY(0deg) → rotateY(180deg)，600ms cubic-bezier(0.4,0,0.2,1)
- hover lift：translateY(-4px) scale(1.03)，200ms ease
- 成功 glow：box-shadow pulse，0.5s ease-in-out

**Typography System**:
- 標題：Poppins 700（大、居中、#10B981）
- 統計文字：Inter 500（白色/灰色）
- 卡片背面：Poppins 600（#10B981）
</idea>
<probability>0.08</probability>
</response>

---
title: 7.1.2 螺纹紧固件简化画法与改错
order: 20
---

# 7.1.2 螺纹紧固件的简化画法、连接装配图与改错

> **对应教材**：《图学基础教程（第3版）》第 7 章 7.1（p.192 ~ 195）  
> **对应课堂**：第 12 次课 `00:23–01:07` · PPT Slides 4–16（8.2 螺纹紧固件）

常用的螺纹紧固件包括：**螺栓、螺母、垫圈、螺钉、双头螺柱、紧定螺钉**。因为它们都是**标准件**，国家标准对其尺寸与画法均有统一规定，装配图中一律采用**比例简化画法**，并用规定标记标出型号即可。

---

## 一、单个螺纹紧固件的规定标记与比例尺寸

> 下表中 $d$ 均为**螺纹公称直径（大径）**。老师特别提示：**单个螺母直接按国标简化画法绘制，不需要强行画内螺纹剖视图！**

| 紧固件 | 规定标记示例（PPT） | 含义解读 | 比例简化画法核心尺寸 |
| :--- | :--- | :--- | :--- |
| **六角螺母** | `螺母 GB/T 6170 M12` | 国标 GB/T 6170，公称直径 12 mm 的 I 型六角螺母 | 外接圆直径 **$2d$**，厚度 **$0.8d$** |
| **六角头螺栓** | `螺栓 GB/T 5780 M12×80` | 公称直径 12 mm，公称长度 $l=80\text{ mm}$ | 六角头外接圆 **$2d$**，头厚 **$0.7d$**，长度 $l$，端部倒角 $0.1d \times 45^\circ$ |
| **平垫圈** | `垫圈 GB/T 97.1 12` | 用于 **M12** 螺栓/螺钉的平垫圈（规格 `12` 指配 M12！） | 外径 **$2.2d$**，内径 **$1.1d$**，厚度 **$0.15d$** |
| **开槽圆柱头螺钉** | `螺钉 GB/T 65 M12×l` | 公称直径 12 mm，长度 $l$（用螺丝刀拧紧） | 头径 **$1.5d$**，头高 **$0.6d$**，槽宽 **$0.2d$**，槽深 **$0.3d$**，螺纹段长 $2d$（短螺钉全螺纹），倒角 $0.1d\times 45^\circ$ |

---

## 二、三大螺纹紧固件连接装配图画法（必考！）

### 1. 螺栓连接（穿过两块光孔板 + 垫圈 + 螺母）

适用场合：两个被连接件都不太厚，且背面有空间放置螺母，均加工**光孔**。

**有效长度计算公式**（算完后查标准表取相近标准长度 $l$）：

$$l_{\text{计}} = t_1 + t_2 + 0.15d\text{（垫圈厚）} + 0.8d\text{（螺母厚）} + 0.3d\text{（伸出余量）}$$

**画图 5 条铁律（Slide 7–8）**：
1. **标准件不剖**：剖切平面通过轴线时，**螺栓、螺母、垫圈均按不剖绘制**（不画剖面线）。
2. **两块板剖面线方向相反**：上下两个被连接件是不同零件，剖面线方向相反（$45^\circ$ 与 $135^\circ$）。
3. **光孔直径 $= 1.1d$**：为了能顺利穿入螺栓，孔径略大于螺栓大径 $d$，因此螺栓两侧留有**间隙**，且**两板结合面的水平接缝线会稍微露在间隙里**（不要擦掉！）。
4. **螺栓外螺纹线不能漏**：从螺纹终止线（一般在垫圈下方适当位置）一直往上到螺栓顶端倒角处，小径画细实线；螺母遮挡段按不剖画。
5. **推荐画图顺序**：**先画俯视图更方便**（从外到内依次画：两连接件外框 → 垫圈外圆 $2.2d$ → 六角螺母 $2d$ 与内切圆 → 螺栓顶端大径粗圆 + 内侧 $\frac{3}{4}$ 细圆），再向上对正投影画主视图！

---

### 2. 螺钉连接（上面板光孔 + 下面板螺纹盲孔）

适用场合：其中一个零件很厚（或背面无空间装螺母），不需要经常拆卸，直接将螺钉旋入下面板的螺纹孔中。

**旋入深度 $b_m$ 与有效长度计算公式（Slide 9）**：

$$l_{\text{计}} = b_m + t$$

其中旋入深度 $b_m$ 由**被旋入零件（下面板）的材料**决定：
- **钢 / 青铜**：$b_m = d$
- **铸铁**：$b_m = 1.25d \text{ 或 } 1.5d$
- **铝合金等轻金属**：$b_m = 2d$

**画图 5 条铁律（Slide 9–12）**：
1. **三步加工结构完整**：下面板内螺纹按 **钻孔（$120^\circ$ 锥底，比螺纹深 $0.5d$）→ 攻丝（螺纹终止线粗实线）→ 旋合（按外螺纹画）** 完整绘制；工程上也**允许将螺钉螺纹画到底**（Slide 10）。
2. **上面板光孔 $= 1.1d$**，两板剖面线方向相反，螺钉本身不剖。
3. **螺钉的螺纹终止线必须高出两板结合面**（至少进入上面板光孔内！否则螺钉拧不到底，压不紧两块板！）。
4. **剖面线画到粗实线**：下面板在旋合区剖面线画到外螺纹大径粗实线，在下方未旋合内螺纹区画到内螺纹小径粗实线（穿过细实线！）。
5. **俯视图开槽画法（最高频丢分点！）**：不论主视图中螺钉头的开槽方向如何，国标强制规定在**俯视图中开槽一律画成与水平线成 $45^\circ$ 斜线**！

---

### 3. 双头螺柱连接（“下面一半按螺钉画，上面一半按螺栓画”）

适用场合：被连接件之一很厚无法用螺栓，又需要**经常拆卸**（拆装时只拧松上面的螺母，不损坏机体上的内螺纹孔）。

**有效长度计算公式（Slide 13）**：

$$l_{\text{计}} = t + 0.15d\text{（垫圈厚）} + 0.8d\text{（螺母厚）} + 0.3d\text{（伸出余量）}$$

*(注：螺柱标记中的公称长度 $l$ **不包含**旋入端长度 $b_m$；$b_m$ 取值同螺钉：钢 $d$、铸铁 $1.25d\sim 1.5d$、铝 $2d$。)*

**画图 3 条核心铁律（p.93 改错必查！）**：
1. **旋入端必须全部旋入**：螺柱下端（旋入端）的**螺纹终止线必须与两被连接件的结合面平齐**！不能高于结合面，也不能低于结合面。
2. **下端按螺钉画**：下面板内螺纹孔同样具有 $120^\circ$ 钻孔锥顶角、$0.5d$ 钻孔余量、未旋合内螺纹细实线、大径对大径、小径对小径。
3. **上端按螺栓画**：上面板光孔为 $1.1d$（留间隙）；垫圈、螺母按不剖画；螺柱上端从螺纹终止线到顶端完整画出外螺纹小径细实线；俯视图不要漏画**垫圈外圆**，且顶端外螺纹 $\frac{3}{4}$ 细圆画在**内侧**！

---

### 4. 三大螺纹紧固件连接总对比（一图看懂区别）

<div style="overflow-x:auto;margin:1rem 0;">
<svg viewBox="0 0 680 260" style="max-width:680px;width:100%;height:auto;display:block;margin:0 auto;color:var(--vp-c-text-1);" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="螺栓、螺钉、双头螺柱连接画法对比示意图">
  <defs>
    <pattern id="h45" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
    <pattern id="h135" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--vp-c-text-2)" stroke-width="0.8"/>
    </pattern>
  </defs>

  <!-- 1. 螺栓连接 (左 x=110) -->
  <g transform="translate(10,0)">
    <text x="100" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">① 螺栓连接</text>
    <!-- 上下板剖面 (留1.1d间隙: 杆78~122, 孔74~126) -->
    <rect x="28" y="82" width="46" height="44" fill="url(#h45)"/>
    <rect x="126" y="82" width="46" height="44" fill="url(#h45)"/>
    <rect x="28" y="126" width="46" height="44" fill="url(#h135)"/>
    <rect x="126" y="126" width="46" height="44" fill="url(#h135)"/>
    <!-- 板轮廓 & 结合缝(含间隙露出!) -->
    <line x1="28" y1="82" x2="172" y2="82" stroke="currentColor" stroke-width="2"/>
    <line x1="28" y1="126" x2="78" y2="126" stroke="currentColor" stroke-width="2"/>
    <line x1="122" y1="126" x2="172" y2="126" stroke="currentColor" stroke-width="2"/>
    <line x1="28" y1="170" x2="172" y2="170" stroke="currentColor" stroke-width="2"/>
    <line x1="74" y1="82" x2="74" y2="170" stroke="currentColor" stroke-width="1.8"/>
    <line x1="126" y1="82" x2="126" y2="170" stroke="currentColor" stroke-width="1.8"/>
    <!-- 中心线 -->
    <line x1="100" y1="30" x2="100" y2="215" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
    <!-- 垫圈 (2.2d, 0.15d) -->
    <rect x="52" y="74" width="96" height="8" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <!-- 六角螺母 (2d, 0.8d) -->
    <rect x="58" y="46" width="84" height="28" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="46" x2="78" y2="74" stroke="currentColor" stroke-width="1.6"/>
    <line x1="122" y1="46" x2="122" y2="74" stroke="currentColor" stroke-width="1.6"/>
    <!-- 螺栓头 (下方, 0.7d) -->
    <rect x="58" y="170" width="84" height="26" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="170" x2="78" y2="196" stroke="currentColor" stroke-width="1.6"/>
    <line x1="122" y1="170" x2="122" y2="196" stroke="currentColor" stroke-width="1.6"/>
    <!-- 螺杆与顶部伸出 0.3d -->
    <polyline points="78,46 78,38 83,34 117,34 122,38 122,46" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="38" x2="122" y2="38" stroke="currentColor" stroke-width="1.8"/>
    <line x1="78" y1="82" x2="78" y2="170" stroke="currentColor" stroke-width="2"/>
    <line x1="122" y1="82" x2="122" y2="170" stroke="currentColor" stroke-width="2"/>
    <!-- 螺纹终止线 & 细实线 -->
    <line x1="78" y1="106" x2="122" y2="106" stroke="currentColor" stroke-width="2"/>
    <line x1="83" y1="35" x2="83" y2="46" stroke="currentColor" stroke-width="1"/>
    <line x1="117" y1="35" x2="117" y2="46" stroke="currentColor" stroke-width="1"/>
    <line x1="83" y1="82" x2="83" y2="106" stroke="currentColor" stroke-width="1"/>
    <line x1="117" y1="82" x2="117" y2="106" stroke="currentColor" stroke-width="1"/>
    <text x="100" y="232" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">两板光孔1.1d · 缝隙微露</text>
    <text x="100" y="248" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">螺栓/垫圈/螺母均不剖</text>
  </g>

  <!-- 2. 螺钉连接 (中 x=340) -->
  <g transform="translate(240,0)">
    <text x="100" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">② 螺钉连接</text>
    <!-- 上板光孔 1.1d -->
    <rect x="28" y="70" width="46" height="40" fill="url(#h45)"/>
    <rect x="126" y="70" width="46" height="40" fill="url(#h45)"/>
    <!-- 下板盲孔剖面（画到粗实线） -->
    <polygon points="28,110 78,110 78,162 83,162 83,195 100,205 117,195 117,162 122,162 122,110 172,110 172,214 28,214" fill="url(#h135)"/>
    <line x1="28" y1="70" x2="172" y2="70" stroke="currentColor" stroke-width="2"/>
    <line x1="28" y1="110" x2="78" y2="110" stroke="currentColor" stroke-width="2"/>
    <line x1="122" y1="110" x2="172" y2="110" stroke="currentColor" stroke-width="2"/>
    <line x1="74" y1="70" x2="74" y2="110" stroke="currentColor" stroke-width="1.8"/>
    <line x1="126" y1="70" x2="126" y2="110" stroke="currentColor" stroke-width="1.8"/>
    <line x1="100" y1="30" x2="100" y2="218" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
    <!-- 圆柱头 + 槽 -->
    <polyline points="67,70 67,44 95,44 95,56 105,56 105,44 133,44 133,70 67,70" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <!-- 螺钉杆 -->
    <polyline points="78,70 78,156 84,162 116,162 122,156 122,70" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="156" x2="122" y2="156" stroke="currentColor" stroke-width="1.8"/>
    <!-- 螺钉终止线(须高于结合面!) -->
    <line x1="78" y1="95" x2="122" y2="95" stroke="currentColor" stroke-width="2"/>
    <line x1="83" y1="95" x2="83" y2="161" stroke="currentColor" stroke-width="1"/>
    <line x1="117" y1="95" x2="117" y2="161" stroke="currentColor" stroke-width="1"/>
    <!-- 未旋合内螺纹 + 120° 孔底 -->
    <polyline points="83,161 83,195 100,205 117,195 117,161" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="83" y1="195" x2="117" y2="195" stroke="currentColor" stroke-width="1.8"/>
    <line x1="78" y1="178" x2="122" y2="178" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="156" x2="78" y2="178" stroke="currentColor" stroke-width="1"/>
    <line x1="122" y1="156" x2="122" y2="178" stroke="currentColor" stroke-width="1"/>
    <text x="100" y="232" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">终止线高于结合面 · 孔底120°</text>
    <text x="100" y="248" font-size="11" text-anchor="middle" fill="var(--vp-c-brand-1)">俯视图开槽必画斜45°！</text>
  </g>

  <!-- 3. 双头螺柱连接 (右 x=570) -->
  <g transform="translate(470,0)">
    <text x="100" y="20" font-size="13" font-weight="600" text-anchor="middle" fill="var(--vp-c-brand-1)">③ 双头螺柱连接</text>
    <!-- 上板光孔 1.1d -->
    <rect x="28" y="82" width="46" height="36" fill="url(#h45)"/>
    <rect x="126" y="82" width="46" height="36" fill="url(#h45)"/>
    <!-- 下板盲孔 -->
    <polygon points="28,118 78,118 78,166 83,166 83,196 100,206 117,196 117,166 122,166 122,118 172,118 172,214 28,214" fill="url(#h135)"/>
    <line x1="28" y1="82" x2="172" y2="82" stroke="currentColor" stroke-width="2"/>
    <line x1="28" y1="118" x2="172" y2="118" stroke="currentColor" stroke-width="2"/>
    <line x1="74" y1="82" x2="74" y2="118" stroke="currentColor" stroke-width="1.8"/>
    <line x1="126" y1="82" x2="126" y2="118" stroke="currentColor" stroke-width="1.8"/>
    <line x1="100" y1="30" x2="100" y2="218" stroke="var(--vp-c-brand-1)" stroke-width="0.8" stroke-dasharray="12 3 2 3"/>
    <!-- 垫圈与螺母 -->
    <rect x="52" y="74" width="96" height="8" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <rect x="58" y="46" width="84" height="28" fill="var(--vp-c-bg)" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="46" x2="78" y2="74" stroke="currentColor" stroke-width="1.6"/>
    <line x1="122" y1="46" x2="122" y2="74" stroke="currentColor" stroke-width="1.6"/>
    <!-- 螺柱杆 -->
    <polyline points="78,46 78,38 83,34 117,34 122,38 122,46" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="38" x2="122" y2="38" stroke="currentColor" stroke-width="1.8"/>
    <polyline points="78,82 78,160 84,166 116,166 122,160 122,82" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="160" x2="122" y2="160" stroke="currentColor" stroke-width="1.8"/>
    <!-- 上端外螺纹细线(终止线在y=96) -->
    <line x1="78" y1="96" x2="122" y2="96" stroke="currentColor" stroke-width="2"/>
    <line x1="83" y1="35" x2="83" y2="46" stroke="currentColor" stroke-width="1"/>
    <line x1="117" y1="35" x2="117" y2="46" stroke="currentColor" stroke-width="1"/>
    <line x1="83" y1="82" x2="83" y2="96" stroke="currentColor" stroke-width="1"/>
    <line x1="117" y1="82" x2="117" y2="96" stroke="currentColor" stroke-width="1"/>
    <!-- 旋入端终止线与结合面 y=118 平齐！ -->
    <line x1="83" y1="118" x2="83" y2="165" stroke="currentColor" stroke-width="1"/>
    <line x1="117" y1="118" x2="117" y2="165" stroke="currentColor" stroke-width="1"/>
    <!-- 未旋合内螺纹 + 120° 孔底 -->
    <polyline points="83,165 83,196 100,206 117,196 117,165" fill="none" stroke="currentColor" stroke-width="2"/>
    <line x1="83" y1="196" x2="117" y2="196" stroke="currentColor" stroke-width="1.8"/>
    <line x1="78" y1="181" x2="122" y2="181" stroke="currentColor" stroke-width="2"/>
    <line x1="78" y1="160" x2="78" y2="181" stroke="currentColor" stroke-width="1"/>
    <line x1="122" y1="160" x2="122" y2="181" stroke="currentColor" stroke-width="1"/>
    <text x="100" y="232" font-size="11" text-anchor="middle" fill="var(--vp-c-brand-1)">旋入端终止线与结合面平齐！</text>
    <text x="100" y="248" font-size="11" text-anchor="middle" fill="var(--vp-c-text-2)">下按螺钉画 · 上按螺栓画</text>
  </g>
</svg>
</div>

---

## 三、紧定螺钉联接（Slide 16）

用于轴与轴上零件（如齿轮、带轮、轴套）之间的**相对位置固定**，防止轴向窜动或轻微转动（例如习题集 p.98 轴系装配图中的紧定螺钉 `GB/T 71-1985`）。

| 紧定螺钉类型 | 定位原理 | 轴上对应结构 |
| :--- | :--- | :--- |
| **锥端紧定螺钉** | 靠端部锥面顶入机件上的**小锥坑**起定位固定作用 | 轴上钻 $90^\circ$/$120^\circ$ 锥坑（如 p.99 的 $\Phi 5$ 凹坑） |
| **柱端紧定螺钉** | 靠端部小圆柱插入机件上的**小孔或环槽**起定位固定作用 | 轴上钻圆柱小孔或切环槽 |
| **平端紧定螺钉** | 靠端平面压紧机件表面产生的**摩擦力**定位（不伤轴表面） | 轴上可磨出小平面 |

> **画法要点**：本质仍属于螺钉连接，旋合部分同样严格遵守**大径对大径、小径对小径、按外螺纹画**的原则。

---

## 四、紧固件画法高频错误总表（Slide 11–12 & p.93）

| 常见错误类型 | 错因与正确改法 |
| :--- | :--- |
| **螺钉/螺柱旋入端螺纹终止线位置错** | **螺钉**终止线必须**高于结合面**（进入上板光孔内）；**双头螺柱**旋入端终止线必须**与结合面平齐** |
| **上板通孔未画 $1.1d$ 间隙** | 光孔与螺杆不能贴死画成一条线，必须画成 $1.1d$ 留出间隙 |
| **孔底画平底或 $90^\circ$** | 麻花钻底孔锥顶角一律画 **$120^\circ$**，钻孔深于螺纹约 $0.5d$ |
| **内螺纹剖面线只画到细实线** | 剖面线必须穿过细实线，画到表示内孔小径的**粗实线**为止 |
| **大径、小径未对齐或线型画反** | 外螺纹大径（粗）对内螺纹大径（细），外螺纹小径（细）对内螺纹小径（粗） |
| **螺钉俯视图开槽画水平/竖直** | 国标规定俯视图开槽必须画成 **倾斜 $45^\circ$** |
| **俯视图漏画垫圈 / $\frac{3}{4}$ 细圆画在外圈** | 螺栓/螺柱俯视图要画出垫圈外圆，且螺杆顶面是**外螺纹**，$\frac{3}{4}$ 细圆必须画在**里圈** |

(() => {
  const DATA = window.REVIEW_DATA;
  const teacherLabel = "应用数学教研室《数学分析（一）参考资料》2026-12-08";

  const teacherPoints = [
    {
      id: "ma-2-5", subject: "analysis", chapter: "第二章", section: "§3", priority: "P0",
      title: "压缩映射与柯西收敛准则",
      summary: "若相邻两项距离按固定比例 k<1 收缩，就可以把任意远处两项的差放成等比级数，从而得到柯西列。",
      conditions: "|xₙ₊₁−xₙ|≤k|xₙ−xₙ₋₁|，0<k<1。",
      cues: ["把远处两项拆成连续相邻差之和", "反复使用压缩条件", "用 kⁿ→0 和几何级数控制总误差", "由柯西准则得收敛"],
      pitfalls: "只证明相邻两项差趋 0 还不够，必须控制任意 n、m 之间的差。",
      questionIds: []
    },
    {
      id: "ma-5-7", subject: "analysis", chapter: "第五章", section: "§2-§4", priority: "P0",
      title: "莱布尼茨公式与对数求导",
      summary: "乘积高阶导数用莱布尼茨公式；幂指函数先取对数再求导。",
      conditions: "(uv)⁽ⁿ⁾=Σ C(n,k)u⁽ᵏ⁾v⁽ⁿ⁻ᵏ⁾；y=xˣ 时 ln y=x ln x。",
      cues: ["多项式乘指数函数时把多项式作为低阶导数迅速变零的一方", "幂指函数两边取对数", "左侧 ln y 求导要乘 y′"],
      pitfalls: "二项式系数漏写；取对数后忘记左边是 y′/y。",
      questionIds: []
    },
    {
      id: "ma-6-9", subject: "analysis", chapter: "第六章", section: "§1", priority: "P0",
      title: "中值定理辅助函数构造",
      summary: "要证 f′(ξ)=f(ξ)，可构造 F(x)=e⁻ˣf(x)；要得到 f′(ξ)−f(ξ)=0，关键是让求导后的因子出现。",
      conditions: "f 在闭区间连续、开区间可导，且已知端点关系使 F(a)=F(b)。",
      cues: ["把待证等式看成某个乘积求导后括号内的部分", "指数因子用于抵消导数项", "检查辅助函数端点是否相等"],
      pitfalls: "只写辅助函数不验证连续、可导和端点相等，无法使用罗尔定理。",
      questionIds: []
    },
    {
      id: "ma-7-2", subject: "analysis", chapter: "第七章", section: "§1", priority: "P0",
      title: "实数完备性六大定理及证明框架",
      summary: "确界原理、单调有界、区间套、致密性、聚点、柯西准则互相等价，是闭区间连续函数性质和复杂存在性证明的后备工具。",
      conditions: "致密性：有界数列必有收敛子列；区间套：闭、嵌套且长度趋 0。",
      cues: ["证明函数无界或取到最值时常用反证 + 致密性", "证明确界或单调数列收敛常用区间套", "复杂递推收常用压缩映射 + 柯西准则"],
      pitfalls: "只背定理名称，不记条件；使用致密性时忘记说明子列极限仍在闭区间内。",
      questionIds: []
    }
  ];

  const teacherFormulas = [
    {
      id: "f-ma-37", subject: "analysis", chapter: "第五章", priority: "P0", title: "莱布尼茨公式",
      latex: String.raw`\((uv)^{(n)}=\sum_{k=0}^{n}\binom nk u^{(k)}v^{(n-k)}\)`,
      conditions: "u、v 在讨论点处具有所需高阶导数。", cue: "多项式乘 e^{ax}、sin x 的 n 阶导数。",
      pitfall: "v 是高次多项式时，只需保留有限项。"
    },
    {
      id: "f-ma-38", subject: "analysis", chapter: "第五章", priority: "P0", title: "对数求导",
      latex: String.raw`\(y=x^x\Rightarrow \frac{y'}y=\ln x+1\Rightarrow y'=x^x(\ln x+1)\)`,
      conditions: "x>0，y 为正函数。", cue: "底数和指数都含 x 的幂指函数。",
      pitfall: "别忘了外侧乘回原函数 y。"
    },
    {
      id: "f-ma-39", subject: "analysis", chapter: "第六章", priority: "P0", title: "罗尔辅助函数",
      latex: String.raw`\(F(x)=e^{-x}f(x)\Rightarrow F'(x)=e^{-x}[f'(x)-f(x)]\)`,
      conditions: "f 在区间连续可导，且 f(a)=f(b)=0。", cue: "证明存在 ξ 使 f′(ξ)=f(ξ)。",
      pitfall: "还要验证指数因子不为 0。"
    },
    {
      id: "f-ma-40", subject: "analysis", chapter: "第二章", priority: "P0", title: "压缩映射估计",
      latex: String.raw`\(|x_{n+p}-x_n|\le |x_2-x_1|\frac{k^{n-1}}{1-k}\)`,
      conditions: "|x_{m+1}-x_m|≤k|x_m-x_{m-1}|，0<k<1。", cue: "递推差值按比例缩小时证收敛。",
      pitfall: "相邻差趋 0 本身不能替代柯西估计。"
    },
    {
      id: "f-ma-41", subject: "analysis", chapter: "第四章", priority: "P0", title: "正弦的一致连续估计",
      latex: String.raw`\(|\sin x-\sin y|\le |x-y|\)`,
      conditions: "任意实数 x、y。", cue: "证明 sin x 或 cos x 在 R 上一致连续。",
      pitfall: "sin(1/x) 不能使用该全局估计。"
    },
    {
      id: "f-ma-42", subject: "analysis", chapter: "第六章", priority: "P0", title: "泰勒二阶差分",
      latex: String.raw`\(\frac{f(h)-2f(0)+f(-h)}{h^2}\to f''(0)\)`,
      conditions: "f 在 0 处二阶可导/二阶泰勒展开。", cue: "对称二阶差商与 f″ 的关系。",
      pitfall: "展开时必须保留 o(h²)。"
    }
  ];

  const q = (id, chapter, type, points, title, stem, answerText, solution, tip, difficulty = "中等") => ({
    id, subject: "analysis", chapter, sourceType: "teacher", sourceLabel: teacherLabel,
    questionType: type, points, title, stem, answerText, solution, tip, options: null, score: "", difficulty
  });

  const teacherQuestions = [
    q("ma-t01", "第一章", "证明", ["ma-1-4"], "小数部分函数的周期性",
      String.raw`证明 \(f(x)=x-[x]\) 是周期函数，并求最小正周期。`,
      "最小正周期为 1。",
      [
        String.raw`对正整数 T，\(f(x+T)=x+T-[x+T]=x+T-([x]+T)=x-[x]=f(x)\)。`,
        "所以正整数都是周期；若 0<T<1，取 x=0 可见无法始终成立，故最小正周期为 1。"
      ], "取整数边界点可直接排除更小正周期。", "基础"),
    q("ma-t02", "第二章", "计算", ["ma-2-2", "ma-2-3"], "夹逼定理求 n 次根号 n",
      String.raw`求 \(\displaystyle\lim_{n\to\infty}\sqrt[n]{n}\)。`,
      "1。",
      [
        "令 n^(1/n)=1+hₙ，hₙ≥0。",
        "二项式展开得 n=(1+hₙ)ⁿ≥n(n−1)hₙ²/2，所以 0≤hₙ≤√(2/(n−1))。",
        "由夹逼准则 hₙ→0，所以 n^(1/n)→1。"
      ], "n^(1/n) 不能直接约成 1，要用二项式估计。", "中等"),
    q("ma-t03", "第二章", "证明", ["ma-2-5"], "压缩映射满足柯西准则",
      String.raw`设 0<k<1，且 |xₙ₊₁−xₙ|≤k|xₙ−xₙ₋₁|。证明 {xₙ} 收敛。`,
      "把 |xₙ₊ₚ−xₙ| 放成 kⁿ⁻¹|x₂−x₁|/(1−k)。",
      [
        "将远处两项差拆成连续相邻差之和，并连续使用压缩条件。",
        "得到 |xₙ₊ₚ−xₙ|≤|x₂−x₁|(kⁿ⁻¹+…+kⁿ⁺ᵖ⁻²)≤|x₂−x₁|kⁿ⁻¹/(1−k)。",
        "因 kⁿ→0，任意 ε 都可控制远处两项差，由柯西准则得证。"
      ], "压缩映射的核心是控制任意远处两项，而不只是相邻两项。", "较难"),
    q("ma-t04", "第三章", "证明", ["ma-3-1"], "用 ε−δ 定义证明函数极限",
      String.raw`用定义证明 \(\displaystyle\lim_{x\to1}(2x+1)=3\)。`,
      "取 δ=ε/2 即可。",
      [
        "|(2x+1)−3|=2|x−1|。",
        "任给 ε>0，取 δ=ε/2。",
        "当 0<|x−1|<δ 时，函数值与 3 的差小于 ε，故极限为 3。"
      ], "函数极限定义不要求 f 在 x₀ 有定义，且可用 0<|x−x₀|。", "基础"),
    q("ma-t05", "第三章", "计算", ["ma-3-4", "ma-3-5"], "三角式等价无穷小",
      String.raw`求 \(\displaystyle\lim_{x\to0}\frac{\tan x-\sin x}{x^3}\)。`,
      "1/2。",
      [
        "tan x−sin x=sin x(1/cos x−1)=sin x(1−cos x)/cos x。",
        "x→0 时 sin x~x、1−cos x~x²/2、cos x→1。",
        "原极限为 (x·x²/2)/x³=1/2。"
      ], "先因式分解，再用乘除中的等价无穷小。", "基础"),
    q("ma-t06", "第四章", "证明", ["ma-4-2"], "零点定理证明方程的正根范围",
      String.raw`设 a>0,b>0。证明方程 x=a sin x+b 至少有一个正根，且不超过 a+b。`,
      "对 F(x)=x−a sin x−b 在 [0,a+b] 上用零点定理。",
      [
        "F(0)=−b<0。",
        "F(a+b)=a[1−sin(a+b)]≥0。",
        "若等于 0 则 a+b 为根；若大于 0，由零点定理在 (0,a+b) 内有根。"
      ], "端点函数值允许等号，要分等于 0 和大于 0 两种情形。", "中等"),
    q("ma-t07", "第四章", "证明", ["ma-4-3"], "正弦函数与 sin(1/x) 的一致连续对比",
      String.raw`证明 sin x 在 R 上一致连续，而 sin(1/x) 在 (0,1) 上不一致连续。`,
      "前者用 |sin x−sin y|≤|x−y|；后者取两列趋于 0 且函数值恒为 1、−1 的点。",
      [
        "|sin x−sin y|≤|x−y|，取 δ=ε 得 sin x 在 R 上一致连续。",
        "取 xₙ=1/(2nπ+π/2)，yₙ=1/(2nπ−π/2)。",
        "两者距离趋 0，但 sin(1/xₙ)−sin(1/yₙ)=2，故 sin(1/x) 不一致连续。"
      ], "否定一致连续要构造两列点。", "中等"),
    q("ma-t08", "第五章", "计算", ["ma-5-3"], "摆线参数方程二阶导数",
      String.raw`设 \(x=a(t-\sin t),y=a(1-\cos t)\)，a>0。求 \(\frac{d^2y}{dx^2}\)。`,
      String.raw`\(-\frac1{4a\sin^4(t/2)}\)。`,
      [
        "dy/dx=(a sin t)/(a(1−cos t))=cot(t/2)。",
        "二阶导数为 d(cot(t/2))/dt ÷ dx/dt。",
        "化简得 −1/[4a sin⁴(t/2)]。"
      ], "二阶导数必须再对参数求导并除以 x′(t)。", "中等"),
    q("ma-t09", "第五章", "计算", ["ma-5-4", "ma-5-7"], "莱布尼茨公式求十阶导数",
      String.raw`设 \(y=x^2e^{2x}\)，求 \(y^{(10)}\)。`,
      String.raw`\(2^9e^{2x}(2x^2+20x+45)\)。`,
      [
        "用莱布尼茨公式，x² 的三阶及以上导数为 0，只保留 k=1,2,3 对应的三项。",
        "y⁽¹⁰⁾=2¹⁰e²ˣx²+10·2⁹e²ˣ·2x+45·2⁸e²ˣ·2。",
        "提取 2⁹e²ˣ，得 2x²+20x+45。"
      ], "把 x² 作为低阶导数迅速变零的一方，能只算三项。", "中等"),
    q("ma-t10", "第五章", "计算", ["ma-5-7"], "对数求导法",
      String.raw`设 \(y=x^x\)（x>0），求 y′。`,
      String.raw`\(y'=x^x(\ln x+1)\)。`,
      [
        "两边取对数 ln y=x ln x。",
        "对 x 求导得 y′/y=ln x+1。",
        "所以 y′=xˣ(ln x+1)。"
      ], "幂指函数先取对数；左边导数为 y′/y。", "基础"),
    q("ma-t11", "第六章", "证明", ["ma-6-1", "ma-6-2"], "柯西中值定理证明对数双边不等式",
      String.raw`证明：对 x>0，有 \(\frac{x}{1+x}<\ln(1+x)<x\)。`,
      "对 f(t)=ln(1+t)、g(t)=t 在 [0,x] 使用柯西中值定理。",
      [
        "存在 ξ∈(0,x)，使 ln(1+x)/x=1/(1+ξ)。",
        "由 0<ξ<x 得 1/(1+x)<1/(1+ξ)<1。",
        "两边乘 x>0 即得 x/(1+x)<ln(1+x)<x。"
      ], "双边不等式的中间比值可用柯西中值定理精确刻画。", "中等"),
    q("ma-t12", "第六章", "证明", ["ma-6-1", "ma-6-9"], "构造指数辅助函数使用罗尔定理",
      String.raw`设 f 在 [0,1] 连续、在 (0,1) 可导，且 f(0)=f(1)=0。证明存在 ξ∈(0,1) 使 f′(ξ)=f(ξ)。`,
      "构造 F(x)=e⁻ˣf(x)，使用罗尔定理。",
      [
        "F 在 [0,1] 连续、在 (0,1) 可导。",
        "F(0)=F(1)=0，由罗尔定理有 F′(ξ)=0。",
        "F′(x)=e⁻ˣ[f′(x)−f(x)]，因 e⁻ξ≠0，所以 f′(ξ)=f(ξ)。"
      ], "看到 f′−f 就优先想到乘 e⁻ˣ。", "中等"),
    q("ma-t13", "第六章", "计算", ["ma-6-2"], "洛必达与等价无穷小配合",
      String.raw`求 \(\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}\)。`,
      "1/6。",
      [
        "这是 0/0 型，用洛必达得 (1−cos x)/(3x²)。",
        "1−cos x~x²/2，所以极限为 1/6。"
      ], "洛必达后及时用等价无穷小，可以少求一次导。", "基础"),
    q("ma-t14", "第六章", "计算", ["ma-6-3"], "泰勒公式计算四阶极限",
      String.raw`求 \(\displaystyle\lim_{x\to0}\frac{\cos x-e^{-x^2/2}}{x^4}\)。`,
      "-1/12。",
      [
        "cos x=1−x²/2+x⁴/24+o(x⁴)。",
        "e^(−x²/2)=1−x²/2+x⁴/8+o(x⁴)。",
        "相减后主项为 (1/24−1/8)x⁴=−x⁴/12，所以极限为 −1/12。"
      ], "两项展开到 x⁴，低阶项必须完全抵消。", "中等"),
    q("ma-t15", "第六章", "证明", ["ma-6-3"], "泰勒公式证明二阶对称差商",
      String.raw`设 f 在 0 处二阶可导。证明 \(\displaystyle\lim_{h\to0}\frac{f(h)-2f(0)+f(-h)}{h^2}=f''(0)\)。`,
      "分别展开 f(h) 与 f(−h) 到二阶。",
      [
        "f(h)=f(0)+f′(0)h+f″(0)h²/2+o(h²)。",
        "f(−h)=f(0)−f′(0)h+f″(0)h²/2+o(h²)。",
        "相加后代入，一次项抵消，得到 f″(0)+o(h²)/h²→f″(0)。"
      ], "对称结构的奇次项会抵消，余项必须写 o(h²)。", "中等"),
    q("ma-t16", "第七章", "证明", ["ma-7-1", "ma-7-2"], "用致密性定理证明闭区间连续函数有界",
      String.raw`设 f 在 [a,b] 上连续。用致密性定理证明 f 在 [a,b] 上有界。`,
      "反证：若 |f(xₙ)|>n，取有界点列 xₙ 的收敛子列，再由连续性得矛盾。",
      [
        "假设 f 无界，则对每个 n 存在 xₙ∈[a,b] 使 |f(xₙ)|>n。",
        "点列 {xₙ} 有界，由致密性定理存在收敛子列 xₙₖ→x₀∈[a,b]。",
        "连续性给出 f(xₙₖ)→f(x₀)，应收敛有界，但 |f(xₙₖ)|→∞，矛盾。"
      ], "无界性先制造强发散点列，再用有界子列与连续性冲突。", "较难")
  ];

  const existingPointIds = new Set(DATA.points.map((item) => item.id));
  const existingFormulaIds = new Set(DATA.formulas.map((item) => item.id));
  const existingQuestionIds = new Set(DATA.questions.map((item) => item.id));
  DATA.points.push(...teacherPoints.filter((item) => !existingPointIds.has(item.id)));
  DATA.formulas.push(...teacherFormulas.filter((item) => !existingFormulaIds.has(item.id)));
  DATA.questions.push(...teacherQuestions.filter((item) => !existingQuestionIds.has(item.id)));
  DATA.meta.teacherReference = teacherLabel;
  DATA.meta.sourceNote += " 已另设“老师复习资料重点”，按 2026-12-08 应用数学教研室《数学分析（一）参考资料》逐项补入经典例题。";

  const add = (taskId, questionIds) => {
    const item = DATA.tasks.find((task) => task.id === taskId);
    if (!item) return;
    item.questionIds = [...new Set([...item.questionIds, ...questionIds])];
  };
  add("t03", ["ma-t02", "ma-t03"]);
  add("t07", ["ma-t04", "ma-t05"]);
  add("t11", ["ma-t06", "ma-t07"]);
  add("t14", ["ma-t08", "ma-t09", "ma-t10"]);
  add("t18", ["ma-t11", "ma-t12", "ma-t13"]);
  add("t21", ["ma-t14", "ma-t15"]);
  add("t29", ["ma-t16"]);
})();

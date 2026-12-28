(() => {
  const DATA = window.REVIEW_DATA;
  const similar = "同类师范院校第一学期期末卷型同型题";

  const extraQuestions = [
    {
      id: "ma-q35", subject: "analysis", chapter: "第三章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-3-4"], title: "指数函数与一次项的差",
      stem: String.raw`计算 \(\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}\)。`,
      answerText: String.raw`\(\frac12\)。`,
      solution: [
        String.raw`展开 \(e^x=1+x+\frac{x^2}{2}+o(x^2)\)。`,
        String.raw`代入得 \(\frac{x^2/2+o(x^2)}{x^2}\to\frac12\)。`
      ], tip: "有加减抵消时优先泰勒，不要直接把 eˣ−1 换成 x。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ma-q36", subject: "analysis", chapter: "第四章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-4-1"], title: "无穷间断点",
      stem: String.raw`讨论 \(f(x)=\frac1{x-2}\) 在 \(x=2\) 处的间断点类型。`,
      answerText: "第二类无穷间断点。",
      solution: [
        String.raw`当 \(x\to2^+\) 时 \(f(x)\to+\infty\)，当 \(x\to2^-\) 时 \(f(x)\to-\infty\)。`,
        "左右极限都不是有限数，所以是第二类无穷间断点。"
      ], tip: "左右无界就直接归入第二类的无穷间断点。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ma-q37", subject: "analysis", chapter: "第五章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-5-1"], title: "用导数写切线方程",
      stem: String.raw`求曲线 \(y=x^2\) 在点 \((1,1)\) 处的切线方程。`,
      answerText: String.raw`\(y=2x-1\)。`,
      solution: [
        String.raw`\(y'=2x\)，在 \(x=1\) 处斜率为 2。`,
        String.raw`切线：\(y-1=2(x-1)\)，即 \(y=2x-1\)。`
      ], tip: "点斜式先写 y−y₀=k(x−x₀)。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ma-q38", subject: "analysis", chapter: "第五章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-5-2"], title: "隐函数求导",
      stem: String.raw`设 \(x^2+y^2=1\)，且 \(y\ne0\)。求 \(\frac{dy}{dx}\)，并求点 \((0,1)\) 处的切线斜率。`,
      answerText: String.raw`\(y'=-x/y\)，在 \((0,1)\) 处斜率为 0。`,
      solution: [
        "两边对 x 求导，把 y 看成 x 的函数：2x+2yy′=0。",
        String.raw`因此 \(y'=-x/y\)。`,
        "代入 (0,1)，得到斜率为 0。"
      ], tip: "隐函数求导时，对 y 求导后要乘 y′。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ma-q39", subject: "analysis", chapter: "第五章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-5-2"], title: "反函数导数",
      stem: String.raw`设 \(f(x)=x^3+x\)，且反函数记为 \(f^{-1}\)。求 \((f^{-1})'(2)\)。`,
      answerText: String.raw`\(\frac14\)。`,
      solution: [
        String.raw`因为 \(f(1)=2\)，所以 \(f^{-1}(2)=1\)。`,
        String.raw`\(f'(x)=3x^2+1\)，\(f'(1)=4\)。`,
        String.raw`反函数求导得 \((f^{-1})'(2)=1/f'(1)=1/4\)。`
      ], tip: "反函数导数是原函数导数的倒数，但变量要对应。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ma-q40", subject: "analysis", chapter: "第六章", sourceType: "similar", sourceLabel: similar,
      questionType: "证明", points: ["ma-6-1"], title: "对数不等式",
      stem: String.raw`证明：当 \(x>0\) 时，\(\ln(1+x)<x\)。`,
      answerText: "对 f(x)=x−ln(1+x) 使用导数判单调。",
      solution: [
        String.raw`令 \(f(x)=x-\ln(1+x)\)，则 \(f(0)=0\)。`,
        String.raw`\(f'(x)=1-\frac1{1+x}=\frac{x}{1+x}>0\)（x>0）。`,
        String.raw`所以 f 在 x>0 上严格递增，\(f(x)>f(0)=0\)，即 \(\ln(1+x)<x\)。`
      ], tip: "证明曲线不等式常移项构造函数。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ma-q41", subject: "analysis", chapter: "第六章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-6-2"], title: "验证柯西中值定理",
      stem: String.raw`对 \(f(x)=x^2,\ g(x)=x^3\) 在 \([1,2]\) 上求柯西中值定理中的点 c。`,
      answerText: String.raw`\(c=\frac{14}{9}\)。`,
      solution: [
        String.raw`左端为 \(\frac{f(2)-f(1)}{g(2)-g(1)}=\frac{4-1}{8-1}=\frac37\)。`,
        String.raw`右端为 \(\frac{f'(c)}{g'(c)}=\frac{2c}{3c^2}=\frac{2}{3c}\)。`,
        String.raw`由 \(\frac{2}{3c}=\frac37\) 得 \(c=\frac{14}{9}\)，且 \(\frac{14}{9}\in(1,2)\)。`
      ], tip: "先把两边的数算清楚再解方程，最后检查 c 是否在区间内。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ma-q42", subject: "analysis", chapter: "第六章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-6-2"], title: "0·∞ 型极限",
      stem: String.raw`计算 \(\displaystyle\lim_{x\to0^+}x\ln x\)。`,
      answerText: "0。",
      solution: [
        String.raw`改写为 \(\frac{\ln x}{1/x}\)，这是 ∞/∞ 型。`,
        String.raw`由洛必达法则，\(\lim_{x\to0^+}\frac{1/x}{-1/x^2}=\lim_{x\to0^+}(-x)=0\)。`
      ], tip: "0·∞ 先化成分式，再判断 ∞/∞ 或 0/0。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ma-q43", subject: "analysis", chapter: "第六章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-6-6"], title: "水平渐近线",
      stem: String.raw`求曲线 \(f(x)=\frac{2x^2+1}{x^2+3}\) 的水平渐近线。`,
      answerText: String.raw`\(y=2\)。`,
      solution: [
        "分子分母最高次数相同，同除以 x²。",
        String.raw`\(\lim_{x\to\pm\infty}\frac{2+1/x^2}{1+3/x^2}=2\)。`,
        "所以水平渐近线为 y=2。"
      ], tip: "有理函数看最高次项系数比。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ma-q44", subject: "analysis", chapter: "第五章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-5-1"], title: "分段点的导数",
      stem: String.raw`设 \(f(x)=\begin{cases}x^2\sin\frac1x,&x\ne0\\0,&x=0\end{cases}\)。用定义求 \(f'(0)\)。`,
      answerText: "0。",
      solution: [
        String.raw`差商为 \(\frac{f(h)-f(0)}h=h\sin\frac1h\)。`,
        String.raw`因为 \(|\sin(1/h)|\le1\)，所以 \(h\sin(1/h)\to0\)。`,
        "因此 f′(0)=0。"
      ], tip: "分段点用定义，不能直接套 x≠0 的表达式再代入。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ma-q45", subject: "analysis", chapter: "第六章", sourceType: "similar", sourceLabel: similar,
      questionType: "计算", points: ["ma-6-5"], title: "判断对数曲线凹凸",
      stem: String.raw`讨论 \(f(x)=\ln x\) 的凹凸性和拐点。`,
      answerText: "在 (0,+∞) 上始终开口向下，没有拐点。",
      solution: [
        String.raw`定义域为 x>0，\(f'(x)=1/x\)。`,
        String.raw`\(f''(x)=-1/x^2<0\)，所以曲线在定义域内始终开口向下。`,
        "二阶导数不变号，因此没有拐点。"
      ], tip: "先把定义域写出来，再看二阶导数符号。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ha-t4", subject: "algebra", chapter: "第一章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "计算", points: ["ha-1-6", "ha-1-7"], title: "一次完成点积与叉积",
      stem: String.raw`设 \(a=(1,2,3),b=(2,-1,1)\)。求 \(a\cdot b\) 和 \(a\times b\)。`,
      answerText: String.raw`\(a\cdot b=3,\ a\times b=(5,5,-5)\)。`,
      solution: [
        String.raw`\(a\cdot b=1\times2+2\times(-1)+3\times1=3\)。`,
        String.raw`叉积坐标公式得 \((2\cdot1-3\cdot(-1),3\cdot2-1\cdot1,1\cdot(-1)-2\cdot2)=(5,5,-5)\)。`
      ], tip: "先写坐标公式，叉积顺序不能互换。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ha-t5", subject: "algebra", chapter: "第二章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "计算", points: ["ha-2-5"], title: "二阶行列式",
      stem: String.raw`计算 \(\begin{vmatrix}2&1\\1&3\end{vmatrix}\)。`,
      answerText: "5。",
      solution: ["二阶行列式等于主对角线乘积减副对角线乘积。", String.raw`\(2\times3-1\times1=5\)。`],
      tip: "主对减副对。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ha-t6", subject: "algebra", chapter: "第五章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "计算", points: ["ha-5-2"], title: "看行比例直接求秩",
      stem: String.raw`求矩阵 \(A=\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}\) 的秩。`,
      answerText: "2。",
      solution: [
        "第二行是第一行的 2 倍，作行变换 R₂−2R₁ 后变为零行。",
        "第一行与第三行不成比例，所以阶梯形有两个非零行，r(A)=2。"
      ], tip: "先找成比例的行，可以省掉大量计算。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ha-t7", subject: "algebra", chapter: "第三章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "计算", points: ["ha-3-4"], title: "由生成组直接读维数",
      stem: String.raw`求向量组 \(\alpha_1=(1,0,0),\alpha_2=(0,1,0)\) 生成的子空间维数。`,
      answerText: "2。",
      solution: [
        "两个向量不成比例，因此线性无关。",
        "它们生成标准平面 z=0，极大线性无关组含 2 个向量，所以维数为 2。"
      ], tip: "维数等于极大线性无关组中向量的个数。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ha-t8", subject: "algebra", chapter: "第三章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "计算", points: ["ha-3-6"], title: "齐次方程组基础解系",
      stem: String.raw`求方程组 \(\begin{cases}x+y-z=0\\2x-y+z=0\end{cases}\) 的一个基础解系。`,
      answerText: String.raw`\(\{(0,1,1)\}\)。`,
      solution: [
        String.raw`由第一式 z=x+y，代入第二式得 3x=0。`,
        "所以 x=0，z=y，y 为自由变量。",
        "令 y=1，得到一个基础解系向量 (0,1,1)。"
      ], tip: "自由变量个数等于未知数个数减矩阵秩。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ha-t9", subject: "algebra", chapter: "第三章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "计算", points: ["ha-3-1", "ha-3-6"], title: "唯一解与齐次解空间",
      stem: String.raw`解方程组 \(\begin{cases}x+y=3\\x-y=1\end{cases}\)，并判断对应齐次方程是否有非零解。`,
      answerText: "x=2，y=1；齐次方程只有零解。",
      solution: [
        "两式相加得 2x=4，x=2；代回得 y=1。",
        "系数矩阵行列式为 −2，不为 0，因此秩为 2，对应齐次方程只有零解。"
      ], tip: "非齐次有唯一解时，系数矩阵可逆，齐次方程只有零解。", options: null, score: "", difficulty: "基础"
    },
    {
      id: "ha-t10", subject: "algebra", chapter: "第一章", sourceType: "transfer", sourceLabel: "A 卷配套迁移题",
      questionType: "证明", points: ["ha-1-6"], title: "数量积的夹角范围",
      stem: String.raw`证明：对任意非零向量 a、b，都有 \(|a\cdot b|\le|a||b|\)。`,
      answerText: "由 a·b=|a||b|cosθ 且 |cosθ|≤1 得证。",
      solution: [
        String.raw`设 a、b 夹角为 θ，则 a·b=|a||b|cosθ。`,
        String.raw`取绝对值：|a·b|=|a||b||cosθ|。`,
        "因为 |cosθ|≤1，所以原不等式成立。"
      ], tip: "数量积与夹角公式是这类证明的直接入口。", options: null, score: "", difficulty: "基础"
    }
  ];

  const extraFormulas = [
    {
      id: "f-ma-29", subject: "analysis", chapter: "第五章", priority: "P1", title: "反函数求导",
      latex: String.raw`\((f^{-1})'(y)=\frac1{f'(x)},\quad y=f(x)\)`,
      conditions: "f 在该点可导且 f′(x)≠0。", cue: "已知原函数值，求反函数在对应点的导数。",
      pitfall: "分母是原函数在对应 x 处的导数，不是原函数在 y 处的导数。"
    },
    {
      id: "f-ma-30", subject: "analysis", chapter: "第六章", priority: "P0", title: "常用泰勒：cos x",
      latex: String.raw`\(\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}+o(x^4)\)`,
      conditions: "x→0。", cue: "出现 cos x 与 1 的差，尤其是偶次幂。", pitfall: "下一项是正的 x⁴/24。"
    },
    {
      id: "f-ma-31", subject: "analysis", chapter: "第六章", priority: "P0", title: "常用泰勒：ln(1+x)",
      latex: String.raw`\(\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}+o(x^3)\)`,
      conditions: "x→0。", cue: "ln(1+x) 与 x 同时出现并发生抵消。", pitfall: "符号交替，第二项为负。"
    },
    {
      id: "f-ma-32", subject: "analysis", chapter: "第三章", priority: "P0", title: "指数函数等价无穷小",
      latex: String.raw`\(e^x-1\sim x\quad(x\to0)\)`,
      conditions: "乘除结构中的 x→0。", cue: "(e^u−1)/u 的极限。", pitfall: "与 e^x−1−x 不能直接替换，后者的主项是 x²/2。"
    },
    {
      id: "f-ma-33", subject: "analysis", chapter: "第六章", priority: "P1", title: "0·∞ 转分式",
      latex: String.raw`\(0\cdot\infty\Rightarrow\frac0{1/\infty}\ \text{或}\ \frac\infty{1/0}\)`,
      conditions: "先判断原式确为 0·∞ 型。", cue: "x ln x、x tan(1/x) 等。", pitfall: "选错分母会让导数越来越复杂。"
    },
    {
      id: "f-ha-20", subject: "algebra", chapter: "第一章", priority: "P1", title: "数量积的柯西形式",
      latex: String.raw`\(|a\cdot b|\le|a||b|\)`,
      conditions: "任意向量 a、b。", cue: "夹角范围、长度不等式。", pitfall: "等号在向量共线时成立。"
    },
    {
      id: "f-ha-21", subject: "algebra", chapter: "第五章", priority: "P0", title: "并组秩不等式",
      latex: String.raw`\(\max(r_1,r_2)\le r(\alpha_1,\ldots,\beta_1,\ldots)\le r_1+r_2\)`,
      conditions: "r₁、r₂ 分别为两组向量的秩。", cue: "两组向量合并后的秩。", pitfall: "下界用生成空间包含，上界用各自极大无关组拼接。"
    },
    {
      id: "f-ha-22", subject: "algebra", chapter: "第三章", priority: "P0", title: "齐次基础解系个数",
      latex: String.raw`\(\text{基础解系向量数}=n-r(A)\)`,
      conditions: "A 为 m×n 矩阵，讨论 Ax=0。", cue: "求出通解后确定自由变量个数。", pitfall: "n 是未知数个数，不是方程个数。"
    }
  ];

  const existingQuestions = new Set(DATA.questions.map((item) => item.id));
  const existingFormulas = new Set(DATA.formulas.map((item) => item.id));
  DATA.questions.push(...extraQuestions.filter((item) => !existingQuestions.has(item.id)));
  DATA.formulas.push(...extraFormulas.filter((item) => !existingFormulas.has(item.id)));
})();

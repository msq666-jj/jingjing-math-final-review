(() => {
  const DATA = window.REVIEW_DATA;
  DATA.meta.sourceNote = "本站已收录并逐题归类广西师范大学多届高代/数分期中、2018—2021 数分期末、2024—2025 高代期中及 2025—2026 高代/数分期中材料；2025—2026 数分期末原卷尚未获得，少量补充题继续明确标注为同类院校同型题或配套迁移题。";
  DATA.formulas.push(
    {
      id: "f-ha-23", subject: "algebra", chapter: "第一章", priority: "P0", title: "方向余弦",
      latex: String.raw`\(\cos\alpha=\frac{x}{|a|},\ \cos\beta=\frac{y}{|a|},\ \cos\gamma=\frac{z}{|a|}\)`,
      conditions: "a=(x,y,z) 为非零向量。", cue: "求方向角、单位向量或检查方向数据。",
      pitfall: "方向余弦平方和应为 1；零向量没有方向。"
    },
    {
      id: "f-ha-24", subject: "algebra", chapter: "第一章", priority: "P0", title: "垂直两向量的方向",
      latex: String.raw`\(c\perp a,\ c\perp b,\ a\nparallel b\Rightarrow c=k(a\times b)\)`,
      conditions: "a、b 为三维不共线向量。", cue: "同时垂直两个向量或求平面法向量。",
      pitfall: "不要漏任意常数 k；a、b 共线时不能得到唯一法向。"
    },
    {
      id: "f-ha-25", subject: "algebra", chapter: "第一章", priority: "P1", title: "仿射坐标中的重心",
      latex: String.raw`\(G=\frac{A+B+C}{3}\)`,
      conditions: "三条中线交点，坐标相对于同一仿射标架。", cue: "仿射标架下三角形重心。",
      pitfall: "点坐标与向量坐标要统一原点。"
    },
    {
      id: "f-ma-34", subject: "analysis", chapter: "第二章", priority: "P0", title: "数列柯西收敛准则",
      latex: String.raw`\(\forall\varepsilon>0,\exists N,\ m,n>N\Rightarrow|a_m-a_n|<\varepsilon\)`,
      conditions: "实数列，不需要预先知道极限值。", cue: "证明数值型部分和或递推数列收敛。",
      pitfall: "只看相邻两项差趋 0 不足以证明收敛。"
    },
    {
      id: "f-ma-35", subject: "analysis", chapter: "第四章", priority: "P0", title: "不动点零点函数",
      latex: String.raw`\(F(x)=f(x)-x,\quad F(\xi)=0\Rightarrow f(\xi)=\xi\)`,
      conditions: "f 在闭区间连续，且端点处 F 异号。", cue: "证明存在 ξ 使 f(ξ)=ξ。",
      pitfall: "必须回到原定义域内确认 ξ 所在区间。"
    },
    {
      id: "f-ma-36", subject: "analysis", chapter: "第六章", priority: "P1", title: "均值迭代极限",
      latex: String.raw`\(a_{n+1}=\frac12\left(a_n+\frac c{a_n}\right)\Rightarrow L=\sqrt c\)`,
      conditions: "正项数列；先证单调有界后代入极限。", cue: "牛顿迭代/算术-几何平均型递推。",
      pitfall: "不能先假设极限存在；需先完成存在性证明。"
    }
  );

  const newPoints = [
    {
      id: "ha-1-4", subject: "algebra", chapter: "第一章", section: "§2-§3", priority: "P0",
      title: "仿射标架与仿射坐标",
      summary: "空间中先固定原点和一组基，点或向量才有坐标；换标架、重心、平行四边形问题都要先统一起点。",
      conditions: "仿射标架 [O; e₁,e₂,e₃] 中，点 P=O+x₁e₁+x₂e₂+x₃e₃；向量坐标只用平移差。",
      cues: ["先把题目给的基向量、原点写清楚", "点的坐标包含相对原点的平移", "重心向量等于各顶点向量的平均"],
      pitfalls: "把点的坐标与向量的坐标混用；换标架后没有重新表示原点。",
      questionIds: []
    },
    {
      id: "ha-1-5", subject: "algebra", chapter: "第一章", section: "§6", priority: "P0",
      title: "方向数、方向余弦与单位向量",
      summary: "向量的方向由与其同向的单位向量决定；方向余弦就是单位向量在原坐标轴上的分量。",
      conditions: "非零向量 a=(x,y,z)，方向余弦为 a/|a|；它们满足平方和为 1。",
      cues: ["先算模长", "各坐标除以模长", "方向余弦的平方和用于自检"],
      pitfalls: "忘记向量必须非零；把方向余弦写成坐标本身。",
      questionIds: []
    },
    {
      id: "ha-1-9", subject: "algebra", chapter: "第一章", section: "§2-§4", priority: "P0",
      title: "用线性组合证明共线与共面",
      summary: "共线看一个向量能否写成另一个的非零数倍；共面看一个向量能否由两个不共线向量线性表示。",
      conditions: "三点 A、B、C 共线 ⇔ AB 与 AC 线性相关；四向量共面 ⇔ 存在不全为零系数的线性关系。",
      cues: ["全部化为同起点向量", "把要证的向量用已知基表示", "若系数行列式非零，则线性无关"],
      pitfalls: "只验证两两不成比例就断言三个向量线性无关。",
      questionIds: []
    },
    {
      id: "ha-1-10", subject: "algebra", chapter: "第一章", section: "§6-§8", priority: "P0",
      title: "同时垂直两向量的向量方程",
      summary: "在三维空间中，同时垂直于两个不共线向量的向量，都平行于它们的向量积。",
      conditions: "a、b 不共线时，c⊥a 且 c⊥b ⇔ c=k(a×b)。",
      cues: ["先检查 a、b 不共线", "用点积列方程或直接用叉积求方向", "答案不能只写一个向量，应写全体或题目要求的例子"],
      pitfalls: "漏写任意常数 k；当 a、b 共线时还继续套唯一方向结论。",
      questionIds: []
    },
    {
      id: "ha-1-11", subject: "algebra", chapter: "第一章", section: "§7-§8", priority: "P0",
      title: "面积、距离、体积与直角判定",
      summary: "三角形面积用叉积模的一半；点到直线用面积法；四面体体积用混合积绝对值除以 6，点到平面用混合积除以叉积模。",
      conditions: "统一起点后计算；距离都是绝对值，体积不要漏除以 6。",
      cues: ["三角形面积 = |AB×AC|/2", "点到直线距离 = 2×面积/底边长", "四面体体积 = |(AB,AC,AD)|/6"],
      pitfalls: "面积漏除以 2；四面体体积漏除以 6；距离写成负数。",
      questionIds: []
    },
    {
      id: "ha-1-12", subject: "algebra", chapter: "第一章", section: "§1", priority: "P1",
      title: "数域与抽象向量空间",
      summary: "数域是对加减乘除封闭且含 0、1 的数集；Q(√2)={a+b√2:a,b∈Q} 是数域。",
      conditions: "验证数域要检查 0、1、加减、乘法及非零元素除法封闭；验证向量空间要检查封闭性与八条公理中题目要求的部分。",
      cues: ["先证 0、1 属于集合", "用 a+b√2 与 c+d√2 相乘", "除法需把分母有理化并说明分母不为 0"],
      pitfalls: "只说“显然封闭”而没有写出运算后仍在集合中的形式。",
      questionIds: []
    },
    {
      id: "ha-2-2", subject: "algebra", chapter: "第二章", section: "§1", priority: "P1",
      title: "映射的单射、满射与双射",
      summary: "单射看不同输入是否必有不同输出；满射看陪域中每个元素是否至少有一个原像。",
      conditions: "f:X→Y 满射：任取 y∈Y 都存在 x∈X 使 f(x)=y；单射：f(x₁)=f(x₂) ⇒ x₁=x₂。",
      cues: ["先明确定义域和陪域", "判断满射直接找 y 的解或不存在的反例", "判断单射解方程"],
      pitfalls: "把值域与陪域混淆；只在定义域内部判断满射。",
      questionIds: []
    },
    {
      id: "ha-2-3", subject: "algebra", chapter: "第二章", section: "§2", priority: "P1",
      title: "置换的乘积、逆置换与奇偶性",
      summary: "置换乘法按函数复合理解；奇偶性等于逆序数奇偶，也等于分解为对换次数的奇偶。",
      conditions: "奇排列与偶排列的乘积规则：奇×奇、偶×偶为偶；奇×偶为奇。",
      cues: ["先按从右到左或教材约定做复合", "把结果写成两行表示", "统计逆序数检查奇偶"],
      pitfalls: "复合顺序颠倒；对换次数不唯一，但奇偶性唯一。",
      questionIds: []
    },
    {
      id: "ha-2-4", subject: "algebra", chapter: "第二章", section: "§3-§4", priority: "P1",
      title: "行列式的排列定义与项符号",
      summary: "n 阶行列式是所有不同行不同列元素的乘积，符号由列排列的奇偶性决定。",
      conditions: "一项 a₁j₁a₂j₂…aₙjₙ 的符号为 (-1)^{逆序数(j₁…jₙ)}。",
      cues: ["确认每行每列各取一个元素", "写出列标排列", "数逆序确定正负号"],
      pitfalls: "重复选同一行或同一列；漏掉(-1)的指数。",
      questionIds: []
    },
    {
      id: "ha-2-6", subject: "algebra", chapter: "第二章", section: "§5-§6", priority: "P1",
      title: "代数余子式与余子式的线性组合",
      summary: "某行元素与另一行代数余子式相乘之和为 0；把展开系数换掉，可以构造新行列式。",
      conditions: "Aᵢⱼ=(-1)^{i+j}Mᵢⱼ；∑ bⱼAᵢⱼ 等于把第 i 行换成 bⱼ 后的行列式。",
      cues: ["不要把 Aᵢⱼ 与 Mᵢⱼ 符号混掉", "观察系数是否就是另一行", "求和常可通过替换某行构造行列式"],
      pitfalls: "余子式前漏(-1)^{i+j}；把代数余子式跟着原元素一起替换。",
      questionIds: []
    },
    {
      id: "ha-2-8", subject: "algebra", chapter: "第二章", section: "§5-§6", priority: "P1",
      title: "三对角、循环与递推型行列式",
      summary: "特殊结构行列式通常用行差、列差或按第一行/列展开，得到递推关系后再归纳。",
      conditions: "Dₙ 递推题至少算 D₁、D₂ 验证初值；循环矩阵可观察各行是上一行的循环移位。",
      cues: ["先做保持结构的行差或列差", "找 Dₙ 与 Dₙ₋₁、Dₙ₋₂ 的关系", "用等比数列或归纳解递推"],
      pitfalls: "只写递推不算初值；行列符号由行展开位置决定。",
      questionIds: []
    },
    {
      id: "ma-1-4", subject: "analysis", chapter: "第一章", section: "§3-§4", priority: "P0",
      title: "反函数、周期函数与函数迭代",
      summary: "反函数交换输入输出；判断周期函数要找非零 T 使定义域内恒有 f(x+T)=f(x)。",
      conditions: "反函数 y=x 对称；求 f(f(x)) 要代数化简并注明定义域限制 x≠1。",
      cues: ["求反函数先从 y=f(x) 解 x", "复合迭代直接代入化简", "周期函数需写清周期和定义域"],
      pitfalls: "忽略定义域；把“某个函数值重复”误当成周期。",
      questionIds: []
    },
    {
      id: "ma-2-4", subject: "analysis", chapter: "第二章", section: "§3", priority: "P0",
      title: "柯西收敛准则、部分和与和式放缩",
      summary: "不直接知道极限值时，可用柯西准则证明收敛；含 n 项和时常用首尾统一上下界或裂项放缩。",
      conditions: "Cauchy：∀ε>0，∃N，m,n>N ⇒ |aₘ-aₙ|<ε。",
      cues: ["先写 |aₙ-aₘ| 的和式差", "用首尾界或放大为可求极限的项", "证明发散可找特殊 m,n 使差不趋零"],
      pitfalls: "放缩后上界不趋零却直接得结论；只对相邻两项作差。",
      questionIds: []
    },
    {
      id: "ma-3-6", subject: "analysis", chapter: "第三章", section: "§4-§5", priority: "P0",
      title: "无穷小的阶与待定参数",
      summary: "两个无穷小同阶指比值趋于非零有限数；待定 α 题先算主项阶数，再令题设比例有限非零。",
      conditions: "x→0 时常用 1/(1+x)=1−x+x²+…、1−cos x~x²/2。",
      cues: ["先写代换或展开", "找出最低阶主项", "令比值极限为非零常数求 α"],
      pitfalls: "加减结构中直接替换等价无穷小，导致主项相消后阶数判断错误。",
      questionIds: []
    },
    {
      id: "ma-4-4", subject: "analysis", chapter: "第四章", section: "§2", priority: "P0",
      title: "不动点与闭区间连续性证明",
      summary: "f:[a,b]→[a,b] 连续时至少有一个不动点；常构造 F(x)=f(x)−x，再用零点定理。",
      conditions: "题给 f(a)<a、f(b)>b 或类似端点符号，直接对 F 使用零点定理。",
      cues: ["构造 F=f−x", "计算 F(a)、F(b)", "说明连续并得到 ξ"],
      pitfalls: "忘记说明 F 在闭区间连续；把介值定理写成最大最小值定理。",
      questionIds: []
    },
    {
      id: "ma-5-6", subject: "analysis", chapter: "第五章", section: "§1-§2", priority: "P0",
      title: "分段函数求导与导函数连续性",
      summary: "分段点必须用左右差商判断可导；得到导函数后还要单独检查 x₀ 处导函数极限是否等于定义值。",
      conditions: "f′(x₀) 存在要求左右差商极限相等；导函数在 x₀ 连续要求 lim f′(x)=f′(x₀)。",
      cues: ["非分段点用公式求导", "分段点用定义求导", "再单独考察 f′ 的极限"],
      pitfalls: "用导函数的极限代替导数定义，或求出 f′ 后忘记分段点。",
      questionIds: []
    },
    {
      id: "ma-6-8", subject: "analysis", chapter: "第六章", section: "§1-§4", priority: "P1",
      title: "递推、均值迭代与不动点极限",
      summary: "aₙ₊₁=(aₙ+c/aₙ)/2 这类均值迭代通常先证下界和单调，再代入 L=(L+c/L)/2 求极限。",
      conditions: "若要得到正极限 L=√c：先证 aₙ>0，再证 aₙ₊₁≤aₙ需 aₙ²≥c（可从第2项起）。",
      cues: ["先判断单调方向与下界", "用均值不等式或平方比较", "由单调有界定理得极限存在", "代入递推解 L"],
      pitfalls: "一开始就令极限为 L，忽略存在性证明。",
      questionIds: []
    }
  ];

  const mid2025HA = "广西师范大学 2025—2026 学年第一学期 高等代数与解析几何 1 段考 A 卷";
  const mid2024HA = "广西师范大学 2024—2025 学年第一学期 高等代数与解析几何 1 期中 A 卷";
  const mid2023HA = "广西师范大学 2023—2024 学年第一学期 高等代数与解析几何 1 段考 A 卷";
  const mid2025MA = "广西师范大学 2025—2026 学年第一学期 数学分析 1 段考 A 卷";
  const mid2024MA = "广西师范大学 2024—2025 学年第一学期 数学分析 1 期中 A 卷";
  const mid2023MA = "广西师范大学 2023—2024 学年第一学期 数学分析 1 考核 A 卷";
  const final2019MA = "广西师范大学 2018—2019 学年第一学期 数学分析 1 期末 A 卷";
  const final2020MA = "广西师范大学 2019—2020 学年第一学期 数学分析 1 期末 A 卷";
  const final2021MA = "广西师范大学 2020—2021 学年第一学期 数学分析 1 期末 A 卷";

  const examQuestions = [
    {
      id: "ha-m23-01", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2023HA,
      questionType: "解答题", points: ["ha-1-10"], title: "同时垂直于两个向量的向量",
      stem: String.raw`设 \(a=-i+2j+k,\ b=2i-2j\)。求一个非零向量 c，使 \(c\perp a\) 且 \(c\perp b\)。`,
      answerText: String.raw`\(c=t(1,1,-1)\)，如 \((1,1,-1)\)。`,
      solution: [
        "设 c=(x,y,z)，由 c·a=0、c·b=0 得两式。",
        "-x+2y+z=0，2x-2y=0，所以 x=y，z=-x。",
        "因此 c=x(1,1,-1)，取 x=1 可得 (1,1,-1)。也可直接求 a×b 作为垂直两向量的方向。"
      ], tip: "若已知两向量不共线，垂直于两者的一切向量都平行于叉积。", options: null, score: "", difficulty: "中等"
    },
    {
      id: "ha-m24-02", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "填空题", points: ["ha-1-5"], title: "方向余弦",
      stem: String.raw`求向量 \(a=(2,3,-6)\) 的方向余弦。`,
      answerText: String.raw`\(\left(\frac27,\frac37,-\frac67\right)\)。`,
      solution: [
        String.raw`\(|a|=\sqrt{2^2+3^2+(-6)^2}=7\)。`,
        "方向余弦是各分量除以模长。"
      ], tip: "算完检查三个方向余弦平方和是否为 1。", options: null, score: "3 分", difficulty: "基础"
    },
    {
      id: "ha-m24-03", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "填空题", points: ["ha-1-6"], title: "向量数量积的线性组合",
      stem: String.raw`已知 \(|a|=3,\ |b|=2,\ \langle a,b\rangle=\frac{\pi}{3}\)，求 \((3a+2b)\cdot(2a-5b)\)。`,
      answerText: "−19。",
      solution: [
        String.raw`展开：\(6|a|^2-11a\cdot b-10|b|^2\)。`,
        String.raw`\(a\cdot b=3\times2\times\frac12=3\)。`,
        String.raw`代入得 \(6\times9-11\times3-10\times4=54-33-40=-19\)。`
      ], tip: "先把数量积展开成 |a|²、a·b、|b|²。", options: null, score: "3 分", difficulty: "基础"
    },
    {
      id: "ha-m25-04", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2025HA,
      questionType: "解答题", points: ["ha-1-4", "ha-1-9"], title: "仿射标架下三角形的重心",
      stem: String.raw`在仿射标架 \([A;\overrightarrow{AB},\overrightarrow{AC}]\) 中，求三角形 ABC 的重心 D 的坐标。`,
      answerText: String.raw`\(D=(\frac13,\frac13)\)。`,
      solution: [
        String.raw`在该标架中 \(A=(0,0),B=(1,0),C=(0,1)\)。`,
        String.raw`重心向量 \(AD=(AB+AC)/3\)，所以坐标为 \((1/3,1/3)\)。`,
        "这是仿射坐标，不依赖三角形是否直角，也不等于边长比例公式的误用。"
      ], tip: "重心是三个顶点向量坐标的平均。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ha-m25-03", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2025HA,
      questionType: "计算题", points: ["ha-1-11", "ha-1-7"], title: "三角形面积与底边上的高",
      stem: String.raw`已知 \(A(3,2,-5),B(1,2,3),C(2,-1,5)\)。求三角形 ABC 的面积和 BC 边上的高。`,
      answerText: String.raw`面积 \(3\sqrt{21}\)，高 \(3\sqrt6\)。`,
      solution: [
        String.raw`\(\overrightarrow{AB}=(-2,0,8)\)，\(\overrightarrow{AC}=(-1,-3,10)\)。`,
        String.raw`叉积为 \((24,12,6)\)，模长 \(6\sqrt{21}\)，面积 \(S=3\sqrt{21}\)。`,
        String.raw`BC 边长 \(\sqrt{14}\)，高 \(h=2S/BC=6\sqrt{21}/\sqrt{14}=3\sqrt6\)。`
      ], tip: "面积后再用“面积=底×高/2”求高。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ha-m24-06", subject: "algebra", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "计算题", points: ["ha-2-6"], title: "代数余子式的线性组合",
      stem: String.raw`已知四阶行列式 \(D=\begin{vmatrix}3&-5&2&1\\1&1&0&-5\\-1&3&1&3\\2&-4&-1&-3\end{vmatrix}\)。求：(1) \(3A_{31}-5A_{32}+2A_{33}+A_{34}\)；(2) \(A_{11}+A_{12}+A_{13}+A_{14}\)。`,
      answerText: "(1) 0；(2) 4。",
      solution: [
        "第一式中系数 3、−5、2、1 正好是第一行元素，因此等于把第三行换成第一行后的行列式，两行相同，结果为 0。",
        "第二式等于把第一行换成 (1,1,1,1) 后的行列式，再做行变换可化为上三角，结果为 4。"
      ], tip: "先看系数能否解释为另一行，避免逐个计算代数余子式。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ha-m25-05", subject: "algebra", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2025HA,
      questionType: "证明题", points: ["ha-2-8"], title: "三对角行列式递推",
      stem: String.raw`设 \(D_n=\begin{vmatrix}5&6&0&\cdots&0\\1&5&6&\cdots&0\\0&1&5&\ddots&\vdots\\\vdots&&\ddots&\ddots&6\\0&\cdots&0&1&5\end{vmatrix}\)。证明 \(D_n=5D_{n-1}-6D_{n-2}\)，并求 \(D_n\)。`,
      answerText: String.raw`\(D_n=3^{n+1}-2^{n+1}\)。`,
      solution: [
        "按第一行展开：Dₙ=5Dₙ₋₁−6Dₙ₋₂。",
        "初值为 D₁=5，D₂=19。",
        "特征方程 r²−5r+6=0 的根为 3、2，由初值解得 Dₙ=3^{n+1}−2^{n+1}。"
      ], tip: "展开得到的二阶递推先算 D₁、D₂，再求通项。", options: null, score: "10 分", difficulty: "较难"
    },
    {
      id: "ha-m24-07", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "证明题", points: ["ha-1-9"], title: "向量组合证明三点共线",
      stem: String.raw`设 a、b 不共线，\(\overrightarrow{AB}=a+b,\ \overrightarrow{BC}=2a+8b,\ \overrightarrow{CD}=3(a-b)\)。证明 A、B、D 三点共线。`,
      answerText: String.raw`\(\overrightarrow{BD}=5\overrightarrow{AB}\)。`,
      solution: [
        String.raw`\(\overrightarrow{BD}=\overrightarrow{BC}+\overrightarrow{CD}\)。`,
        String.raw`\(=2a+8b+3a-3b=5a+5b=5(a+b)=5\overrightarrow{AB}\)。`,
        "因此 AB 与 BD 共线且有公共点 B，故 A、B、D 三点共线。"
      ], tip: "证明三点共线，把两条同起点路径化成数倍。", options: null, score: "10 分", difficulty: "基础"
    },
    {
      id: "ha-m24-08", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "证明题", points: ["ha-1-9", "ha-3-3"], title: "由基向量证明新向量组线性无关",
      stem: String.raw`已知 \(e_1,e_2,e_3\) 不共面，向量 \(a=e_1+e_2+e_3,\ b=e_1+2e_2,\ c=e_1+2e_3\)。证明 a、b、c 不共面。`,
      answerText: "系数行列式不为 0，所以只能有零线性组合。",
      solution: [
        String.raw`设 xa+yb+zc=0，按 e₁、e₂、e₃ 合并。`,
        String.raw`得到方程组 \(x+y+z=0,\ x+2y=0,\ x+2z=0\)。`,
        "系数行列式为 4，不为 0，所以 x=y=z=0；故 a、b、c 线性无关，即不共面。"
      ], tip: "基向量不共面时，“系数全为零”是关键。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ha-m24-09", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "证明题", points: ["ha-1-4", "ha-2-5"], title: "仿射坐标中的三点共线判据",
      stem: String.raw`在平面仿射坐标系中，三点 \(A(a_1,a_2),B(b_1,b_2),C(c_1,c_2)\) 共线的充要条件是 \(\begin{vmatrix}a_1&a_2&1\\b_1&b_2&1\\c_1&c_2&1\end{vmatrix}=0\)。证明该判据。`,
      answerText: "由 AB 与 AC 线性相关推出二阶行列式为 0，再补上重合情形。",
      solution: [
        "若三点不重合，AB 与 AC 共线等价于坐标成比例：(b₁−a₁)(c₂−a₂)−(b₂−a₂)(c₁−a₁)=0。",
        "对三阶行列式做行变换 r₂−r₁、r₃−r₁，展开后正好得到上述二阶行列式。",
        "点重合时三阶行列式也为 0，结论仍成立。"
      ], tip: "三阶行列式最后一行/列全为 1，常用于齐次仿射坐标。", options: null, score: "10 分", difficulty: "较难"
    },
    {
      id: "ha-m24-10", subject: "algebra", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "证明题", points: ["ha-1-12"], title: "证明 Q(√2) 是数域",
      stem: String.raw`证明 \(K=\{a+b\sqrt2:a,b\in\mathbb Q\}\) 是数域。`,
      answerText: "对加减乘和除数非零时除法封闭，且含 0、1。",
      solution: [
        "0、1 都属于 K。",
        String.raw`\((a+b\sqrt2)\pm(c+d\sqrt2)=(a\pm c)+(b\pm d)\sqrt2\in K\)。`,
        String.raw`乘法：\((a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2\in K\)。`,
        String.raw`若 c+d√2≠0，除法有理化后分母 \(c^2-2d^2\neq0\)，结果仍为 \(A+B\sqrt2\) 形式。`
      ], tip: "除法必须特别说明有理化后分母不为 0。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ha-m24-11", subject: "algebra", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2024HA,
      questionType: "判断题", points: ["ha-2-2"], title: "判断映射是否满射",
      stem: String.raw`判断：映射 \(f:\mathbb N\to\mathbb N,\ f(n)=2n+1\) 是满射。`,
      answerText: "错误。",
      solution: [
        "取陪域中的 1，若 2n+1=1，则 n=0；依题目自然数约定若从 1 开始，则无原像。",
        "即使自然数含 0，偶数也不在像集，因此不是满射。"
      ], tip: "满射要在陪域里找任意元素，而不是只看像中元素。", options: null, score: "2 分", difficulty: "基础"
    },
    {
      id: "ma-m25-01", subject: "analysis", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2023MA,
      questionType: "填空题", points: ["ma-1-4"], title: "反函数与函数迭代",
      stem: String.raw`设 \(f(x)=\frac{1+x}{1-x}\)。求 \(f^{-1}(x)\)，并化简 \(f(f(x))\)。`,
      answerText: String.raw`\(f^{-1}(x)=\frac{x-1}{x+1}\)，\(f(f(x))=-\frac1x\)（\(x\ne0,1\)）。`,
      solution: [
        String.raw`由 \(y=\frac{1+x}{1-x}\) 解出 \(x=\frac{y-1}{y+1}\)。`,
        String.raw`直接代入得 \(f(f(x))=\frac{1+(1+x)/(1-x)}{1-(1+x)/(1-x)}=-1/x\)。`
      ], tip: "复合后注明分母不能为 0；反函数公式中变量名可互换。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ma-m24-02", subject: "analysis", chapter: "第一章", sourceType: "midterm", sourceLabel: mid2024MA,
      questionType: "填空题", points: ["ma-1-2"], title: "集合的下确界",
      stem: String.raw`设 \(S=\{x:x=n^{(-1)^n},n\in\mathbb N_+\}\)。求 \(\inf S\)。`,
      answerText: "0。",
      solution: [
        "n 为偶数时 x=n；n 为奇数时 x=1/n。",
        "所有元素都大于 0，而 1/n 可任意接近 0，因此下确界为 0；集合无上界。"
      ], tip: "先按奇偶拆开集合，再看每部分的界。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ma-m24-03", subject: "analysis", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2024MA,
      questionType: "填空题", points: ["ma-2-1", "ma-2-2"], title: "对数型数列极限",
      stem: String.raw`已知 \(a_n=\frac{\ln(1+3^n)}{\ln(1+2^n)}\)，求 \(\lim_{n\to\infty}a_n\)。`,
      answerText: String.raw`\(\log_2 3\)。`,
      solution: [
        "提取最高指数：ln(1+3ⁿ)=n ln3+ln(1+3⁻ⁿ)。",
        "同理分母=n ln2+ln(1+2⁻ⁿ)，忽略趋于 0 的余项。",
        "所以极限为 ln3/ln2=log₂3。"
      ], tip: "指数型对数先提出最高次指数。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ma-m24-04", subject: "analysis", chapter: "第三章", sourceType: "midterm", sourceLabel: mid2024MA,
      questionType: "填空题", points: ["ma-3-4", "ma-3-2"], title: "幂指型极限",
      stem: String.raw`求 \(\displaystyle\lim_{x\to(\pi/2)^-}(\sin x)^{\tan x}\)。`,
      answerText: "1。",
      solution: [
        "写成 exp(tan x·ln sin x)。",
        "令 t=π/2−x→0，tan x~1/t，ln sin x=ln cos t~−t²/2。",
        "指数部分趋于 0，所以原极限为 e⁰=1。"
      ], tip: "幂指型先取对数，再处理 0·∞。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ma-m24-05", subject: "analysis", chapter: "第三章", sourceType: "midterm", sourceLabel: mid2024MA,
      questionType: "填空题", points: ["ma-3-6"], title: "同阶无穷小待定阶数",
      stem: String.raw`若 \(f(x)=\frac1{1+x}-(1-x)\) 与 \(x^\alpha\) 当 x→0 时为同阶无穷小，求 α。`,
      answerText: "2。",
      solution: [
        String.raw`\(\frac1{1+x}=1-x+x^2+o(x^2)\)。`,
        "与 1−x 相减后主项为 x²，因此 α=2。"
      ], tip: "同阶意味着比值趋于非零有限数。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ma-m24-06", subject: "analysis", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2024MA,
      questionType: "证明题", points: ["ma-2-4"], title: "用柯西准则证明部分和收敛",
      stem: String.raw`证明 \(a_n=1+\frac1{2^2}+\frac1{3^2}+\cdots+\frac1{n^2}\) 收敛。`,
      answerText: "对 m>n，用 1/k²<1/[k(k−1)]=1/(k−1)−1/k 放缩。",
      solution: [
        String.raw`\(|a_m-a_n|\le\sum_{k=n+1}^{m}\frac1{k^2}<\sum_{k=n+1}^{m}\frac1{k(k-1)}\)。`,
        String.raw`右边 \(=\frac1n-\frac1m<\frac1n\)。`,
        "任给 ε>0，取 N>1/ε，则 m,n>N 时差值小于 ε，由柯西收敛准则得证。"
      ], tip: "1/k² 是柯西准则最经典的可放缩项。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ma-m24-07", subject: "analysis", chapter: "第四章", sourceType: "midterm", sourceLabel: mid2024MA,
      questionType: "计算题", points: ["ma-4-1"], title: "取整函数的间断点",
      stem: String.raw`指出 \(f(x)=\lfloor\cos x\rfloor\) 的所有间断点并说明类型。`,
      answerText: String.raw`\(x=\frac\pi2+k\pi\) 为跳跃间断点。`,
      solution: [
        "cos x 在 0 与负数之间穿过 0 时，向下取整函数值从 0 跳到 −1。",
        String.raw`因此在 \(\cos x=0\)，即 \(x=\pi/2+k\pi\) 处左右极限不同。`,
        "左右极限都存在但不相等，属于第一类跳跃间断点。"
      ], tip: "取整函数先找内部值跨过整数的点。", options: null, score: "6 分", difficulty: "中等"
    },
    {
      id: "ma-m25-08", subject: "analysis", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2025MA,
      questionType: "证明题", points: ["ma-2-1"], title: "根式差的 ε-N 证明",
      stem: String.raw`用“ε-N”定义证明 \(\displaystyle\lim_{n\to\infty}(\sqrt{n+3}-\sqrt n)=0\)。`,
      answerText: String.raw`\(|\sqrt{n+3}-\sqrt n|=\frac3{\sqrt{n+3}+\sqrt n}<\frac3{2\sqrt n}\)。`,
      solution: [
        "有理化得到根式差等于 3/(√(n+3)+√n)。",
        "放大为 3/(2√n)，任给 ε>0，取 n>(3/(2ε))² 即可。",
        "因此按 ε-N 定义极限为 0。"
      ], tip: "根式差先有理化，再分母缩小进行放大。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ma-m25-09", subject: "analysis", chapter: "第三章", sourceType: "midterm", sourceLabel: mid2025MA,
      questionType: "计算题", points: ["ma-3-4", "ma-3-5"], title: "根式分母与第一个重要极限",
      stem: String.raw`求 \(\displaystyle\lim_{x\to0}\frac{\sin4x}{\sqrt{x+1}-1}\)。`,
      answerText: "8。",
      solution: [
        String.raw`分母有理化：\(\sqrt{x+1}-1=x/(\sqrt{x+1}+1)\)。`,
        String.raw`原式 \(=(\sin4x/x)(\sqrt{x+1}+1)\to4\times2=8\)。`
      ], tip: "sin4x/x→4，不是 1。", options: null, score: "6 分", difficulty: "基础"
    },
    {
      id: "ma-final18-10", subject: "analysis", chapter: "第三章", sourceType: "past_final", sourceLabel: final2019MA,
      questionType: "计算题", points: ["ma-3-4", "ma-3-2"], title: "x^x 的单侧极限",
      stem: String.raw`求 \(\displaystyle\lim_{x\to0^+}x^x\)。`,
      answerText: "1。",
      solution: [
        "写成 x^x=e^{x ln x}。",
        "由洛必达或已知结论，x ln x→0（x→0+）。",
        "所以原极限为 e⁰=1。"
      ], tip: "幂指函数统一取指数形式。", options: null, score: "7 分", difficulty: "基础"
    },
    {
      id: "ma-final18-11", subject: "analysis", chapter: "第三章", sourceType: "past_final", sourceLabel: final2019MA,
      questionType: "计算题", points: ["ma-3-5", "ma-6-6"], title: "求曲线的全部渐近线",
      stem: String.raw`求曲线 \(f(x)=\frac{3x^3+1}{x^2-2x}\) 的所有渐近线。`,
      answerText: String.raw`铅直渐近线 \(x=0,x=2\)；斜渐近线 \(y=3x+6\)。`,
      solution: [
        "分母零点 x=0、2，且分子不为 0，所以是两条铅直渐近线。",
        "多项式除法：f(x)=3x+6+(12x+1)/(x²−2x)。",
        "余项在 x→±∞ 时趋于 0，所以斜渐近线为 y=3x+6。"
      ], tip: "有理分式先看分母零点，再做多项式除法。", options: null, score: "7 分", difficulty: "中等"
    },
    {
      id: "ma-final19-12", subject: "analysis", chapter: "第一章", sourceType: "past_final", sourceLabel: final2020MA,
      questionType: "填空题", points: ["ma-1-3", "ma-1-4"], title: "反双曲正弦型函数的奇偶性",
      stem: String.raw`判断 \(f(x)=\ln(x+\sqrt{1+x^2})\) 的奇偶性。`,
      answerText: "奇函数，定义域为 R。",
      solution: [
        String.raw`因为 \(\sqrt{1+x^2}>|x|\)，所以定义域为 R。`,
        String.raw`\(f(-x)=\ln(-x+\sqrt{1+x^2})=\ln\frac1{x+\sqrt{1+x^2}}=-f(x)\)。`,
        "因此为奇函数。"
      ], tip: "根式与对数型奇偶性常用有理化或共轭式。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ma-final19-13", subject: "analysis", chapter: "第二章", sourceType: "past_final", sourceLabel: final2020MA,
      questionType: "计算题", points: ["ma-2-3", "ma-6-8"], title: "根式递推数列极限",
      stem: String.raw`设 \(a_1=\sqrt2,\ a_{n+1}=\sqrt{2a_n}\)。证明极限存在并求极限。`,
      answerText: "极限为 2。",
      solution: [
        "aₙ>0；a₂=√(2√2)>√2，且若 aₙ<2，则 aₙ₊₁<2。",
        "aₙ₊₁²/aₙ²=2/aₙ>1（0<aₙ<2），所以从第二项起单调递增但有上界 2。",
        "令极限 L，平方得 L²=2L，L>0，所以 L=2。"
      ], tip: "递推前先判断从哪一项开始单调。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ma-final19-14", subject: "analysis", chapter: "第四章", sourceType: "past_final", sourceLabel: final2020MA,
      questionType: "填空题", points: ["ma-4-1", "ma-4-3"], title: "振荡型函数的可去间断点",
      stem: String.raw`设 \(f(x)=x\sin\frac1{x^2}\)（x≠0），讨论 x=0 处应补充定义为何值可连续。`,
      answerText: "补充定义 f(0)=0 后连续；原函数在 0 处为可去间断点。",
      solution: [
        String.raw`\(0\le|x\sin(1/x^2)|\le|x|\to0\)。`,
        "所以 x→0 时极限为 0，补充 f(0)=0 即可连续。"
      ], tip: "有界振荡量乘趋零量，夹逼即可。", options: null, score: "3 分", difficulty: "基础"
    },
    {
      id: "ma-final19-15", subject: "analysis", chapter: "第四章", sourceType: "past_final", sourceLabel: final2020MA,
      questionType: "证明题", points: ["ma-4-3"], title: "证明 sin x 在 R 上一致连续",
      stem: String.raw`证明 \(f(x)=\sin x\) 在 \((-\infty,+\infty)\) 上一致连续。`,
      answerText: "利用 |sin x−sin y|≤|x−y|。",
      solution: [
        "对任意 x,y，使用和差化积：|sin x−sin y|=2|cos((x+y)/2)sin((x−y)/2)|。",
        "≤2|sin((x−y)/2)|≤|x−y|。",
        "任给 ε>0，取 δ=ε，则 |x−y|<δ 时函数值差小于 ε，故一致连续。"
      ], tip: "sin/cos 的 Lipschitz 估计是一致连续最快证法。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ma-final20-16", subject: "analysis", chapter: "第二章", sourceType: "past_final", sourceLabel: final2021MA,
      questionType: "计算题", points: ["ma-2-2"], title: "阶乘与指数型极限",
      stem: String.raw`计算 \(\displaystyle\lim_{n\to\infty}\frac{3^n}{n!}\)。`,
      answerText: "0。",
      solution: [
        "n≥4 时，3ⁿ/n! = (3/1)(3/2)(3/3)·(3/4)…(3/n)。",
        "后段每项≤3/4，因此 0<3ⁿ/n!≤9(3/4)^{n-3}→0。",
        "由夹逼准则，极限为 0。"
      ], tip: "指数/阶乘用固定前段加等比上界。", options: null, score: "6 分", difficulty: "中等"
    },
    {
      id: "ma-final20-17", subject: "analysis", chapter: "第四章", sourceType: "past_final", sourceLabel: final2021MA,
      questionType: "填空题", points: ["ma-4-1"], title: "小数部分函数的间断点",
      stem: String.raw`讨论 \(f(x)=x-[x]\) 的间断点类型。`,
      answerText: "每个整数点都是跳跃间断点。",
      solution: [
        "在非整数点附近 [x] 恒定，所以连续。",
        "在整数 k 处，左极限为 1，右极限为 0，函数值为 0。",
        "左右极限不同，属于跳跃间断点。"
      ], tip: "取整函数在每个整数点发生 1 的跳变。", options: null, score: "3 分", difficulty: "基础"
    },
    {
      id: "ma-final20-18", subject: "analysis", chapter: "第四章", sourceType: "past_final", sourceLabel: final2021MA,
      questionType: "证明题", points: ["ma-4-3"], title: "同一函数在不同区间的一致连续性",
      stem: String.raw`证明 \(f(x)=1/\sqrt x\) 在 \([1,+\infty)\) 上一致连续，但在 \((0,1)\) 上不一致连续。`,
      answerText: "用 |1/√x−1/√y|≤|x−y|/2 证明前者，取 xₙ=1/n,yₙ=1/(n+1) 否定后者。",
      solution: [
        "x,y≥1 时，|1/√x−1/√y|=|x−y|/(√xy(√x+√y))≤|x−y|/2。",
        "所以取 δ=2ε 即可证明 [1,∞) 上一致连续。",
        "在 (0,1) 上取 xₙ=1/n²、yₙ=1/(n+1)²，两者距离趋 0，但函数值差为 1，故不一致连续。"
      ], tip: "一致连续先找统一 δ；否定时找两列点。", options: null, score: "10 分", difficulty: "中等"
    },
    {
      id: "ma-final20-19", subject: "analysis", chapter: "第六章", sourceType: "past_final", sourceLabel: final2021MA,
      questionType: "计算题", points: ["ma-6-3"], title: "幂指函数的泰勒型极限",
      stem: String.raw`求 \(\displaystyle\lim_{x\to\infty}\left(\frac{x^2+1}{x^2-2}\right)^{x^2}\)。`,
      answerText: "e³。",
      solution: [
        String.raw`底数 \(=1+\frac3{x^2-2}\)。`,
        String.raw`指数可配为 \((1+\frac3{x^2-2})^{(x^2-2)/3}\) 的 \(3x^2/(x^2-2)\) 次方。`,
        "内层趋于 e，外层指数趋于 3，所以极限为 e³。"
      ], tip: "1 的无穷次方型，把指数配成底数增量的倒数。", options: null, score: "6 分", difficulty: "中等"
    }
  ];

  const existingPointIds = new Set(DATA.points.map((item) => item.id));
  const existingQuestionIds = new Set(DATA.questions.map((item) => item.id));
  DATA.points.push(...newPoints.filter((item) => !existingPointIds.has(item.id)));
  DATA.questions.push(...examQuestions.filter((item) => !existingQuestionIds.has(item.id)));

  DATA.questions.push(
    {
      id: "ha-m25-06", subject: "algebra", chapter: "第二章", sourceType: "midterm", sourceLabel: mid2025HA,
      questionType: "单项选择题", points: ["ha-2-3"], title: "置换乘积与奇偶性",
      stem: String.raw`设 \(p=\begin{pmatrix}1&2&3&4&5&6\\5&3&6&1&2&4\end{pmatrix}\)，\(q=\begin{pmatrix}1&2&3&4&5&6\\3&1&5&6&4&2\end{pmatrix}\)。按函数复合 \((pq)(i)=p(q(i))\) 计算 pq，并判断其奇偶性。`,
      answerText: String.raw`\(pq=\begin{pmatrix}1&2&3&4&5&6\\6&5&2&1&3&4\end{pmatrix}\)，为偶排列。`,
      solution: [
        "依次计算 p(q(1))、…、p(q(6))，得到 6、5、2、1、3、4。",
        "列排列 6,5,2,1,3,4 的逆序数为 10，是偶数。",
        "因此 pq 为偶排列。也可分别判断 p、q 的奇偶性后用乘积规则。"
      ], tip: "置换乘法先统一复合顺序，再数逆序；复合顺序不同结果可能不同。", options: null, score: "3 分", difficulty: "中等"
    },
    {
      id: "ha-m24-12", subject: "algebra", chapter: "第二章", sourceType: "midterm", sourceLabel: "2024—2025 高代期中卷对应迁移题",
      questionType: "填空题", points: ["ha-2-4"], title: "行列式一项的符号",
      stem: String.raw`在五阶行列式中，项 \(a_{13}a_{24}a_{32}a_{41}a_{55}\) 应取什么符号？`,
      answerText: "负号。",
      solution: [
        "按行标 1,2,3,4,5 排列后，列标排列为 3,4,2,1,5。",
        "逆序数：3 后面有 2、1 两个；4 后面有 2、1 两个；2 后面有 1 一个，共 5 个。",
        "逆序数为奇数，所以该项取负号。"
      ], tip: "行列式项的符号只看列标排列的奇偶性。", options: null, score: "3 分", difficulty: "基础"
    },
    {
      id: "ma-m25-07", subject: "analysis", chapter: "第四章", sourceType: "midterm", sourceLabel: "2025—2026 数分期中卷对应论述题",
      questionType: "证明题", points: ["ma-4-4"], title: "闭区间连续函数的不动点",
      stem: String.raw`设 f 在 \([a,b]\) 上连续，且 \(f(a)<a,\ f(b)>b\)。证明存在 \(\xi\in(a,b)\) 使 \(f(\xi)=\xi\)。`,
      answerText: "构造 F(x)=f(x)−x，使用零点定理。",
      solution: [
        "令 F(x)=f(x)−x，则 F 在闭区间 [a,b] 上连续。",
        "F(a)=f(a)−a<0，F(b)=f(b)−b>0。",
        "由零点定理，存在 ξ∈(a,b) 使 F(ξ)=0，即 f(ξ)=ξ。"
      ], tip: "证明不动点的标准辅助函数就是 f(x)−x。", options: null, score: "10 分", difficulty: "基础"
    }
  );

  const piecewiseDerivative = DATA.questions.find((item) => item.id === "ma-q44");
  if (piecewiseDerivative) {
    piecewiseDerivative.points = ["ma-5-1", "ma-5-6"];
    piecewiseDerivative.title = "分段函数求导及导函数连续性";
    piecewiseDerivative.stem = String.raw`设 \(f(x)=\begin{cases}x^2\sin\frac1x,&x\ne0\\0,&x=0\end{cases}\)。(1) 求 \(f'(0)\)；(2) 求 x≠0 时的 f′(x)，并判断 f′ 在 x=0 是否连续。`;
    piecewiseDerivative.answerText = String.raw`\(f'(0)=0\)；x≠0 时 \(f'(x)=2x\sin\frac1x-\cos\frac1x\)；f′ 在 0 处不连续。`;
    piecewiseDerivative.solution = [
      String.raw`在 x=0：\(\frac{f(h)-f(0)}h=h\sin(1/h)\to0\)，所以 \(f'(0)=0\)。`,
      String.raw`在 x≠0：\(f'(x)=2x\sin(1/x)-\cos(1/x)\)。`,
      "2x sin(1/x)→0，但 cos(1/x) 在 0 附近振荡没有极限，所以 f′(x) 在 0 处不连续。"
    ];
    piecewiseDerivative.tip = "可导不等于导函数连续；本题后半问必须单独检查导函数极限。";
  }

  // 把已经来自本校历年卷的旧“同型题”改回准确来源，避免低估真实真题比例。
  const sourceUpgrades = {
    "ma-q21": [final2019MA, "past_final"],
    "ma-q44": [final2019MA, "past_final"]
  };
  DATA.questions.forEach((item) => {
    const upgrade = sourceUpgrades[item.id];
    if (upgrade) {
      item.sourceLabel = upgrade[0];
      item.sourceType = upgrade[1];
    }
  });

  // 让第一天直接覆盖第一章完整框架，而不是只做 A 卷里的几个题型。
  const dayOneMain = DATA.tasks.find((item) => item.id === "t02");
  if (dayOneMain) {
    dayOneMain.title = "高代第一章完整主线：向量、仿射标架与位置关系";
    dayOneMain.detail = "先补仿射标架、方向余弦和垂直向量方程，再做本校期中与期末真题；不能只熟悉 A 卷题型。";
    dayOneMain.pointIds = [
      "ha-1-1", "ha-1-3", "ha-1-4", "ha-1-5", "ha-1-6",
      "ha-1-7", "ha-1-8", "ha-1-9", "ha-1-10", "ha-1-11"
    ];
    dayOneMain.questionIds = [
      "ha-a1", "ha-a2", "ha-a6", "ha-m24-02", "ha-m24-03",
      "ha-m25-04", "ha-m25-03", "ha-m23-01", "ha-m24-07"
    ];
  }

  const dayTwoAlgebra = DATA.tasks.find((item) => item.id === "t06");
  if (dayTwoAlgebra) {
    dayTwoAlgebra.questionIds.push("ha-m24-06", "ha-m25-05", "ha-m24-11");
    dayTwoAlgebra.detail = "完成 A 卷选择与本校期中真题，覆盖排列、映射、行列式性质和余子式，不再只刷一种计算。";
  }

  const dayThreeAnalysis = DATA.tasks.find((item) => item.id === "t11");
  if (dayThreeAnalysis) {
    dayThreeAnalysis.questionIds.push("ma-m24-06", "ma-m24-07", "ma-m25-08", "ma-final19-15");
    dayThreeAnalysis.detail = "连续、间断点、柯西准则和一致连续一起练；本校期中与历年期末都至少做一题。";
  }

  const dayOne = DATA.days.find((item) => item.date === "2026-12-29");
  if (dayOne) dayOne.focus = "高代第一章完整框架，数分极限起步";
})();

(() => {
  const q = (id, subject, chapter, sourceType, sourceLabel, questionType, points, title, stem, answerText, solution, tip, options = null, score = "", difficulty = "基础") => ({
    id, subject, chapter, sourceType, sourceLabel, questionType, points, title, stem, answerText, solution, tip, options, score, difficulty
  });

  const similar = "同类师范院校第一学期期末卷型同型题";
  const examLabel = "广西师范大学 2025—2026 学年第一学期《高等代数与解析几何 1》A 卷";

  const questions = [
    q("ma-q01", "analysis", "第一章", "similar", similar, "证明", ["ma-1-1"], "绝对值三角不等式",
      String.raw`证明：对任意实数 \(x,y\)，都有 \(|x+y|\le |x|+|y|\)。`,
      "两边平方后比较。", [
        "两边均为非负数，可以平方比较。",
        String.raw`\(|x+y|^2=(x+y)^2=x^2+2xy+y^2\)。`,
        String.raw`而 \((|x|+|y|)^2=|x|^2+2|x||y|+|y|^2=x^2+y^2+2|xy|\)。`,
        String.raw`因为 \(xy\le |xy|\)，所以 \(|x+y|^2\le(|x|+|y|)^2\)，开平方即得结论。`
      ], "平方比较是最稳入口。", null, "", "基础"),
    q("ma-q02", "analysis", "第一章", "similar", "确界典型题（同类师范卷型）", "证明", ["ma-1-2"], "上确界不是最大值",
      String.raw`设 \(A=\{1-\frac1n:n=1,2,\ldots\}\)。求 \(\sup A\)，并判断最大值是否存在。`,
      String.raw`\(\sup A=1\)，最大值不存在。`, [
        String.raw`对任意 \(n\ge1\)，\(1-\frac1n<1\)，所以 1 是上界。`,
        String.raw`对任意 \(\varepsilon>0\)，取 \(N>\frac1\varepsilon\)，则 \(1-\frac1N>1-\varepsilon\)，故 1 是最小上界。`,
        String.raw`因为没有 \(n\) 使 \(1-\frac1n=1\)，集合不含 1，所以没有最大值。`
      ], "证明上确界要同时证“上界”和“最小”。"),
    q("ma-q03", "analysis", "第一章", "similar", similar, "计算", ["ma-1-3"], "函数定义域",
      String.raw`求 \(f(x)=\sqrt{4-x^2}+\ln(x-1)\) 的定义域。`,
      String.raw`\((1,2]\)。`, [
        String.raw`根号要求 \(4-x^2\ge0\)，得 \(-2\le x\le2\)。`,
        String.raw`对数要求 \(x-1>0\)，得 \(x>1\)。`,
        String.raw`两部分取交集：\((1,2]\)。`
      ], "先分别列条件，最后统一取交集。"),
    q("ma-q04", "analysis", "第二章", "similar", "ε−N 典型题（同类师范卷型）", "证明", ["ma-2-1"], "用定义证明数列极限",
      String.raw`用 \(\varepsilon-N\) 定义证明 \(\displaystyle\lim_{n\to\infty}\frac{2n+1}{3n+2}=\frac23\)。`,
      "按 ε 的要求反求 N。", [
        String.raw`先算差：\(\left|\frac{2n+1}{3n+2}-\frac23\right|=\frac{1}{3(3n+2)}<\frac1{9n}\)。`,
        String.raw`任给 \(\varepsilon>0\)，要使 \(\frac1{9n}<\varepsilon\)，只需 \(n>\frac1{9\varepsilon}\)。`,
        String.raw`取 \(N=\left\lceil\frac1{9\varepsilon}\right\rceil\)，则 n>N 时原式的差小于 ε。`
      ], "先放大，再解不等式确定 N。"),
    q("ma-q05", "analysis", "第二章", "similar", similar, "计算", ["ma-2-1"], "最高次项定极限",
      String.raw`计算 \(\displaystyle\lim_{n\to\infty}\frac{3n^2+2n}{n^2-1}\)。`,
      "3。", [
        "分子分母同除以最高次幂 n²。",
        String.raw`原式 \(=\frac{3+2/n}{1-1/n^2}\)。`,
        String.raw`其中 \(2/n\to0\)、\(1/n^2\to0\)，故极限为 3。`
      ], "有理分式先看最高次项。"),
    q("ma-q06", "analysis", "第二章", "similar", similar, "计算", ["ma-2-2"], "夹逼求极限",
      String.raw`计算 \(\displaystyle\lim_{n\to\infty}\frac{\sin n}{n}\)。`,
      "0。", [
        String.raw`因为 \(|\sin n|\le1\)，所以 \(\left|\frac{\sin n}{n}\right|\le\frac1n\)。`,
        String.raw`又 \(-\frac1n\le\frac{\sin n}{n}\le\frac1n\)，两边都趋于 0。`,
        "由夹逼准则，极限为 0。"
      ], "看到有界振荡项除以趋于无穷的量，先想夹逼。"),
    q("ma-q07", "analysis", "第二章", "similar", "递推数列典型题（同类师范卷型）", "计算", ["ma-2-3"], "单调有界求递推极限",
      String.raw`设 \(a_1=1,\ a_{n+1}=\sqrt{2+a_n}\)。证明极限存在并求极限。`,
      "极限存在，且极限为 2。", [
        String.raw`先用归纳法证明 \(1\le a_n<2\)：初始成立；若成立，则 \(a_{n+1}< \sqrt4=2\)。`,
        String.raw`又 \(a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(a_n+1)>0\)，故数列单调递增。`,
        String.raw`单调递增且有上界，所以极限 L 存在。令 n→∞ 得 \(L=\sqrt{2+L}\)，解得 L=2。`
      ], "先证存在，再代入递推方程。"),
    q("ma-q08", "analysis", "第三章", "similar", similar, "计算", ["ma-3-1"], "分段点函数极限",
      String.raw`设 \(f(x)=\begin{cases}x+1,&x<1\\x^2+1,&x\ge1\end{cases}\)。求 \(\displaystyle\lim_{x\to1}f(x)\)。`,
      "2。", [
        String.raw`左极限：\(\lim_{x\to1^-}(x+1)=2\)。`,
        String.raw`右极限：\(\lim_{x\to1^+}(x^2+1)=2\)。`,
        "左右极限相等，所以极限为 2。"
      ], "分段点先左右分开。"),
    q("ma-q09", "analysis", "第三章", "similar", similar, "计算", ["ma-3-2"], "根式有理化",
      String.raw`计算 \(\displaystyle\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}\)。`,
      String.raw`\(\frac12\)。`, [
        String.raw`分子分母同乘 \(\sqrt{1+x}+1\)。`,
        String.raw`原式 \(=\lim_{x\to0}\frac{1}{\sqrt{1+x}+1}\)。`,
        String.raw`代入 x=0，得 \(\frac12\)。`
      ], "根式差优先有理化。"),
    q("ma-q10", "analysis", "第三章", "similar", "海涅定理典型题（同类师范卷型）", "证明", ["ma-3-3"], "用两列点否定极限",
      String.raw`证明 \(\displaystyle\lim_{x\to0}\sin\frac1x\) 不存在。`,
      "两个数列给出不同极限，所以原极限不存在。", [
        String.raw`取 \(x_n=\frac1{2n\pi}\to0\)，则 \(\sin(1/x_n)=0\to0\)。`,
        String.raw`取 \(y_n=\frac1{2n\pi+\pi/2}\to0\)，则 \(\sin(1/y_n)=1\to1\)。`,
        "两列点都趋于 0，但函数值极限不同，与海涅定理矛盾。"
      ], "否定函数极限，找两列不同结果最有效。"),
    q("ma-q11", "analysis", "第三章", "similar", similar, "计算", ["ma-3-4"], "三角比等价无穷小",
      String.raw`计算 \(\displaystyle\lim_{x\to0}\frac{\sin3x}{\sin5x}\)。`,
      String.raw`\(\frac35\)。`, [
        String.raw`当 x→0 时，\(\sin3x\sim3x\)，\(\sin5x\sim5x\)。`,
        "这是乘除结构，可以直接等价替换。",
        String.raw`原式 \(=\lim_{x\to0}\frac{3x}{5x}=\frac35\)。`
      ], "等价替换只在这里的乘除结构中使用。"),
    q("ma-q12", "analysis", "第三章", "similar", similar, "计算", ["ma-3-4"], "第二个重要极限变形",
      String.raw`计算 \(\displaystyle\lim_{x\to\infty}\left(1+\frac2x\right)^x\)。`,
      String.raw`\(e^2\)。`, [
        String.raw`把底数配成 \(1+\frac1{x/2}\)。`,
        String.raw`\(\left(1+\frac2x\right)^x=\left[\left(1+\frac1{x/2}\right)^{x/2}\right]^2\)。`,
        String.raw`内层趋于 e，所以整体趋于 \(e^2\)。`
      ], "1 的无穷次方型先配倒数。"),
    q("ma-q13", "analysis", "第三章", "similar", similar, "计算", ["ma-3-5"], "常用等价无穷小",
      String.raw`计算 \(\displaystyle\lim_{x\to0}\frac{1-\cos x}{x\tan x}\)。`,
      String.raw`\(\frac12\)。`, [
        String.raw`当 x→0 时，\(1-\cos x\sim\frac{x^2}{2}\)，\(\tan x\sim x\)。`,
        String.raw`原式 \(=\lim_{x\to0}\frac{x^2/2}{x^2}=\frac12\)。`
      ], "记住 1−cos x 是二次等价。"),
    q("ma-q14", "analysis", "第三章", "similar", similar, "计算", ["ma-3-5", "ma-6-6"], "斜渐近线",
      String.raw`求曲线 \(f(x)=\frac{x^2+1}{x-1}\) 的斜渐近线。`,
      String.raw`\(y=x+1\)。`, [
        String.raw`做除法：\(\frac{x^2+1}{x-1}=x+1+\frac2{x-1}\)。`,
        String.raw`当 x→∞ 时，余项 \(\frac2{x-1}\to0\)。`,
        "所以曲线趋近直线 y=x+1，斜渐近线为 y=x+1。"
      ], "有理分式可先多项式除法。"),
    q("ma-q15", "analysis", "第四章", "similar", similar, "计算", ["ma-4-1"], "可去间断点",
      String.raw`讨论 \(f(x)=\frac{x^2-1}{x-1}\) 在 \(x=1\) 处的间断点类型。`,
      "x=1 是可去间断点。", [
        "原函数在 x=1 没有定义。",
        String.raw`但在 x≠1 时，\(f(x)=x+1\)。`,
        String.raw`因此 \(\lim_{x\to1}f(x)=2\) 存在。若补充定义 \(f(1)=2\) 即连续，所以是可去间断点。`
      ], "可去间断点是极限存在但与函数值不接上。"),
    q("ma-q16", "analysis", "第四章", "similar", "零点定理典型题（同类师范卷型）", "证明", ["ma-4-2"], "证明方程有根",
      String.raw`证明方程 \(x^5+x-1=0\) 在 \((0,1)\) 内至少有一个实根。`,
      "由零点定理，至少存在一个根。", [
        String.raw`令 \(f(x)=x^5+x-1\)。它在 \([0,1]\) 上连续。`,
        String.raw`\(f(0)=-1<0\)，\(f(1)=1>0\)。`,
        String.raw`由零点定理，存在 \(\xi\in(0,1)\) 使 \(f(\xi)=0\)。`
      ], "写全连续与异号两个条件。"),
    q("ma-q17", "analysis", "第四章", "similar", "一致连续典型题（同类师范卷型）", "证明", ["ma-4-3"], "证明函数不一致连续",
      String.raw`证明 \(f(x)=\frac1x\) 在 \((0,1]\) 上不一致连续。`,
      "取两列距离趋近 0 但函数差不变小的点即可。", [
        String.raw`取 \(x_n=\frac1n,\ y_n=\frac1{n+1}\)。`,
        String.raw`则 \(|x_n-y_n|=\frac1{n(n+1)}\to0\)。`,
        String.raw`但 \(|f(x_n)-f(y_n)|=|n-(n+1)|=1\)。`,
        "这与一致连续定义矛盾，所以不一致连续。"
      ], "否定一致连续固定找两列点。"),
    q("ma-q18", "analysis", "第五章", "similar", similar, "计算", ["ma-5-1"], "用定义求导",
      String.raw`用导数定义求 \(f(x)=x^2\) 在 \(x=2\) 处的导数。`,
      String.raw`\(f'(2)=4\)。`, [
        String.raw`\(\frac{f(2+\Delta x)-f(2)}{\Delta x}=\frac{(2+\Delta x)^2-4}{\Delta x}\)。`,
        String.raw`化简得 \(4+\Delta x\)。`,
        String.raw`令 \(\Delta x\to0\)，得 \(f'(2)=4\)。`
      ], "定义题必须先写差商。"),
    q("ma-q19", "analysis", "第五章", "similar", similar, "计算", ["ma-5-2"], "复合函数求导",
      String.raw`求 \(y=\ln(\sin x)\) 的导数。`,
      String.raw`\(y'=\cot x\)。`, [
        "设内层 u=sin x，外层 y=ln u。",
        String.raw`\(y'=\frac1u\cdot u'=\frac1{\sin x}\cos x\)。`,
        String.raw`所以 \(y'=\cot x\)。`
      ], "外层求导后一定乘内层导数。"),
    q("ma-q20", "analysis", "第五章", "similar", similar, "计算", ["ma-5-2"], "乘积与复合求导",
      String.raw`求 \(y=e^{x^2}\cos x\) 的导数。`,
      String.raw`\(y'=e^{x^2}(2x\cos x-\sin x)\)。`, [
        "使用乘积法则。",
        String.raw`\((e^{x^2})'=2xe^{x^2}\)，\((\cos x)'=-\sin x\)。`,
        String.raw`所以 \(y'=2xe^{x^2}\cos x-e^{x^2}\sin x\)。`
      ], "乘积法则逐项求导，复合项再乘内层。"),
    q("ma-q21", "analysis", "第五章", "similar", similar, "计算", ["ma-5-3"], "参数方程一、二阶导数",
      String.raw`设 \(x=\cos^3t,\ y=\sin^3t\)。求 \(\frac{dy}{dx}\) 和 \(\frac{d^2y}{dx^2}\)。`,
      String.raw`\(\frac{dy}{dx}=-\tan t\)，\(\frac{d^2y}{dx^2}=\frac{1}{3\cos^4t\sin t}\)。`, [
        String.raw`\(x'=-3\cos^2t\sin t,\ y'=3\sin^2t\cos t\)。`,
        String.raw`故 \(\frac{dy}{dx}=\frac{y'}{x'}=-\tan t\)。`,
        String.raw`二阶导数：\(\frac{d}{dt}(-\tan t)\cdot\frac1{x'}=-\sec^2t\cdot\frac1{-3\cos^2t\sin t}\)。`,
        String.raw`化简为 \(\frac{1}{3\cos^4t\sin t}\)。`
      ], "二阶导数是先对 t 求导，再除以 x′(t)。"),
    q("ma-q22", "analysis", "第五章", "similar", similar, "计算", ["ma-5-4"], "二阶导数",
      String.raw`求 \(y=xe^x\) 的二阶导数。`,
      String.raw`\(y''=(x+2)e^x\)。`, [
        String.raw`\(y'=e^x+xe^x=(x+1)e^x\)。`,
        String.raw`\(y''=e^x+(x+1)e^x=(x+2)e^x\)。`
      ], "指数函数先保留，多项式自然变简单。"),
    q("ma-q23", "analysis", "第五章", "similar", similar, "计算", ["ma-5-5"], "微分",
      String.raw`设 \(y=\sin2x\)，求微分 \(dy\)。`,
      String.raw`\(dy=2\cos2x\,dx\)。`, [
        String.raw`先求导数：\(y'=2\cos2x\)。`,
        String.raw`微分为 \(dy=y'dx=2\cos2x\,dx\)。`
      ], "求微分就是“导数 × dx”。"),
    q("ma-q24", "analysis", "第六章", "similar", similar, "计算", ["ma-6-1"], "验证拉格朗日中值定理",
      String.raw`对 \(f(x)=x^2\) 在 \([0,2]\) 上写出拉格朗日中值公式中的 \(c\)。`,
      String.raw`\(c=1\)。`, [
        String.raw`\(f(2)-f(0)=4\)，区间长度为 2。`,
        String.raw`由拉格朗日公式，\(4=f'(c)\cdot2=2c\cdot2\)。`,
        String.raw`所以 \(c=1\in(0,2)\)。`
      ], "注意求的是区间内部的 c。"),
    q("ma-q25", "analysis", "第六章", "similar", "中值定理证明（同类师范卷型）", "证明", ["ma-6-1"], "证明 sin x < x",
      String.raw`证明：当 \(x>0\) 时，\(\sin x<x\)。`,
      "构造函数并利用导数判单调。", [
        String.raw`令 \(f(x)=x-\sin x\)，则 \(f(0)=0\)。`,
        String.raw`\(f'(x)=1-\cos x\ge0\)，且在小区间内不恒为 0，所以 f 单调递增。`,
        String.raw`故 x>0 时 \(f(x)>f(0)=0\)，即 \(\sin x<x\)。`
      ], "证明不等式常移项构造函数。"),
    q("ma-q26", "analysis", "第六章", "similar", similar, "证明", ["ma-6-1"], "罗尔定理找导函数零点",
      String.raw`设 \(f(x)=x^2-2x\)。验证它在 \([0,2]\) 上满足罗尔定理，并求出定理中的点。`,
      "c=1。", [
        "f 是多项式，在闭区间连续、开区间可导。",
        String.raw`\(f(0)=0=f(2)\)，满足端点相等。`,
        String.raw`\(f'(x)=2x-2=0\)，得 \(c=1\in(0,2)\)。`
      ], "先逐条验证条件再求点。"),
    q("ma-q27", "analysis", "第六章", "similar", similar, "计算", ["ma-6-2"], "0/0 型洛必达",
      String.raw`计算 \(\displaystyle\lim_{x\to0}\frac{\ln(1+x)}x\)。`,
      "1。", [
        "当 x→0 时，分子分母都趋于 0，满足 0/0 型。",
        String.raw`由洛必达法则，原式 \(=\lim_{x\to0}\frac{1/(1+x)}1\)。`,
        "代入 x=0，得 1。"
      ], "使用前先确认未定式类型。"),
    q("ma-q28", "analysis", "第六章", "similar", similar, "计算", ["ma-6-2"], "无穷远未定式",
      String.raw`计算 \(\displaystyle\lim_{x\to\infty}x(e^{1/x}-1)\)。`,
      "1。", [
        String.raw`令 \(t=1/x\)，则 t→0。`,
        String.raw`原式化为 \(\lim_{t\to0}\frac{e^t-1}{t}\)。`,
        "这是 0/0 型，由等价无穷小或洛必达法则，极限为 1。"
      ], "x→∞ 时倒代换常用。"),
    q("ma-q29", "analysis", "第六章", "similar", similar, "计算", ["ma-6-3"], "写出三阶麦克劳林公式",
      String.raw`写出 \(e^x\) 在 \(x=0\) 处带佩亚诺余项的三阶麦克劳林公式。`,
      String.raw`\(e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+o(x^3)\)。`, [
        String.raw`\(e^x\) 的各阶导数仍为 \(e^x\)，在 0 处都等于 1。`,
        String.raw`代入麦克劳林公式：\(1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+o(x^3)\)。`,
        String.raw`整理即得答案。`
      ], "阶乘只在泰勒系数中，不是每项都除以同一个数。"),
    q("ma-q30", "analysis", "第六章", "similar", similar, "计算", ["ma-6-3"], "写出五阶麦克劳林公式",
      String.raw`写出 \(\sin x\) 在 \(x=0\) 处到 \(x^5\) 的麦克劳林公式。`,
      String.raw`\(\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}+o(x^5)\)。`, [
        "sin x 为奇函数，展开只出现奇次项。",
        String.raw`各阶系数交替变号：\(1,-\frac13!,+\frac15!\)。`,
        "补上佩亚诺余项 \(o(x^5)\)。"
      ], "奇偶性可以先检查符号结构。"),
    q("ma-q31", "analysis", "第六章", "similar", similar, "计算", ["ma-6-4"], "求函数极值",
      String.raw`求 \(f(x)=x^3-3x+2\) 的极值。`,
      String.raw`\(x=-1\) 为极大值点，极大值 4；\(x=1\) 为极小值点，极小值 0。`, [
        String.raw`\(f'(x)=3x^2-3=3(x-1)(x+1)\)，驻点为 \(-1,1\)。`,
        String.raw`\(f''(x)=6x\)。\(f''(-1)=-6<0\)，故 x=-1 为极大；\(f''(1)=6>0\)，故 x=1 为极小。`,
        String.raw`代回：\(f(-1)=4,\ f(1)=0\)。`
      ], "先求驻点，再判型，最后代回求值。"),
    q("ma-q32", "analysis", "第六章", "similar", similar, "计算", ["ma-6-4"], "闭区间最值",
      String.raw`求 \(f(x)=x^2-4x+3\) 在 \([0,3]\) 上的最大值与最小值。`,
      "最大值 3（x=0），最小值 −1（x=2）。", [
        String.raw`\(f'(x)=2x-4\)，唯一驻点为 x=2。`,
        String.raw`比较候选点：\(f(0)=3,\ f(2)=-1,\ f(3)=0\)。`,
        "所以最大值为 3，最小值为 −1。"
      ], "闭区间最值必须比较端点。"),
    q("ma-q33", "analysis", "第六章", "similar", similar, "计算", ["ma-6-5"], "凹凸区间与拐点",
      String.raw`求 \(f(x)=x^3-3x^2\) 的凹凸区间与拐点。`,
      String.raw`\(f''(x)=6x-6\)。曲线在 \((-\infty,1)\) 开口向下，在 \((1,+\infty)\) 开口向上，拐点为 \((1,-2)\)。`, [
        String.raw`\(f'(x)=3x^2-6x,\ f''(x)=6x-6\)。`,
        String.raw`当 \(x<1\) 时 \(f''<0\)；当 \(x>1\) 时 \(f''>0\)，且在 x=1 两侧变号。`,
        String.raw`\(f(1)=1-3=-2\)，所以拐点为 \((1,-2)\)。`
      ], "拐点既要有二阶导数变号，也要写出图像上的坐标。"),
    q("ma-q34", "analysis", "第七章", "similar", "实数完备性典型题（同类师范卷型）", "证明", ["ma-7-1"], "闭区间套的简单应用",
      String.raw`讨论闭区间套 \(\left[0,\frac1n\right]\) 的交集，并用区间套定理说明其唯一公共点。`,
      "交集为 {0}。", [
        String.raw`这些区间闭、非空、嵌套，且长度 \(\frac1n\to0\)。`,
        String.raw`任意 \(x>0\)，取 \(n>1/x\)，则 \(x\notin[0,1/n]\)；而 0 属于每个区间。`,
        "所以唯一公共点为 0。"
      ], "区间套结论同时给出存在性和唯一性。"),

    q("ha-a1", "algebra", "第一章", "exam", examLabel, "单项选择题", ["ha-1-1"], "三点共线求参数",
      String.raw`设三点 \(A(1,-1,2)\)、\(B(3,2,5)\)、\(C(5,5,k)\)。若三点共线，则 \(k=(\quad)\)。`,
      "B. 8", [
        String.raw`取同起点向量：\(\overrightarrow{AB}=(2,3,3)\)，\(\overrightarrow{AC}=(4,6,k-2)\)。`,
        String.raw`共线要求对应坐标成比例：\(\frac{4}{2}=2\)。`,
        String.raw`因此 \(k-2=2\times3=6\)，得 \(k=8\)。`
      ], "先化成同起点向量再比较比例。", ["A. −8", "B. 8", "C. −10", "D. 10"], "3 分", "基础"),
    q("ha-a2", "algebra", "第一章", "exam", examLabel, "单项选择题", ["ha-1-6"], "向量模长计算",
      String.raw`设向量 \(a,b\) 夹角为 \(\frac{\pi}{3}\)，且 \(|a|=6,\ |b|=5\)。则 \(|2a-3b|=(\quad)\)。`,
      String.raw`A. \(3\sqrt{21}\)`, [
        String.raw`先平方：\(|2a-3b|^2=4|a|^2+9|b|^2-12a\cdot b\)。`,
        String.raw`\(a\cdot b=6\times5\times\cos\frac\pi3=15\)。`,
        String.raw`所以平方 \(=144+225-180=189\)，模长为 \(\sqrt{189}=3\sqrt{21}\)。`
      ], "向量模长题先平方。", [String.raw`A. \(3\sqrt{21}\)`, String.raw`B. \(3\sqrt{31}\)`, String.raw`C. \(3\sqrt{51}\)`, String.raw`D. \(3\sqrt{61}\)`], "3 分", "基础"),
    q("ha-a3", "algebra", "第二章", "exam", examLabel, "单项选择题", ["ha-2-1"], "排列逆序数",
      String.raw`排列 \(132574869\) 的逆序数是 \((\quad)\)。`,
      "D. 5。注意：按逆序定义逐项复核，手写参考答案中的 B 不正确。", [
        String.raw`逐个数计算它右边比它小的数：1→0，3→1，2→0，5→1，7→2，4→0，8→1，6→0，9→0。`,
        "合计 \(0+1+0+1+2+0+1+0+0=5\)。",
        "所以选 D。"
      ], "逆序数必须逐个数右边，不能凭整体观感。", ["A. 8", "B. 7", "C. 6", "D. 5"], "3 分", "基础"),
    q("ha-a4", "algebra", "第二章", "exam", examLabel, "单项选择题", ["ha-2-5"], "范德蒙德行列式",
      String.raw`\(\begin{vmatrix}1&1&1&1\\2&3&4&5\\4&9&16&25\\8&27&64&125\end{vmatrix}=(\quad)\)。`,
      "C. 12", [
        "这是以 2、3、4、5 为参数的范德蒙德行列式。",
        String.raw`其值为 \(\prod_{2\le j<k\le5}(k-j)\)。`,
        String.raw`即 \(1\cdot2\cdot3\cdot1\cdot2\cdot1=12\)。`
      ], "识别首行全为 1、下面按幂递增。", ["A. 8", "B. 10", "C. 12", "D. 14"], "3 分", "中等"),
    q("ha-a5", "algebra", "第三章", "exam", examLabel, "单项选择题", ["ha-1-3", "ha-5-3"], "齐次方程组有非零解",
      String.raw`若齐次线性方程组 \(\begin{cases}x_1+2x_2+3x_3=0\\x_1+3x_2+5x_3=0\\x_1+4x_2+\lambda x_3=0\end{cases}\) 有非零解，则 \(\lambda=(\quad)\)。`,
      "B. 7", [
        "齐次方阵方程有非零解，当且仅当系数行列式为 0。",
        String.raw`得到行列式 \(\begin{vmatrix}1&2&3\\1&3&5\\1&4&\lambda\end{vmatrix}\)。`,
        String.raw`第 2 行减第 1 行、第 3 行减第 1 行，得行列式 \(\lambda-7\)。`,
        String.raw`令其为 0，得 \(\lambda=7\)。`
      ], "齐次方程有非零解 ⇔ det A=0。", ["A. 6", "B. 7", "C. 8", "D. 9"], "3 分", "基础"),
    q("ha-a6", "algebra", "第一章", "exam", examLabel, "单项选择题", ["ha-1-3", "ha-3-3"], "向量组线性相关参数",
      String.raw`若 \(\alpha_1=(1,-2,4)\)、\(\alpha_2=(-3,5,2)\)、\(\alpha_3=(0,3,k)\) 线性相关，则 \(k=(\quad)\)。`,
      "D. −42", [
        "三个三维向量线性相关，当且仅当它们组成的三阶行列式为 0。",
        String.raw`将三个向量按列排成矩阵，计算得行列式 \(2k+84\)。`,
        String.raw`令 \(2k+84=0\)，得 \(k=-42\)。`
      ], "向量组判相关优先算秩或行列式。", ["A. 30", "B. −30", "C. 42", "D. −42"], "3 分", "中等"),
    q("ha-a7", "algebra", "第三章", "exam", examLabel, "单项选择题", ["ha-3-3"], "线性无关性质判断",
      String.raw`若 \(\alpha_1,\alpha_2,\alpha_3\) 线性无关，则下列语句正确的是哪一项？`,
      "C. α₁+α₂，α₂+α₃，α₃+α₁ 线性无关。", [
        "C 中三个新向量对应的系数矩阵行列式为 2，不为 0，因此仍线性无关。",
        "D 中三个新向量之和为 0，所以相关。",
        "A、B 涉及两个无关向量组拼接或对应相加，维数和系数抵消可能使新向量组相关，不能一般推出无关。"
      ], "线性无关经过可逆线性变换后仍无关。", [
        "A. 两组无关向量的并仍无关",
        "B. 两组无关向量对应相加仍无关",
        "C. α₁+α₂，α₂+α₃，α₃+α₁ 线性无关",
        "D. α₁−α₂，α₂−α₃，α₃−α₁ 线性无关"
      ], "3 分", "中等"),
    q("ha-a8", "algebra", "第三章", "exam", examLabel, "单项选择题", ["ha-3-4"], "判断线性子空间",
      String.raw`在三维几何空间 \(\mathbb R^3\) 中，下列集合构成线性子空间的是哪一项？`,
      "A. {(a,b,c): a+b+c=0}", [
        "子空间必须非空，并对加法、数乘封闭。",
        "A 是齐次方程的解集，具有封闭性，且含零向量。",
        "B 不含零向量；C 是单位球，不满足数乘封闭；D 对负数倍不封闭。"
      ], "先看是否含零，再验封闭性。", [
        "A. a+b+c=0",
        "B. a+b+c=1",
        "C. a²+b²+c²≤1",
        "D. a≤0"
      ], "3 分", "基础"),
    q("ha-a9", "algebra", "第五章", "exam", examLabel, "单项选择题", ["ha-5-2"], "矩阵秩与参数",
      String.raw`若矩阵 \(A=\begin{pmatrix}1&2&-1&1\\3&2&\lambda&-1\\5&6&3&\mu\end{pmatrix}\) 的秩为 2，则 \((\quad)\)。`,
      "A. λ=5，μ=1", [
        String.raw`做行变换：\(R_2-3R_1=(0,-4,\lambda+3,-4)\)，\(R_3-5R_1=(0,-4,8,\mu-5)\)。`,
        String.raw`再令 \(R_3-R_2=(0,0,5-\lambda,\mu-1)\)。`,
        "前两行已有一个非零二阶子式，所以要使秩为 2，第三行必须全为 0。",
        String.raw`得 \(\lambda=5,\ \mu=1\)。`
      ], "秩为 2 要同时满足“不超过 2”且“确实达到 2”。", [
        "A. λ=5，μ=1", "B. λ=−5，μ=1", "C. λ=5，μ=−1", "D. λ=−5，μ=−1"
      ], "3 分", "中等"),
    q("ha-a10", "algebra", "第三章", "exam", examLabel, "单项选择题", ["ha-3-1", "ha-3-6"], "非齐次方程组有无穷多解",
      String.raw`若方程组 \(\begin{cases}(1+\lambda)x_1+x_2+x_3=0\\x_1+(1+\lambda)x_2+x_3=3\\x_1+x_2+(1+\lambda)x_3=\lambda\end{cases}\) 有无穷多解，则下列选项中正确的是 \((\quad)\)。`,
      "D. λ=−3。补充：λ=0 也满足无穷多解，但不在选项内。", [
        String.raw`系数行列式为 \(\lambda^2(\lambda+3)\)。无穷多解要求系数矩阵奇异，所以候选为 \(\lambda=0\) 或 \(-3\)。`,
        String.raw`分别代回增广矩阵检查相容性：λ=0 与 λ=−3 均相容。`,
        "题目选项中只有 λ=−3，所以选择 D。"
      ], "det A=0 只是必要条件，还要检查 r(A)=r(A,b)。", ["A. λ=2", "B. λ=−2", "C. λ=3", "D. λ=−3"], "3 分", "较难"),
    q("ha-c1", "algebra", "第一章", "exam", examLabel, "计算题", ["ha-1-7", "ha-1-8"], "四面体体积与点到平面距离",
      String.raw`已知空间四点 \(A(4,1,3)\)、\(B(6,7,6)\)、\(C(2,4,3)\)、\(D(10,-8,17)\)。求：(1) 以 A、B、C、D 为顶点的四面体体积；(2) 点 D 到平面 ABC 的距离。`,
      "四面体体积为 42，点 D 到平面 ABC 的距离为 12。", [
        String.raw`统一以 A 为起点：\(\overrightarrow{AB}=(2,6,3)\)、\(\overrightarrow{AC}=(-2,3,0)\)、\(\overrightarrow{AD}=(6,-9,14)\)。`,
        String.raw`混合积 \((AB,AC,AD)=252\)，所以四面体体积 \(V=\frac{252}{6}=42\)。`,
        String.raw`\(\overrightarrow{AB}\times\overrightarrow{AC}=(-9,-6,18)\)，模长为 21。`,
        String.raw`距离 \(h=\frac{|(AB,AC,AD)|}{|AB\times AC|}=\frac{252}{21}=12\)。`
      ], "体积除以 6；距离用混合积除以底面积对应的叉积模。", null, "10 分", "中等"),
    q("ha-c2", "algebra", "第二章", "exam", examLabel, "计算题", ["ha-2-5"], "四阶行列式计算",
      String.raw`计算行列式 \(\begin{vmatrix}1&3&5&7\\3&5&7&1\\5&7&1&3\\7&1&3&5\end{vmatrix}\)。`,
      "2048。", [
        "用第一行做行倍加，依次令第 2、3、4 行减去第一行的 3、5、7 倍。",
        String.raw`得到 \(\begin{vmatrix}1&3&5&7\\0&-4&-8&-20\\0&-8&-24&-32\\0&-20&-32&-44\end{vmatrix}\)。`,
        "继续做行变换消成上三角，最终主对角线元素为 \(1,-4,-8,64\)。",
        "行列式为 \(1\times(-4)\times(-8)\times64=2048\)。"
      ], "先造零，再化三角，比直接硬展开省时。", null, "10 分", "中等"),
    q("ha-c3", "algebra", "第三章", "exam", examLabel, "计算题", ["ha-3-3", "ha-5-1"], "向量线性表示",
      String.raw`设 \(\alpha_1=(3,2,5,4)\)、\(\alpha_2=(2,1,3,-5)\)、\(\alpha_3=(3,5,13,11)\)、\(\beta=(4,5,14,-3)\)。把 \(\beta\) 表示为 \(\alpha_1,\alpha_2,\alpha_3\) 的线性组合。`,
      String.raw`\(\beta=-\alpha_1+2\alpha_2+\alpha_3\)。`, [
        "设 \(\beta=x_1\alpha_1+x_2\alpha_2+x_3\alpha_3\)，把四个坐标写成含 3 个未知数的方程组。",
        "对增广矩阵做初等行变换，化到阶梯形后求得唯一解 \(x_1=-1,\ x_2=2,\ x_3=1\)。",
        "代回四个坐标检查：\(-\alpha_1+2\alpha_2+\alpha_3=(4,5,14,-3)\)。"
      ], "列向量作系数、β 放最后一列。", null, "10 分", "中等"),
    q("ha-p1", "algebra", "第一章", "exam", examLabel, "证明题", ["ha-1-7"], "向量积的循环等式",
      String.raw`设 \(a,b,c\) 为两两不共线的向量。证明：\(a+b+c=0\) 当且仅当 \(a\times b=b\times c=c\times a\)。`,
      "用叉积的分配律和“叉积为 0 ⇔ 共线”。", [
        "充分性：若 a+b+c=0，则 c=−a−b。于是 b×c=b×(−a−b)=a×b，c×a=(−a−b)×a=a×b。",
        "必要性：若三个叉积相等为 d。则 \((a+b+c)\times a=b\times a+c\times a=−d+d=0\)，所以和向量与 a 共线。",
        "同理 \((a+b+c)\times b=a\times b+c\times b=d−d=0\)，和向量与 b 共线。",
        "一个向量同时与不共线的 a、b 共线，只能是零向量，所以 a+b+c=0。"
      ], "把循环等式整理成同一个叉积。", null, "10 分", "较难"),
    q("ha-p2", "algebra", "第三章", "exam", examLabel, "证明题", ["ha-3-6", "ha-5-1"], "非齐次解向量的仿射组合",
      String.raw`已知某五元非齐次线性方程组的导出组秩为 2，且 \(\gamma_1,\gamma_2,\gamma_3,\gamma_4\) 是它的四个线性无关解向量。证明：(1) \(\gamma_2-\gamma_1,\gamma_3-\gamma_1,\gamma_4-\gamma_1\) 线性无关；(2) 任一解 \(\gamma\) 都可写成 \(\sum k_i\gamma_i\)，且 \(\sum k_i=1\)。`,
      "利用齐次解空间维数 3，以及非齐次解之差属于齐次解空间。", [
        "导出组是 5 元齐次方程组，解空间维数为 \(5-2=3\)。",
        "任意两个非齐次解之差是对应齐次方程的解，因此三个差向量都在齐次解空间中。",
        "若 \(\sum_{j=2}^4 c_j(\gamma_j-\gamma_1)=0\)，展开为 γ₂、γ₃、γ₄ 和 γ₁ 的线性组合；由四个 γ 线性无关可推出系数全为 0。",
        "三个差向量线性无关，且解空间维数也是 3，所以它们构成齐次解空间的一组基。",
        "任一解 γ 与 γ₁ 之差可写成三个差向量的线性组合，移项即得到 γ 为四个 γᵢ 的组合，且四个系数之和为 1。"
      ], "先判断齐次解空间维数，再证差向量构成基。", null, "10 分", "较难"),
    q("ha-p3", "algebra", "第五章", "exam", examLabel, "证明题", ["ha-3-4", "ha-5-1"], "两向量组并组的秩不等式",
      String.raw`设向量组 (I) 的秩为 \(r_1\)，向量组 (II) 的秩为 \(r_2\)，两组并成 (III) 后的秩为 \(r_3\)。证明：\(\max\{r_1,r_2\}\le r_3\le r_1+r_2\)。`,
      "用生成子空间的包含关系与维数。", [
        "并组的生成空间包含原来两组各自的生成空间，所以维数不小于其中任何一个，即 \(r_3\ge\max\{r_1,r_2\}\)。",
        "从第一组取一个极大无关组，从第二组也取一个极大无关组，两个极大组合在一起至多有 \(r_1+r_2\) 个向量。",
        "并组中所有向量都能由这至多 \(r_1+r_2\) 个向量线性表示，所以并组的秩不超过 \(r_1+r_2\)。"
      ], "秩是生成空间维数。", null, "10 分", "中等"),
    q("ha-p4", "algebra", "第二章", "exam", examLabel, "证明题", ["ha-2-5"], "行和递变的 n 阶行列式",
      String.raw`证明：当 \(n\ge6\) 时，\(\begin{vmatrix}1&2&3&4&\cdots&n-1&n\\1&1&2&3&\cdots&n-2&n-1\\1&x&1&2&\cdots&n-3&n-2\\\vdots&\vdots&\vdots&\vdots&&\vdots&\vdots\\1&x&x&x&\cdots&1&2\\1&x&x&x&\cdots&x&1\end{vmatrix}=(-1)^{n+1}x^{n-2}\)。`,
      String.raw`\((-1)^{n+1}x^{n-2}\)。`, [
        "从最后一行开始，依次用相邻行作差，把上半部大量元素化成 0。",
        "得到一个新的阶梯形行列式后，沿含零最多的列展开；行列式符号由所在行、列决定。",
        "继续从右向左做列差，可化为一个主对角线上只有 1、−x、x−1 等少量元素的三角形行列式。",
        "整理符号与剩余对角线乘积，得 \((-1)^{n+1}x^{n-2}\)。考场至少写出前两步变换、展开依据和最终指数。"
      ], "本题证明重点写清行列变换方向与展开位置。", null, "10 分", "较难"),
    q("ha-t1", "algebra", "第一章", "transfer", "A 卷配套迁移题", "计算题", ["ha-1-1"], "同起点向量与共线",
      String.raw`判断点 \(A(1,2,3),B(2,4,6),C(3,6,9)\) 是否共线。`,
      "共线。", [
        String.raw`\(\overrightarrow{AB}=(1,2,3),\ \overrightarrow{AC}=(2,4,6)\)。`,
        String.raw`\(\overrightarrow{AC}=2\overrightarrow{AB}\)，所以三点共线。`
      ], "只比较同起点向量。", null, "", "基础"),
    q("ha-t2", "algebra", "第二章", "transfer", "A 卷配套迁移题", "计算题", ["ha-2-7"], "用克拉默法则解方程",
      String.raw`用克拉默法则解 \(\begin{cases}2x+y=5\\x-y=1\end{cases}\)。`,
      "x=2，y=1。", [
        String.raw`系数行列式 \(D=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=-3\ne0\)。`,
        "分别把常数列替换第 1、2 列，得 D₁=−6，D₂=−3。",
        String.raw`所以 \(x=D_1/D=2,\ y=D_2/D=1\)。`
      ], "系数行列式先判非零。", null, "", "基础"),
    q("ha-t3", "algebra", "第三章", "transfer", "A 卷配套迁移题", "计算题", ["ha-3-1", "ha-5-3"], "含参数方程组的解",
      String.raw`讨论方程组 \(\begin{cases}x+y=2\\x+\lambda y=\mu\end{cases}\) 的解。`,
      "λ=1 且 μ=2 时无穷多解；λ=1 且 μ≠2 时无解；λ≠1 时有唯一解。", [
        String.raw`系数行列式为 \(\lambda-1\)。`,
        String.raw`若 \(\lambda\ne1\)，系数行列式非零，有唯一解。`,
        String.raw`若 \(\lambda=1\)，两方程左边相同：μ=2 时无穷多解，μ≠2 时无解。`
      ], "参数题按行列式是否为 0 分类。", null, "", "中等")
  ];

  window.REVIEW_DATA.questions = questions;
})();

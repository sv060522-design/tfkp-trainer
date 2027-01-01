// Original conditions and analytical review: January 2027. All prior task IDs retained.
window.TFKP_EXTRA_TASKS=[...(window.TFKP_EXTRA_TASKS||[]), ...[
  {
    "id": "oral-2007-2008-n2",
    "variantId": "oral-2007-2008-n2",
    "variant": "2",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "2",
    "title": "Устная экзаменационная задача №2 · Комплексная производная",
    "topic": "Голоморфные и гармонические функции",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 2 · с. 1",
    "sourcePage": 1,
    "bookPage": 2,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Указать точки, в которых функция $f(z)=x^2\\cdot y^2$  $(z=x+iy)$ дифференцируема и вычислить в них $f'(z)$.",
    "statementPretty": "Указать точки, в которых функция $f(z)=x^2\\cdot y^2$  $(z=x+iy)$ дифференцируема и вычислить в них $f'(z)$.",
    "method": "Комплексная производная",
    "answer": "Обе координатные оси, $f'=0$.",
    "solution": "Для вещественно дифференцируемой функции условия (5.4) имеют вид $u_x=v_y,\\ u_y=-v_x$, при этом (5.5) даёт $f^\\prime=u_x+iv_x$.\n**Решение**\nЗапишем $f=u+iv$. Здесь $u(x,y)=x^2y^2$, $v(x,y)=0$. Обе функции являются многочленами, поэтому вещественная дифференцируемость есть в каждой точке.\n$$\nu_x=2xy^2,\\quad u_y=2x^2y,\\quad v_x=v_y=0.\n$$\nСледовательно, по (5.4) необходимо и достаточно, чтобы\n$$\n\\begin{cases}2xy^2=0,\\\\2x^2y=0\\end{cases}\n\\quad\\Longleftrightarrow\\quad xy=0\n\\quad\\Longleftrightarrow\\quad x=0 \\text{или} y=0.\n$$\n\nВ любой из этих точек по (5.5)\n$$ f'(z)=2xy^2+i\\cdot0=0.$$\nНи одна открытая окрестность точки осей не содержится в их объединении. Поэтому функция нигде не регулярна.\n\n**Ответ**\nНа вещественной и мнимой осях, включая начало координат, $f'(z)=0$. В остальных точках производной нет.\n\n**Проверка по определению**\nПусть $h=a+ib$. Если $y=0$, то при $h\\ne0$\n$$\n\\left|\\frac{f(z+h)-f(z)}h\\right|=\\frac{(x+a)^2b^2}{|h|}\n\\le (|x|+|h|)^2|h|\\longrightarrow0.\n$$\nПри $x=0$ аналогично получаем оценку $(|y|+|h|)^2|h|$. Вне осей при $h=t$ и $h=it$, $t\\in\\mathbb R$, пределы равны соответственно $2xy^2$ и $-2ix^2y$. Они различны, так как оба отличны от нуля, а один из них чисто мнимый.",
    "algorithm": [
      "Разделить вещественную и мнимую части",
      "Проверить гладкость и обе пары уравнений",
      "Проверить предел разностного отношения на осях"
    ],
    "hints": [
      "Проверить гладкость и обе пары уравнений",
      "Проверить предел разностного отношения на осях"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "2",
    "primaryTopic": "Голоморфные и гармонические функции",
    "topics": [
      "Голоморфные и гармонические функции"
    ],
    "subtopics": [
      "условия Коши–Римана"
    ],
    "difficulty": 1,
    "idea": "Разделить вещественную и мнимую части",
    "prerequisites": [
      "условия Коши–Римана"
    ],
    "methodRefs": [
      "cr"
    ],
    "shortSolution": "Разделить вещественную и мнимую части. Проверить гладкость и обе пары уравнений. Проверить предел разностного отношения на осях. Ответ: Обе координатные оси, $f'=0$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "200591bd68114211ba3154628c177de7ad1b0ad0f9b9cc79abb5beda77a19a81",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены частные производные и достаточность гладкости",
          "предел вдоль двух направлений вне осей различен"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены частные производные и достаточность гладкости; предел вдоль двух направлений вне осей различен. Решение прочитано и проверено.",
      "statementSha256": "7d4cc17cfe5058fc2860f26ce47964c14c6c019788ecbdbb78c02a0603a3f70c",
      "answerSha256": "bf8541e8657baa0ab75491061447c2c6e17b6e4e1fadd2d31249057ee8eb46c0",
      "solutionSha256": "ddba99e2cdbcb631978baafbf226cb926941f97620d3182b37ac27eea895880c"
    }
  },
  {
    "id": "oral-2007-2008-n4",
    "variantId": "oral-2007-2008-n4",
    "variant": "4",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "4",
    "title": "Устная экзаменационная задача №4 · Восстановление по вещественной части",
    "topic": "Голоморфные и гармонические функции",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 4 · с. 2",
    "sourcePage": 2,
    "bookPage": 3,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти, если это возможно, регулярную в $\\mathbb C$ функцию $f(z)$, для которой $f(0)=0$, причём\n$$\n\\text{а)} \\operatorname{Re} f=x^2-y^2+2xy ;\\qquad\n\\text{б)} \\operatorname{Re} f=x^2+y^2-2xy\\,.\n$$",
    "statementPretty": "Найти, если это возможно, регулярную в $\\mathbb C$ функцию $f(z)$, для которой $f(0)=0$, причём\n$$\n\\text{а)} \\operatorname{Re} f=x^2-y^2+2xy ;\\qquad\n\\text{б)} \\operatorname{Re} f=x^2+y^2-2xy\\,.\n$$",
    "method": "Восстановление по вещественной части",
    "answer": "а) $(1-i)z^2$; б) нет решений.",
    "solution": "Для вещественно дифференцируемой функции условия (5.4) имеют вид $u_x=v_y,\\ u_y=-v_x$, при этом (5.5) даёт $f^\\prime=u_x+iv_x$.\n**а) Найдём мнимую часть**\nПусть $f=u+iv$. Так как $f$ регулярна, (5.4) выполняется при всех $x,y$. Имеем\n$$\nv_y=u_x=2x+2y,\\qquad v_x=-u_y=2y-2x.\n$$\nИнтегрируя первое равенство по $y$ при фиксированном $x$, получаем\n$$\nv=2xy+y^2+\\varphi(x),\\qquad 2y+\\varphi'(x)=2y-2x.\n$$\nОтсюда $\\varphi'(x)=-2x$, то есть $\\varphi(x)=-x^2+C$, $C\\in\\mathbb R$. Условие $v(0,0)=0$ даёт $C=0$. Соберём вещественную и мнимую части:\n$$\nf=(x^2-y^2)+2xy+i\\bigl(2xy-(x^2-y^2)\\bigr)\n=(1-i)(x^2-y^2+2ixy)=(1-i)z^2.\n$$\nЭто многочлен, поэтому он действительно регулярен во всей плоскости.\n\n**б) Проверим совместность уравнений**\nТеперь $u=(x-y)^2$. По (5.4)\n$$\nv_y=2x-2y,\\qquad v_x=2x-2y.\n$$\nИз первого равенства $v=2xy-y^2+\\psi(x)$. Из второго $2y+\\psi'(x)=2x-2y$, откуда $\\psi'(x)=2x-4y$. При одном и том же $x$ правая часть меняется с $y$. Противоречие.\n\n**Ответ и независимая проверка**\n**а)** $f(z)=(1-i)z^2$. Действительно, $f(0)=0$ и\n$\\operatorname{Re}((1-i)z^2)=\\operatorname{Re}z^2+\\operatorname{Im}z^2=x^2-y^2+2xy$.\n\n**б)** Решений нет. Вещественная часть регулярной функции гармонична, а здесь $\\Delta u=u_{xx}+u_{yy}=2+2=4\\ne0$.",
    "algorithm": [
      "Проверить гармоничность обеих вещественных частей",
      "Интегрировать уравнения Коши–Римана",
      "Определить константу по f(0)=0"
    ],
    "hints": [
      "Интегрировать уравнения Коши–Римана",
      "Определить константу по f(0)=0"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "4",
    "primaryTopic": "Голоморфные и гармонические функции",
    "topics": [
      "Голоморфные и гармонические функции"
    ],
    "subtopics": [
      "гармоническая сопряжённая"
    ],
    "difficulty": 2,
    "idea": "Проверить гармоничность обеих вещественных частей",
    "prerequisites": [
      "гармоническая сопряжённая"
    ],
    "methodRefs": [
      "cr"
    ],
    "shortSolution": "Проверить гармоничность обеих вещественных частей. Интегрировать уравнения Коши–Римана. Определить константу по f(0)=0. Ответ: а) $(1-i)z^2$; б) нет решений.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "fcb6c00468f597b8450ebe4c4b099129096e9248d8f422bbf2ab6be8d9394ee6",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены раскрытие (1−i)z² и нормировка",
          "лапласиан второй части равен 4"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены раскрытие (1−i)z² и нормировка; лапласиан второй части равен 4. Решение прочитано и проверено.",
      "statementSha256": "a55f6501f3da1035195f0901c08197acf6d3dfa38381b648c62e8e725520a71e",
      "answerSha256": "d38ac1d8a012f6c6fc1177c780eeae5f507d55d4e441e2db5689411c76615463",
      "solutionSha256": "74a7c4da2b3c3b8bc9f750642b54e1eccde7853a4ed6cae8336606ee18f49d66"
    }
  },
  {
    "id": "oral-2007-2008-n6",
    "variantId": "oral-2007-2008-n6",
    "variant": "6",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "6",
    "title": "Устная экзаменационная задача №6 · Функциональное уравнение",
    "topic": "Голоморфные и гармонические функции",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 6 · с. 3",
    "sourcePage": 3,
    "bookPage": 4,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Доказать, что функциональное уравнение\n$$\nf(z)=f(2z)\n$$\nне имеет решений, регулярных в точке $z=0$ и отличных от тождественной постоянной.",
    "statementPretty": "Доказать, что функциональное уравнение\n$$\nf(z)=f(2z)\n$$\nне имеет решений, регулярных в точке $z=0$ и отличных от тождественной постоянной.",
    "method": "Функциональное уравнение",
    "answer": "Только константы.",
    "solution": "**Теорема 10.5 (единственности) (Хасанов, с. 83–84)**\nПусть функция $f$ голоморфна в области $D\\subset\\mathbb C$ и существует последовательность $\\{z_n\\}\\subset D$, $n\\in\\mathbb N$, различных точек, имеющая пределом точку $a\\in D$, причём $f(z_n)=0$ для всех $n\\in\\mathbb N$. Тогда $f\\equiv0$ в области $D$.\n\n**1. Построим последовательность внутри круга**\nРегулярность в нуле означает, что функция регулярна в некотором круге $B_r(0)$. Уменьшим $r$, если нужно, чтобы уравнение выполнялось при $|z|<r/2$. Зафиксируем $w$ так, чтобы $0<|w|<r$.\n\nЕсли подставлять $2w,4w,\\ldots$, то мы выйдем из круга. Вместо этого положим $z=w/2$. Получим $f(w/2)=f(w)$. Затем подставим $z=w/4$ и продолжим:\n$$\nf(w)=f\\left(\\frac w2\\right)=f\\left(\\frac w{2^2}\\right)=\\ldots\n=f\\left(\\frac w{2^n}\\right).\n$$\n\n**2. Применим теорему к разности**\nРассмотрим функцию $F(z)=f(z)-f(w)$ в $D=B_r(0)$. Она регулярна как разность регулярной функции и постоянной. Точки $z_n=w/2^n$ различны, поскольку $w\\ne0$ и их модули строго убывают. При этом\n$$\nF(z_n)=0,\\qquad z_n\\to0,\\qquad 0\\in D.\n$$\nПо теореме 10.5 имеем $F\\equiv0$. Значит, $f(z)=f(w)$ во всём круге, в частности $f(w)=f(0)$. Если решение регулярно в большей области, содержащей нуль, та же теорема для $f-f(0)$ распространяет равенство на всю эту область.\n\n**Ответ**\nВсе решения, регулярные в нуле, имеют вид $f(z)\\equiv C$, $C\\in\\mathbb C$, в окрестности нуля. Любая такая постоянная удовлетворяет уравнению.\n\n**Проверка без теоремы единственности**\nДля каждого $w$ в круге можно сразу перейти к пределу в равенстве $f(w)=f(w/2^n)$. Из непрерывности в нуле следует $f(w)=f(0)$. Если уравнение задано на всей плоскости, эта проверка работает для любого $w\\in\\mathbb C$.",
    "algorithm": [
      "Подставить z=w/2, а не увеличивать аргумент",
      "Построить последовательность w/2ⁿ",
      "Применить теорему единственности или непрерывность"
    ],
    "hints": [
      "Построить последовательность w/2ⁿ",
      "Применить теорему единственности или непрерывность"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "6",
    "primaryTopic": "Голоморфные и гармонические функции",
    "topics": [
      "Голоморфные и гармонические функции"
    ],
    "subtopics": [
      "теорема единственности"
    ],
    "difficulty": 2,
    "idea": "Подставить z=w/2, а не увеличивать аргумент",
    "prerequisites": [
      "теорема единственности"
    ],
    "methodRefs": [
      "identity"
    ],
    "shortSolution": "Подставить z=w/2, а не увеличивать аргумент. Построить последовательность w/2ⁿ. Применить теорему единственности или непрерывность. Ответ: Только константы.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "b7a05b33fee6e0f4af39eb27acaead07f601dc2a46bf5d7bbe840403cc98dd8e",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены итерация в круге и предел",
          "независимый переход по непрерывности"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены итерация в круге и предел; независимый переход по непрерывности. Решение прочитано и проверено.",
      "statementSha256": "7b5afc04e5c8b59be9f66e9ded36fe2d350884ee6a88174a9441a802eb6a6563",
      "answerSha256": "0f8b01ec62acd9d2c8ecdaddbf54fefe03f3b542b87e230a3e0a670f0eeb7812",
      "solutionSha256": "edd646d59953493e5c20c95ec352df3a4e5fd14894dcec5d9df325058c9fa76d"
    }
  },
  {
    "id": "oral-2007-2008-n8",
    "variantId": "oral-2007-2008-n8",
    "variant": "8",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "8",
    "title": "Устная экзаменационная задача №8 · Произведение двух целых функций",
    "topic": "Ряды Лорана и Тейлора",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 8 · с. 4",
    "sourcePage": 4,
    "bookPage": 7,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Выписать все возможные разложения функции\n$$ f(z)=e^z\\cdot\\cos z $$\nв ряд Лорана по степеням $z$. Указать границы полученных колец сходимости.",
    "statementPretty": "Выписать все возможные разложения функции\n$$ f(z)=e^z\\cdot\\cos z $$\nв ряд Лорана по степеням $z$. Указать границы полученных колец сходимости.",
    "method": "Произведение двух целых функций",
    "answer": "$\\sum_{n\\ge0}2^{n/2}\\cos(n\\pi/4)z^n/n!$, вся плоскость.",
    "solution": "**Где искать разложения**\nЭкспонента и косинус целые. Их произведение голоморфно на всей плоскости, в том числе в центре. В теореме 11.2 в теоретическом блоке берём $a=0$, $r=0$, $R=\\infty$. При $n<0$ подынтегральная функция $f(\\zeta)\\zeta^{-n-1}$ целая, поэтому все такие коэффициенты равны нулю.\n\n**Как сразу собрать одинаковые степени**\nЗапишем косинус через экспоненты и внесём $e^z$ под общий знак суммы:\n$$\n e^z\\frac{e^{iz}+e^{-iz}}2\n =\\frac{e^{(1+i)z}+e^{(1-i)z}}2\n =\\sum_{n=0}^{\\infty}\\frac{(1+i)^n+(1-i)^n}{2n!}z^n.\n$$\nОба ряда абсолютно сходятся при любом $z$. По формуле Муавра\n$$\n (1\\pm i)^n=2^{n/2}e^{\\pm i\\pi n/4},\\qquad\n \\frac{(1+i)^n+(1-i)^n}{2}=2^{n/2}\\cos\\frac{\\pi n}{4}.\n$$\n\n**Ответ**\n$$\n \\boxed{f(z)=\\sum_{n=0}^\\infty \\frac{2^{n/2}\\cos(\\pi n/4)}{n!}z^n}\n \\qquad 0<|z|<\\infty .\n$$\nЕдинственное максимальное кольцо имеет границы $0$ и $\\infty$. Ряд сходится и при $z=0$, где его сумма равна $1$. Коэффициенты при $z^{4k+2}$ равны нулю.\n\n**Проверка без формулы Эйлера**\nДифференцируя исходную функцию, получаем $f'=e^z(\\cos z-\\sin z)$, $f''=-2e^z\\sin z$, т.е. $f''=2f'-2f$. Тогда числа $b_n=f^{(n)}(0)$ удовлетворяют\n$$\n b_0=b_1=1,\\qquad b_{n+2}=2b_{n+1}-2b_n.\n$$\nУ найденных $b_n=2^{n/2}\\cos(n\\pi/4)$ те же начальные значения и та же рекурсия по формуле суммы косинусов. Первые члены равны $1+z-z^3/3-z^4/6$.",
    "algorithm": [
      "Представить косинус через экспоненты",
      "Объединить одинаковые степени",
      "Определить радиус и проверить рекурсию"
    ],
    "hints": [
      "Объединить одинаковые степени",
      "Определить радиус и проверить рекурсию"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "8",
    "primaryTopic": "Ряды Лорана и Тейлора",
    "topics": [
      "Ряды Лорана и Тейлора"
    ],
    "subtopics": [
      "ряд Тейлора целой функции"
    ],
    "difficulty": 2,
    "idea": "Представить косинус через экспоненты",
    "prerequisites": [
      "ряд Тейлора целой функции"
    ],
    "methodRefs": [
      "laurent",
      "complex"
    ],
    "shortSolution": "Представить косинус через экспоненты. Объединить одинаковые степени. Определить радиус и проверить рекурсию. Ответ: $\\sum_{n\\ge0}2^{n/2}\\cos(n\\pi/4)z^n/n!$, вся плоскость.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "36f8956e9fb1927202fde9d937e1b8667585d535df1f168f7cef897e4734da26",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены формула Муавра и радиус",
          "рекурсия f″=2f′−2f воспроизводит коэффициенты"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены формула Муавра и радиус; рекурсия f″=2f′−2f воспроизводит коэффициенты. Решение прочитано и проверено. Численная проверка ряда: максимальная нормированная погрешность 3.570340037884335e-16.",
      "statementSha256": "94818fb4952588fe5a6666123031893268a8d37e923026b7d318bf1b27a8e22d",
      "answerSha256": "7c97f75d212562ce0b152a1046ec4909741f7e36fc145d010918625e448022e7",
      "solutionSha256": "9d61b94e6f8f18a2627f4f422d3c1070cd235ada934a02314d854ac6ec06578e"
    },
    "laurentAudit": {
      "maxRelativeError": 3.570340037884335e-16,
      "checks": 3,
      "method": "direct comparison of finite series and analytic expression (40–81 terms)"
    }
  },
  {
    "id": "oral-2007-2008-n10",
    "figureCaption": "Граница |w|=1 разделяет внутреннее и внешнее кольца; в точке w=0 особенность.",
    "variantId": "oral-2007-2008-n10",
    "variant": "10",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "10",
    "title": "Устная экзаменационная задача №10 · Два кольца с центром в единице",
    "topic": "Ряды Лорана и Тейлора",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 10 · с. 5",
    "sourcePage": 5,
    "bookPage": 8,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Выписать все возможные разложения функции\n$$ f(z)=\\sin z+\\operatorname{ch}\\frac1{z-1}+\\frac1z $$\nв ряд Лорана по степеням $(z-1)$. Указать границы полученных колец сходимости.",
    "statementPretty": "Выписать все возможные разложения функции\n$$ f(z)=\\sin z+\\operatorname{ch}\\frac1{z-1}+\\frac1z $$\nв ряд Лорана по степеням $(z-1)$. Указать границы полученных колец сходимости.",
    "method": "Два кольца с центром в единице",
    "answer": "$w=z-1$. К рядам синуса и гиперболического косинуса добавить $\\sum_{n\\ge0}(-w)^n$ при $0<|w|<1$ и $\\sum_{n\\ge1}(-1)^{n-1}w^{-n}$ при $|w|>1$.",
    "solution": "**Разделим слагаемые**\n\nПоложим $w=z-1$. В точке $w=-1$ имеется простой полюс $1/(1+w)$, в $w=0$ существенная особенность $\\operatorname{ch}(1/w)$. Остальные слагаемые в каждой из этих точек регулярны. Теорема 11.2 применима в обоих кольцах, разделённых окружностью $|w|=1$.\n\nОбозначим $a_n=\\sin(1+n\\pi/2)/n!$. По производным синуса и чётности гиперболического косинуса при $w\\ne0$\n$$\n \\sin(1+w)=\\sum_{n=0}^\\infty a_n w^n,\\qquad\n \\operatorname{ch}(1/w)=1+\\sum_{k=1}^\\infty\\frac{w^{-2k}}{(2k)!}.\n$$\n\n**Ответ в первом кольце**\nПри $0<|w|<1$ отношение геометрической прогрессии равно $-w$. Подставим $1/(1+w)=\\sum_{n=0}^\\infty(-1)^nw^n$ и объединим коэффициенты:\n$$\n f=2+\\sin1+\\sum_{n=1}^\\infty(a_n+(-1)^n)w^n+\n \\sum_{k=1}^\\infty\\frac{w^{-2k}}{(2k)!}.\n$$\n\n**Ответ во втором кольце**\nПри $1<|w|<\\infty$ вынесем $1/w$. Тогда $1/(1+w)=\\sum_{n=1}^\\infty(-1)^{n-1}w^{-n}$. В чётных отрицательных степенях возникает минус:\n$$\n f=1+\\sin1+\\sum_{n=1}^\\infty a_nw^n+\n \\sum_{k=1}^\\infty\\left[w^{1-2k}+\\left(\\frac1{(2k)!}-1\\right)w^{-2k}\\right].\n$$\n\n**Проверка**\nПосле вычитания синуса и гиперболического косинуса умножим остаток на $1+w$. Для частичных сумм получим $1-(-w)^{N+1}$ внутри и $1-(-1/w)^N$ снаружи. Оба предела равны $1$ в своих кольцах. На $|w|=1$ члены геометрического ряда не стремятся к нулю.",
    "algorithm": [
      "Перенести центр в w=z−1",
      "Разложить синус и гиперболический косинус",
      "Разложить 1/(1+w) по обе стороны |w|=1"
    ],
    "hints": [
      "Разложить синус и гиперболический косинус",
      "Разложить 1/(1+w) по обе стороны |w|=1"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "10",
    "primaryTopic": "Ряды Лорана и Тейлора",
    "topics": [
      "Ряды Лорана и Тейлора"
    ],
    "subtopics": [
      "кольца сходимости"
    ],
    "difficulty": 3,
    "idea": "Перенести центр в w=z−1",
    "prerequisites": [
      "кольца сходимости"
    ],
    "methodRefs": [
      "laurent",
      "singularities"
    ],
    "shortSolution": "Перенести центр в w=z−1. Разложить синус и гиперболический косинус. Разложить 1/(1+w) по обе стороны |w|=1. Ответ: $w=z-1$. К рядам синуса и гиперболического косинуса добавить $\\sum_{n\\ge0}(-w)^n$ при $0<|w|<1$ и $\\sum_{n\\ge1}(-1)^{n-1}w^{-n}$ при $|w|>1$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "860ce87703e8f2557ccdbd31ffdb96f25c207c5a89b021dd8ab8f1bb1a0763ec",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены два семейства степеней и кольца",
          "умножение геометрического остатка на 1+w"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены два семейства степеней и кольца; умножение геометрического остатка на 1+w. Решение прочитано и проверено. Численная проверка ряда: максимальная нормированная погрешность 9.992007221626409e-16.",
      "statementSha256": "bd45b4417d2d51e1046f982935f08e6cc433036ab72091589bc65100983811ef",
      "answerSha256": "643084547c69b6275fad9544dc85e95f74cfa7c0e33ffce836af0c06645132b2",
      "solutionSha256": "2fe50c45b8f28935b56171eddc50bf980d8d2d2409a4e0a2f95bb77d37953acc"
    },
    "laurentAudit": {
      "maxRelativeError": 9.992007221626409e-16,
      "checks": 4,
      "method": "direct comparison of finite series and analytic expression (40–81 terms)"
    }
  },
  {
    "id": "oral-2007-2008-n12",
    "variantId": "oral-2007-2008-n12",
    "variant": "12",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "12",
    "title": "Устная экзаменационная задача №12 · Полюс в показателе экспоненты",
    "topic": "Особые точки",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 12 · с. 6",
    "sourcePage": 6,
    "bookPage": 9,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти и исследовать все особые точки функции\n$$f(z)=\\frac{e^{\\operatorname{tg} 2z}}{\\operatorname{ctg} 4z}.$$",
    "statementPretty": "Найти и исследовать все особые точки функции\n$$f(z)=\\frac{e^{\\operatorname{tg} 2z}}{\\operatorname{ctg} 4z}.$$",
    "method": "Полюс в показателе экспоненты",
    "answer": "При $k\\in\\mathbb Z$ простые полюсы $\\pi/8+\\pi k/4$, существенные $\\pi/4+\\pi k/2$, устранимые $\\pi k/2$. Бесконечность неизолированная.",
    "solution": "**1. Отделим нули знаменателя от его полюсов**\nВсюду, где исходная запись имеет смысл, $f=e^{\\operatorname{tg} 2z}\\operatorname{tg}4z$. Для $k\\in\\mathbb Z$ имеем\n$$\n \\cos4z=0\\iff z=b_k=\\frac\\pi8+\\frac{\\pi k}4,\\qquad\n \\sin4z=0\\iff z=\\frac{\\pi k}4.\n$$\nВ $b_k$ производная косинуса $-4\\sin4b_k\\ne0$, а $\\cos2b_k\\ne0$. Числитель $e^{\\operatorname{tg}2z}\\sin4z$ голоморфен и отличен от нуля. По следствию 12.3 это простые полюсы.\n\nВ точках $\\pi k/2$ имеем $\\operatorname{tg}2z=0$ и $\\operatorname{tg}4z=0$. После замены $1/\\operatorname{ctg}4z$ на $\\operatorname{tg}4z$ получаем голоморфное продолжение со значением нуль. Для исходной записи это устранимые точки.\n\n**2. Что происходит с оставшимися точками**\nПусть $a_k=\\pi/4+\\pi k/2$. Тогда $\\cos2a_k=0$, $(\\cos2z)'|_{a_k}\\ne0$. На проколотом круге малого радиуса других особенностей нет. Для вещественного $t\\to0$\n$$\n f(a_k+t)=e^{-\\operatorname{ctg}2t}\\operatorname{tg}4t,\\quad \\operatorname{ctg}2t=\\frac1{2t}+O(t),\\quad \\operatorname{tg}4t\\sim4t.\n$$\nПри $t_n=1/n$ получаем $(4/n)e^{-n/2+O(1/n)}(1+o(1))\\to0$.\nПри $s_n=-1/n$ получаем $-(4/n)e^{n/2+O(1/n)}(1+o(1))\\to-\\infty$.\nПоэтому ни конечного, ни бесконечного предела нет.\n\n**Ответ**\n$b_k$ — простые полюсы, $a_k$ — существенно особые точки, $\\pi k/2$ — устранимые точки исходной дроби. В бесконечности особенность неизолированная, так как $|b_k|\\to\\infty$.\n\n**Проверка**\nПоложим $u=\\operatorname{tg}2z$. Тогда $f=2ue^u/(1-u^2)$. Значения $u=\\pm1$ дают простые полюсы, $u=0$ даёт нуль. Вблизи $a_k$ координата $v=1/u$ имеет простой нуль, и $f=2ve^{1/v}/(v^2-1)$. Множитель с простым нулём не может удалить бесконечную главную часть экспоненты, иначе после деления остался бы максимум полюс. См. следствие 12.4 в теоретическом блоке.",
    "algorithm": [
      "Заменить 1/ctg(4z) на tg(4z)",
      "Различить нули и полюсы тригонометрических функций",
      "У полюсов показателя проверить пределы с двух сторон"
    ],
    "hints": [
      "Различить нули и полюсы тригонометрических функций",
      "У полюсов показателя проверить пределы с двух сторон"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "12",
    "primaryTopic": "Особые точки",
    "topics": [
      "Особые точки"
    ],
    "subtopics": [
      "существенные особые точки"
    ],
    "difficulty": 3,
    "idea": "Заменить 1/ctg(4z) на tg(4z)",
    "prerequisites": [
      "существенные особые точки"
    ],
    "methodRefs": [
      "singularities"
    ],
    "shortSolution": "Заменить 1/ctg(4z) на tg(4z). Различить нули и полюсы тригонометрических функций. У полюсов показателя проверить пределы с двух сторон. Ответ: При $k\\in\\mathbb Z$ простые полюсы $\\pi/8+\\pi k/4$, существенные $\\pi/4+\\pi k/2$, устранимые $\\pi k/2$. Бесконечность неизолированная.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "d9ce3b5939d97989f07d4a6650d5c747d3f73f5bb88b46d6585f6bd965f3a9a0",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены полюсы tg(4z), устранимые нули и существенность",
          "рациональное выражение через tg(2z)"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены полюсы tg(4z), устранимые нули и существенность; рациональное выражение через tg(2z). Решение прочитано и проверено.",
      "statementSha256": "42d9a54ad2d44e3eaff39cef5b38768edfb8c6809759b8ce78da34cabd71003a",
      "answerSha256": "60fddeba6e403d7a350d208b427099b20e71b7e87f3fad7359f64caa07e4342d",
      "solutionSha256": "8f4798bc102b0a302c3e36fb063e91facfb753918c04ca3f5816ecbf8adc489e"
    }
  },
  {
    "id": "oral-2007-2008-n14",
    "variantId": "oral-2007-2008-n14",
    "variant": "14",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "14",
    "title": "Устная экзаменационная задача №14 · Совпадающие нули двух множителей",
    "topic": "Особые точки",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 14 · с. 7",
    "sourcePage": 7,
    "bookPage": 10,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти и исследовать все особые точки функции\n$$\n f(z)=\\frac{4z^2+1}{(e^{\\pi/z}-1)(e^{2\\pi z}+1)}.\n$$",
    "statementPretty": "Найти и исследовать все особые точки функции\n$$\n f(z)=\\frac{4z^2+1}{(e^{\\pi/z}-1)(e^{2\\pi z}+1)}.\n$$",
    "method": "Совпадающие нули двух множителей",
    "answer": "Простые полюсы $-i/(2k)$ и $i(2m+1)/2$, $k,m\\in\\mathbb Z$, $k\\ne0$. Нуль и бесконечность неизолированные.",
    "solution": "**1. Перечислим все нули при $z\\ne0$**\nОбозначим множители знаменателя через $A,B$, числитель через $P$. Решаем отдельно\n$$\n\\begin{aligned}\n A(z)=0&\\iff \\pi/z=2\\pi ik\\iff z=-i/(2k),\\quad k\\in\\mathbb Z\\setminus\\{0\\},\\\\\n B(z)=0&\\iff 2\\pi z=(2m+1)\\pi i\\iff z=i(2m+1)/2,\\quad m\\in\\mathbb Z.\n\\end{aligned}\n$$\nВ первом семействе $A'(z)=-\\pi e^{\\pi/z}/z^2\\ne0$, во втором $B'(z)=2\\pi e^{2\\pi z}\\ne0$. Все нули каждого множителя простые.\n\n**2. Сравним порядки**\nУ первого семейства $|z|\\le1/2$, у второго $|z|\\ge1/2$. Равенство возможно только при $z=\\pm i/2$. Обе точки подходят обоим семействам.\n$$\n P(z)=4(z-i/2)(z+i/2),\\qquad P'(\\pm i/2)=\\pm4i\\ne0.\n$$\nВ общих точках знаменатель имеет порядок $2$, числитель порядок $1$. По следствию 12.3 остаётся полюс порядка $2-1=1$. В остальных точках знаменатель имеет порядок $1$, числитель отличен от нуля. Там тоже простые полюсы.\n\n**Ответ**\nПростые полюсы образуют объединение двух найденных семейств без повторений. Точка $0$ неизолированная, поскольку $-i/(2k)\\to0$ при $k\\to+\\infty$. Бесконечность также неизолированная, поскольку $|i(2m+1)/2|\\to\\infty$. Других особых точек нет.\n\n**Проверка на пересечении**\nПусть $a=\\pm i/2$. Для проверки, что после сокращения остался именно простой полюс, вычислим\n$$\n \\lim_{z\\to a}(z-a)f(z)=\n \\lim_{z\\to a}\\frac{P(z)/(z-a)}{[A(z)/(z-a)][B(z)/(z-a)]}\n =\\frac{8a}{4\\pi(-2\\pi)}=-\\frac a{\\pi^2}\\ne0 .\n$$\nЗдесь $e^{\\pi/a}=1$, $e^{2\\pi a}=-1$, $a^2=-1/4$. Конечный ненулевой предел подтверждает порядок в обеих точках.",
    "algorithm": [
      "Решить отдельно два экспоненциальных уравнения",
      "Сравнить семейства в точках ±i/2",
      "Проверить порядки и накопление"
    ],
    "hints": [
      "Сравнить семейства в точках ±i/2",
      "Проверить порядки и накопление"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "14",
    "primaryTopic": "Особые точки",
    "topics": [
      "Особые точки"
    ],
    "subtopics": [
      "порядки совпадающих нулей"
    ],
    "difficulty": 3,
    "idea": "Решить отдельно два экспоненциальных уравнения",
    "prerequisites": [
      "порядки совпадающих нулей"
    ],
    "methodRefs": [
      "singularities"
    ],
    "shortSolution": "Решить отдельно два экспоненциальных уравнения. Сравнить семейства в точках ±i/2. Проверить порядки и накопление. Ответ: Простые полюсы $-i/(2k)$ и $i(2m+1)/2$, $k,m\\in\\mathbb Z$, $k\\ne0$. Нуль и бесконечность неизолированные.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "ef863123f640ed01faaec0fc7edeb24654ce8b7f8f65037c4c9c402f58c25444",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены простота нулей и пересечение семейств",
          "ненулевой предел (z−a)f(z) в ±i/2"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены простота нулей и пересечение семейств; ненулевой предел (z−a)f(z) в ±i/2. Решение прочитано и проверено.",
      "statementSha256": "ab7f9b111646f9ef1452173afa5ae6d66f2bb6950ca906f3704f1cd4b2371896",
      "answerSha256": "397d9766ba978aad34ee12a40fa26a6266d3f40aaafc5416459f35a8b5879e30",
      "solutionSha256": "0d19a73c79a3c1c330fdae745917d9f5340ee7cdd3d9abbd3326937f113c3679"
    }
  },
  {
    "id": "oral-2007-2008-n16",
    "variantId": "oral-2007-2008-n16",
    "variant": "16",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "16",
    "title": "Устная экзаменационная задача №16 · Два полюса второго порядка",
    "topic": "Контурные интегралы и вычеты",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 16 · с. 8",
    "sourcePage": 8,
    "bookPage": 12,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти вычеты во всех изолированных особых точках в $\\mathbb{C}$ функции\n$$\n f(z)=\\frac{\\operatorname{sh} z}{(z^2+1)^2}.\n$$",
    "statementPretty": "Найти вычеты во всех изолированных особых точках в $\\mathbb{C}$ функции\n$$\n f(z)=\\frac{\\operatorname{sh} z}{(z^2+1)^2}.\n$$",
    "method": "Два полюса второго порядка",
    "answer": "В обеих точках $\\pm i$ вычет $(\\sin1-\\cos1)/4$.",
    "solution": "**1. Установим порядки**\nРавенство $(z^2+1)^2=(z-i)^2(z+i)^2$ даёт две точки $a=\\pm i$. При этом $\\operatorname{sh}(\\pm i)=\\pm i\\sin1\\ne0$. Оба полюса второго порядка. В условии указана именно конечная плоскость.\n\n**2. Вычислим один раз для обоих знаков**\nВ окрестности $a$ функция $p(z)=(z-a)^2 f(z)=\\operatorname{sh} z/(z+a)^2$ голоморфна, так как $2a\\ne0$. По следствию 13.1 и формуле в теоретическом блоке\n$$\n\\begin{aligned}\n\\operatorname{res}_a f&=\\left.\\left(\\frac{\\operatorname{sh} z}{(z+a)^2}\\right)'\\right|_{z=a}\n=\\frac{\\operatorname{ch} a}{(2a)^2}-\\frac{2\\operatorname{sh} a}{(2a)^3}\\\\\n&=-\\frac{\\operatorname{ch} a}4+\\frac{\\operatorname{sh} a}{4a}.\n\\end{aligned}\n$$\nВ последней строке использованы $a^2=-1$, $a^3=-a$. В обоих случаях $\\operatorname{ch} a=\\cos1$, а $\\operatorname{sh} a/a=\\sin1$.\n\n**Ответ**\n$$\n \\boxed{\\operatorname{res}_i f=\\operatorname{res}_{-i}f=\\frac{\\sin1-\\cos1}{4}}.\n$$\n\n**Независимая проверка через разложение**\nПоложим $z=i+t$. Тогда\n$$\n\\operatorname{sh}(i+t)=i\\sin1+t\\cos1+O(t^2),\\qquad\n\\frac1{(2i+t)^2}=-\\frac14(1+it+O(t^2)).\n$$\nПеремножая и деля на $t^2$, получаем\n$$\n f(i+t)=-\\frac{i\\sin1}{4t^2}+\\frac{\\sin1-\\cos1}{4t}+O(1).\n$$\nПоскольку $f$ нечётна, $f(-i+t)=-f(i-t)$. Коэффициент при $1/t$ сохраняет знак, а при $1/t^2$ меняет. Поэтому вычеты действительно равны.",
    "algorithm": [
      "Разложить знаменатель на два квадрата",
      "Дифференцировать регулярный множитель в полюсе",
      "Проверить коэффициент 1/(z−a) рядом Лорана"
    ],
    "hints": [
      "Дифференцировать регулярный множитель в полюсе",
      "Проверить коэффициент 1/(z−a) рядом Лорана"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "16",
    "primaryTopic": "Контурные интегралы и вычеты",
    "topics": [
      "Контурные интегралы и вычеты"
    ],
    "subtopics": [
      "вычеты второго порядка"
    ],
    "difficulty": 2,
    "idea": "Разложить знаменатель на два квадрата",
    "prerequisites": [
      "вычеты второго порядка"
    ],
    "methodRefs": [
      "residues"
    ],
    "shortSolution": "Разложить знаменатель на два квадрата. Дифференцировать регулярный множитель в полюсе. Проверить коэффициент 1/(z−a) рядом Лорана. Ответ: В обеих точках $\\pm i$ вычет $(\\sin1-\\cos1)/4$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "406750fc3c741b61b8b4fe67c759d7cde9bd768c5eeecf4f0d6cb5f81a3668a8",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены производная регулярного множителя",
          "независимое разложение около i и нечётность"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены производная регулярного множителя; независимое разложение около i и нечётность. Решение прочитано и проверено.",
      "statementSha256": "7683aa3c003a0281da7767e2d4ca82b6b33c2ee01ae3a6c5b47f50bd96d2dfd2",
      "answerSha256": "689c9799c94ab5d86cd65c750fe588bd3bc7812c7d0eaeb48769a3cde573ca13",
      "solutionSha256": "84d68f042c453a0ab3a98836664b0fe05308e819ff91299b2fc2d4bdfadf4009"
    }
  },
  {
    "id": "oral-2007-2008-n24",
    "variantId": "oral-2007-2008-n24",
    "variant": "24",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "24",
    "title": "Устная экзаменационная задача №24 · Косинус со сдвигом",
    "topic": "Интегралы по вещественной оси",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 24 · с. 12",
    "sourcePage": 12,
    "bookPage": 17,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Вычислить интеграл\n$$\n I=\\int_{-\\infty}^{+\\infty}\\frac{x\\cos(2-x)}{4x^2+1}\\,dx.\n$$",
    "statementPretty": "Вычислить интеграл\n$$\n I=\\int_{-\\infty}^{+\\infty}\\frac{x\\cos(2-x)}{4x^2+1}\\,dx.\n$$",
    "method": "Косинус со сдвигом",
    "answer": "$\\pi\\sin2/(4\\sqrt e)$.",
    "solution": "**Общий интеграл**\nПри $b,t>0$ положим $g(z)=z/(z^2+b^2)$ и $J=\\int_{\\mathbb R}g(x)e^{itx}\\,dx$. На каждом хвосте $g(x)$ монотонно стремится к нулю, первообразная экспоненты ограничена. По признаку Дирихле оба хвоста сходятся отдельно. Поэтому замена $x=-s$ допустима и даёт\n$$\n \\int_{\\mathbb R}g(x)e^{-itx}\\,dx=\\int_{\\mathbb R}g(-s)e^{its}\\,ds=-J .\n$$\nОтсюда интеграл с косинусом равен $(J-J)/2=0$, а с синусом $J/i$.\n\n**2. Замкнём сверху**\nПри $R>b$ обходим $[-R,R]$ слева направо и дугу $C_R$ от $R$ до $-R$. Внутри один простой полюс $ib$, на контуре особенностей нет. Для леммы Жордана проверяем\n$$\n M(R)\\le\\frac R{R^2-b^2}\\to0 .\n$$\n\nПо теореме 13.1 после перехода к пределу\n$$\n J=2\\pi i\\left.\\frac{ze^{itz}}{z+ib}\\right|_{z=ib}=\\pi i e^{-bt},\\qquad\n \\int_{\\mathbb R}\\frac{x\\sin(tx)}{x^2+b^2}\\,dx=\\pi e^{-bt}.\n$$\n**Подстановка**\nТеперь $\\cos(2-x)=\\cos2\\cos x+\\sin2\\sin x$. Первое слагаемое после умножения на $x/(4x^2+1)$ нечётно и имеет сходящиеся хвосты. Во втором слагаемом знак положительный. Выносим $1/4$ и используем общий расчёт с $b=1/2$, $t=1$. Единственный верхний полюс равен $i/2$, множитель экспоненты там равен $e^{-1/2}$.\n$$\n \\boxed{I=\\frac{\\sin2}4\\int_{\\mathbb R}\\frac{x\\sin x}{x^2+1/4}\\,dx\n =\\frac{\\pi\\sin2}{4\\sqrt e}} .\n$$\n\n**Проверка № 22 и 24 вещественным методом**\nПри $x>0$ прямое интегрирование экспоненты даёт\n$$\n \\int_0^\\infty e^{-xs}\\cos(bs)\\,ds=\\frac{x}{x^2+b^2}.\n$$\nВставим множитель $e^{-\\varepsilon x}$, $\\varepsilon>0$, в интеграл по $x>0$ с синусом. После подстановки этой формулы изменение порядка допустимо, поскольку $\\int_0^\\infty e^{-\\varepsilon x}|\\sin(tx)|\\,dx/x<\\infty$. Интегрируя сначала по $x$, получаем\n$$\n \\int_0^\\infty e^{-\\varepsilon x}\\frac{x\\sin(tx)}{x^2+b^2}\\,dx\n =\\int_0^\\infty \\frac{t\\cos(bs)}{(s+\\varepsilon)^2+t^2}\\,ds .\n$$\nСлева при $\\varepsilon\\downarrow0$ переход допустим по равномерной оценке хвоста Дирихле $2/(tR)$ при $R>b$, справа по мажоранте $t/(s^2+t^2)$. Для прямой численной проверки удобно вместо осциллирующего интеграла использовать его исходные полупериоды. Результаты приведены в журнале выпуска 04.\n\n**Проверка знака**\nДля точной проверки последнего косинусного интеграла можно применить формулу обращения Фурье к $e^{-t|s|}$, у которой образ $2t/(t^2+x^2)$ получается прямым интегрированием. Обе функции интегрируемы, поэтому правая часть в пределе равна $\\pi e^{-bt}/2$. Удвоение даёт найденный результат для всей оси.",
    "algorithm": [
      "Раскрыть cos(2−x) и использовать чётность",
      "Замкнуть экспоненту в верхней полуплоскости",
      "Вычислить вычет и проверить знак"
    ],
    "hints": [
      "Замкнуть экспоненту в верхней полуплоскости",
      "Вычислить вычет и проверить знак"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": null,
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "24",
    "primaryTopic": "Интегралы по вещественной оси",
    "topics": [
      "Интегралы по вещественной оси",
      "Контурные интегралы и вычеты"
    ],
    "subtopics": [
      "интегралы по вещественной оси"
    ],
    "difficulty": 3,
    "idea": "Раскрыть cos(2−x) и использовать чётность",
    "prerequisites": [
      "интегралы по вещественной оси"
    ],
    "methodRefs": [
      "residues",
      "jordan"
    ],
    "shortSolution": "Раскрыть cos(2−x) и использовать чётность. Замкнуть экспоненту в верхней полуплоскости. Вычислить вычет и проверить знак. Ответ: $\\pi\\sin2/(4\\sqrt e)$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "b68f49acbe8d346cec17643aaf1a7f4ac3f6d86872e286596fcfc3678b642350",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены вычет в i/2 и множитель 1/4",
          "нечётность и преобразование Фурье подтверждают знак и величину"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены вычет в i/2 и множитель 1/4; нечётность и преобразование Фурье подтверждают знак и величину. Решение прочитано и проверено.",
      "statementSha256": "959280962927adc17339b05d6a826ebd1ae04561afb02c052729e8996674a06c",
      "answerSha256": "bb8cf6d12b460eb4f4d7d5a4cdc90a6979f9b2575da2ca0637b572acc2bdcf05",
      "solutionSha256": "bd5a3890d2fb540b3ae5b6ac57225b2b511b10c298868817c4bafd340e74b501"
    }
  },
  {
    "id": "oral-2007-2008-n26",
    "variantId": "oral-2007-2008-n26",
    "variant": "26",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "26",
    "title": "Устная экзаменационная задача №26 · Кубический корень на луче",
    "topic": "Интегралы с алгебраической ветвью",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 26 · с. 13",
    "sourcePage": 13,
    "bookPage": 18,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Вычислить с помощью теории вычетов интеграл\n$$\n I=\\int_0^\\infty\\frac{\\sqrt[3]x}{(x+1)^2}\\,dx .\n$$",
    "statementPretty": "Вычислить с помощью теории вычетов интеграл\n$$\n I=\\int_0^\\infty\\frac{\\sqrt[3]x}{(x+1)^2}\\,dx .\n$$",
    "method": "Кубический корень на луче",
    "answer": "$2\\pi/(3\\sqrt3)$.",
    "solution": "**1. Зададим ветвь**\nВ плоскости с разрезом по $[0,+\\infty)$ выберем $0<\\arg z<2\\pi$. Приращение на любой замкнутой кривой нулевое, поэтому по теореме 15.6 существует $g=\\sqrt[3]z$ с аргументом $\\arg z/3$. Тогда\n$$\n g_+(x)=\\sqrt[3]x,\\quad g_-(x)=e^{2\\pi i/3}\\sqrt[3]x.\n$$\n\n**2. Сложим берега**\nДля $F=g/(z+1)^2$ обходим сверху от $\\varepsilon$ до $R$, снизу обратно. Строго сначала отступаем от разреза на углы $\\delta$ и $2\\pi-\\delta$, затем устремляем $\\delta$ к нулю. Вклад малой дуги есть $O(\\varepsilon^{4/3})$, большой $O(R^{-2/3})$ по оценке длины на максимум модуля. Те же степени обеспечивают сходимость исходного интеграла.\n\nВнутри контура лишь двойной полюс $-1$. Из $g^3=z$ имеем $g'=g/(3z)$, поэтому $\\operatorname{res}_{-1}F=g'(-1)=-e^{i\\pi/3}/3$. По теореме 13.1\n$$\n (1-e^{2\\pi i/3})I=-\\frac{2\\pi i}3e^{i\\pi/3}.\n$$\nТак как $1-e^{2\\pi i/3}=-2i e^{i\\pi/3}\\sin(\\pi/3)$, получаем $\\boxed{I=2\\pi/(3\\sqrt3)}$.\n\n**Проверка на вещественной оси**\nИнтегрирование по частям даёт $I=\\frac13\\int_0^\\infty dx/(\\sqrt[3]{x^2}(1+x))$. При $x=t^3$ получаем $\\int_0^\\infty dt/(1+t^3)$. Первообразная\n$$\n \\frac16\\ln\\frac{(t+1)^2}{t^2-t+1}+\\frac1{\\sqrt3}\\arctan\\frac{2t-1}{\\sqrt3}\n$$\nдаёт $(\\pi/2+\\pi/6)/\\sqrt3$, что совпадает с ответом.",
    "algorithm": [
      "Выбрать ветвь с разрезом по положительному лучу",
      "Сложить берега и оценить обе дуги",
      "Вычислить двойной полюс, проверить вещественным интегралом"
    ],
    "hints": [
      "Сложить берега и оценить обе дуги",
      "Вычислить двойной полюс, проверить вещественным интегралом"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "26",
    "primaryTopic": "Интегралы с алгебраической ветвью",
    "topics": [
      "Интегралы с алгебраической ветвью",
      "Регулярные ветви и разрезы",
      "Контурные интегралы и вычеты"
    ],
    "subtopics": [
      "интегралы с алгебраической ветвью"
    ],
    "difficulty": 3,
    "idea": "Выбрать ветвь с разрезом по положительному лучу",
    "prerequisites": [
      "интегралы с алгебраической ветвью"
    ],
    "methodRefs": [
      "mellin",
      "residues",
      "branches"
    ],
    "shortSolution": "Выбрать ветвь с разрезом по положительному лучу. Сложить берега и оценить обе дуги. Вычислить двойной полюс, проверить вещественным интегралом. Ответ: $2\\pi/(3\\sqrt3)$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "53be1e00b9212fcefb0bc0300955f046fecfc993c42dbb9f5bc2acefec63d302",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены фазовый множитель и производная корня",
          "интегрирование по частям и x=t³ дают тот же результат"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены фазовый множитель и производная корня; интегрирование по частям и x=t³ дают тот же результат. Решение прочитано и проверено.",
      "statementSha256": "ac743661f3e852ef853c30d080f9eb483e93c64b9442f00993ba7cc60c0187ec",
      "answerSha256": "3a71a4cebc06dab7de485543b69da1dffdab4aa12ad22097f6feea69b310bb2b",
      "solutionSha256": "e507e74f48c59a3e5669406eab5214a31c61e61967e0e2d331e9bcc997b56d0e"
    }
  },
  {
    "id": "oral-2007-2008-n30",
    "variantId": "oral-2007-2008-n30",
    "variant": "30",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "30",
    "title": "Устная экзаменационная задача №30 · Две нормировки на разных сторонах разреза",
    "topic": "Регулярные ветви и разрезы",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 30 · с. 15",
    "sourcePage": 15,
    "bookPage": 21,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Объясните, почему в плоскости $\\mathbb{C}$ с разрезом по отрезку $[-1;1]$ можно выделить $g(z)$ — регулярную ветвь многозначной функции $\\sqrt{z^2-1}$ и $h(z)$ — регулярную ветвь многозначной функции $\\operatorname{Ln}\\left(\\frac{z+1}{z-1}\\right)$.\n\nСчитая, что $g(-2)=\\sqrt3$, $h(2)=\\ln3$, найти вычеты функции $\\dfrac{g(z)h(z)}{z^2+1}$ в точках $i$ и $-i$.",
    "statementPretty": "Объясните, почему в плоскости $\\mathbb{C}$ с разрезом по отрезку $[-1;1]$ можно выделить $g(z)$ — регулярную ветвь многозначной функции $\\sqrt{z^2-1}$ и $h(z)$ — регулярную ветвь многозначной функции $\\operatorname{Ln}\\left(\\frac{z+1}{z-1}\\right)$.\n\nСчитая, что $g(-2)=\\sqrt3$, $h(2)=\\ln3$, найти вычеты функции $\\dfrac{g(z)h(z)}{z^2+1}$ в точках $i$ и $-i$.",
    "method": "Две нормировки на разных сторонах разреза",
    "answer": "В $i$ вычет $i\\pi/(2\\sqrt2)$, в $-i$ противоположный.",
    "solution": "**1. Проверим критерии**\nВне разреза подкоренное выражение и аргумент логарифма голоморфны и не равны нулю. Индекс любой замкнутой кривой $\\gamma$ постоянен вдоль отрезка, не встречающего $\\gamma$. Поэтому $\\Delta_\\gamma\\arg(z+1)=\\Delta_\\gamma\\arg(z-1)=2\\pi k$. Для произведения получаем $4\\pi k$, для отношения нуль. По теоремам 15.6 и 15.4 обе ветви существуют.\n\n**2. Пройдём сверху к $i$**\nИз $-2$ векторы $z+1,z-1$ поворачиваются от $\\pi,\\pi$ до $\\pi/4,3\\pi/4$. Их суммарный поворот равен $-\\pi$. Аргумент корня меняется на $-\\pi/2$, так что $g(i)=-i\\sqrt2$.\n\nИз $2$ те же векторы поворачиваются от нуля до $\\pi/4,3\\pi/4$. Для частного получаем $-\\pi/2$, модуль равен единице. Значит, $h(i)=-i\\pi/2$. Снизу повороты противоположны, поэтому $g(-i)=i\\sqrt2$, $h(-i)=i\\pi/2$.\n\n**Ответ и проверка**\nОба полюса простые. Делим произведение $-\\pi/\\sqrt2$ на $2a$ при $a=\\pm i$:\n$$\n \\boxed{\\operatorname{res}_i F=\\frac{i\\pi}{2\\sqrt2},\\qquad \\operatorname{res}_{-i}F=-\\frac{i\\pi}{2\\sqrt2}} .\n$$\nПроверка знака без поворотов: на $x>1$ ветвь $g(x)<0$, так как при обходе сверху от $-2$ до $2$ оба вектора делают по пол-оборота. Тогда $g(z)=-z\\sqrt{1-1/z^2}$ при $|z|>1$ с корнем, близким к $1$. В пределе вдоль $z=it$, $t\\downarrow1$, получаем $-i\\sqrt2$. Частное в верхней полуплоскости имеет отрицательную мнимую часть и в $i$ равно $-i$.",
    "algorithm": [
      "Сравнить индексы относительно обоих концов разреза",
      "Продолжить аргументы от разных точек нормировки",
      "Найти значения в ±i и вычеты"
    ],
    "hints": [
      "Продолжить аргументы от разных точек нормировки",
      "Найти значения в ±i и вычеты"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "30",
    "primaryTopic": "Регулярные ветви и разрезы",
    "topics": [
      "Регулярные ветви и разрезы",
      "Контурные интегралы и вычеты"
    ],
    "subtopics": [
      "нормировка ветвей"
    ],
    "difficulty": 4,
    "idea": "Сравнить индексы относительно обоих концов разреза",
    "prerequisites": [
      "нормировка ветвей"
    ],
    "methodRefs": [
      "branches",
      "residues"
    ],
    "shortSolution": "Сравнить индексы относительно обоих концов разреза. Продолжить аргументы от разных точек нормировки. Найти значения в ±i и вычеты. Ответ: В $i$ вычет $i\\pi/(2\\sqrt2)$, в $-i$ противоположный.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "2f8a6dbaa89e132ee5833475d8648f5930f3b724a667f8d07d0a6c9eae46cd90",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены индекс и знаки ветвей",
          "независимая нормировка g(z)≈−z у бесконечности"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены индекс и знаки ветвей; независимая нормировка g(z)≈−z у бесконечности. Решение прочитано и проверено.",
      "statementSha256": "32f424aadc4ffeb7657db15a8790c8d8611e2928c9f52cd23d7ae0a0caaacef4",
      "answerSha256": "544376b07e813e570736317b741aa48bdd9af1c78142e52bce7338dcdc7d905a",
      "solutionSha256": "cd902ac942ac8a8fcfe8894f6cf2fcc8c9a6f17067885323e1162f848dbe232b"
    }
  },
  {
    "id": "oral-2007-2008-n34",
    "variantId": "oral-2007-2008-n34",
    "variant": "34",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "34",
    "title": "Устная экзаменационная задача №34 · Где ряд совпадает с заданной ветвью",
    "topic": "Ряды Лорана и Тейлора",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 34 · с. 17",
    "sourcePage": 17,
    "bookPage": 23,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Пусть $h(z)$ — регулярная ветвь многозначной функции $\\operatorname{Ln}\\left(\\frac{z-i}{z+i}\\right)$ в плоскости с разрезами по отрезкам $[i;1]$ и $[1;-i]$ такая, что $h(2i)=\\ln\\frac13$. Разложить функцию $h(z)$ в ряд Лорана по степеням $z$ в окрестности нуля. Нарисовать наибольшую область, в которой ряд Лорана сходится к функции $h(z)$.",
    "statementPretty": "Пусть $h(z)$ — регулярная ветвь многозначной функции $\\operatorname{Ln}\\left(\\frac{z-i}{z+i}\\right)$ в плоскости с разрезами по отрезкам $[i;1]$ и $[1;-i]$ такая, что $h(2i)=\\ln\\frac13$. Разложить функцию $h(z)$ в ряд Лорана по степеням $z$ в окрестности нуля. Нарисовать наибольшую область, в которой ряд Лорана сходится к функции $h(z)$.",
    "method": "Где ряд совпадает с заданной ветвью",
    "answer": "$i\\pi+2i\\sum_{k\\ge0}(-1)^kz^{2k+1}/(2k+1)$ при $|z|<1,\\ x+|y|<1$.",
    "solution": "**1. Найдём свободный член**\nВ $2i$ оба вектора имеют аргумент $\\pi/2$. Обходим $i$ слева к нулю. Аргумент $z-i$ возрастает до $3\\pi/2$, аргумент $z+i$ возвращается к $\\pi/2$. Модуль отношения равен единице, значит $h(0)=i\\pi$.\n\n**2. Разложим производную**\nВетвь регулярна в нуле, главной части нет. Вблизи нуля\n$$\n h'(z)=\\frac1{z-i}-\\frac1{z+i}=\\frac{2i}{1+z^2}\n =2i\\sum_{k=0}^\\infty(-1)^k z^{2k}.\n$$\nНа каждом $|z|\\le r<1$ сходимость равномерная по геометрической мажоранте, можно интегрировать почленно от $0$ до $z$. Получаем\n$$\n \\boxed{S(z)=i\\pi+2i\\sum_{k=0}^\\infty\\frac{(-1)^k z^{2k+1}}{2k+1}} .\n$$\nРадиус равен $1$, поскольку у производной полюсы в $\\pm i$. По теореме 11.2 это единственное разложение вблизи нуля.\n\n**3. Выделим нужную компоненту**\nВнутри круга вне разреза $S'=h'$. Разность постоянна на каждой компоненте. На закрашенной части она нулевая по значению в нуле. В остальных двух компонентах проверим её по пределу справа у вершины $1$.\n\nК $1$ снаружи разреза можно прийти от $2i$ через правую внешность круга, где аргумент отношения изменяется от $0$ до $-\\pi/2$. С обеих внешних сторон ломаной предел $h$ равен $-i\\pi/2$. Между тем $S(1)=i\\pi+2i\\arctan1=3i\\pi/2$ по продолжению вдоль оси. Поэтому в обоих сегментах $S-h=2\\pi i$.\n\n**Ответ и проверка**\nИскомая область $\\{|z|<1, x+|y|<1\\}$. Действительно, $e^{S(z)}=(z-i)/(z+i)$ по логарифмической производной и значению при $0$. Это проверяет ряд, а сравнение у $1$ различает ветви.",
    "algorithm": [
      "Определить h(0) обходом слева",
      "Разложить h′ и интегрировать почленно",
      "Сравнить константы на компонентах круга"
    ],
    "hints": [
      "Разложить h′ и интегрировать почленно",
      "Сравнить константы на компонентах круга"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "34",
    "primaryTopic": "Ряды Лорана и Тейлора",
    "topics": [
      "Ряды Лорана и Тейлора",
      "Регулярные ветви и разрезы"
    ],
    "subtopics": [
      "совпадение ряда с ветвью"
    ],
    "difficulty": 4,
    "idea": "Определить h(0) обходом слева",
    "prerequisites": [
      "совпадение ряда с ветвью"
    ],
    "methodRefs": [
      "laurent",
      "branches"
    ],
    "shortSolution": "Определить h(0) обходом слева. Разложить h′ и интегрировать почленно. Сравнить константы на компонентах круга. Ответ: $i\\pi+2i\\sum_{k\\ge0}(-1)^kz^{2k+1}/(2k+1)$ при $|z|<1,\\ x+|y|<1$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "cc302006b87d61b5e6024e12fb9a41cecccd4b825c3461b3db9537b7da93e29b",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены производная, радиус и h(0)=iπ",
          "сравнение у вершины 1 даёт сдвиг 2πi"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены производная, радиус и h(0)=iπ; сравнение у вершины 1 даёт сдвиг 2πi. Решение прочитано и проверено. Численная проверка ряда: максимальная нормированная погрешность 1.3176900013183683e-16.",
      "statementSha256": "271a752898c6e745ff6f41171ee0d567348c4dc8df5728e04155013e1ea20508",
      "answerSha256": "b2c7bc6b1549f363a687e11cc039cf7608dd3693ac30339470aa2b85b96add67",
      "solutionSha256": "d8df4be039dcae5b25765b062f69f4d68e8542eff642d39e75c5cec6cf31b02c"
    },
    "laurentAudit": {
      "maxRelativeError": 1.3176900013183683e-16,
      "checks": 4,
      "method": "direct comparison of finite series and analytic expression (40–81 terms)"
    }
  },
  {
    "id": "oral-2007-2008-n36",
    "figureCaption": "Нуль функции сравнения 5z в начале координат; не нуль исходного уравнения.",
    "variantId": "oral-2007-2008-n36",
    "variant": "36",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "36",
    "title": "Устная экзаменационная задача №36 · Число корней в круге",
    "topic": "Теорема Руше и число корней",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 36 · с. 18",
    "sourcePage": 18,
    "bookPage": 5,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти число корней уравнения\n$$z^4+5z+\\cos z=0$$\nв круге $\\{|z|<1\\}$.",
    "statementPretty": "Найти число корней уравнения\n$$z^4+5z+\\cos z=0$$\nв круге $\\{|z|<1\\}$.",
    "method": "Число корней в круге",
    "answer": "Один простой корень.",
    "solution": "**Теорема 16.3 (Руше) (Хасанов, с. 148–149)**\nПусть функции $f$ и $g$ голоморфны в замкнутой односвязной области $\\overline{D_\\gamma}\\subset\\mathbb C$ с простой кусочно-гладкой, положительно ориентированной границей $\\gamma$ и удовлетворяют неравенству\n$$\n |f(z)|>|g(z)|\\qquad \\forall z\\in\\gamma.\\tag{16.4}\n$$\nТогда функции $f$ и $h:=f+g$ имеют в области $D_\\gamma$ одинаковое число нулей с учётом их порядков.\n\n**Решение**\n\nПоложим $f(z)=5z$, $g(z)=z^4+\\cos z$. Обе функции целые. Круг односвязен, его граница $\\gamma$ есть простая гладкая окружность, которую обходим против часовой стрелки.\n\nНа $\\gamma$ имеем $|5z|=5$ и $|z^4|=1$. Оценим оставшееся слагаемое. При $z=x+iy$ имеем $|y|\\le1$, поэтому\n\n$$\n|\\cos z|=\\left|\\frac{e^{iz}+e^{-iz}}2\\right|\\le\n\\frac{e^{-y}+e^y}2=\\operatorname{ch}y\\le\\operatorname{ch}1<2.\n$$\nПоследнее неравенство следует из $e<3$ и $e^{-1}<1$. Итак, на всей окружности\n$$\n|g(z)|\\le 1+\\operatorname{ch}1<3<5=|f(z)|.\n$$\nПо теореме Руше число нулей равно числу нулей $5z$. Это один нуль первого порядка в начале координат у функции сравнения.\n\n**Ответ**\nРовно один простой корень. Само уравнение в нуле не выполняется.\n\n**Независимая проверка**\nНа вещественной оси $h(-1)=-4+\\cos1<0$, $h(0)=1>0$, поэтому есть корень в $(-1,0)$. Любой корень в круге удовлетворяет $5|z|\\le1+\\operatorname{ch}1<3$. В меньшем круге $|z|<3/5$ имеем $|\\sin z|\\le\\operatorname{ch}1<2$ по той же оценке экспонент, откуда\n$$\n|g'(z)|=|4z^3-\\sin z|<4(3/5)^3+2<3.\n$$\nДля двух разных корней $a,b$ отрезок $[a,b]$ лежит в меньшем круге. Интегрируя $g'$ по отрезку, получаем $5|a-b|=|g(a)-g(b)|\\le3|a-b|$, что невозможно. Кроме того, $|h'(a)|\\ge5-|g'(a)|>2$, так что корень простой.",
    "algorithm": [
      "Выделить доминирующий член 5z",
      "Оценить cos z через экспоненты",
      "Применить Руше и проверить простоту корня"
    ],
    "hints": [
      "Оценить cos z через экспоненты",
      "Применить Руше и проверить простоту корня"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "36",
    "primaryTopic": "Теорема Руше и число корней",
    "topics": [
      "Теорема Руше и число корней"
    ],
    "subtopics": [
      "оценка на единичной окружности"
    ],
    "difficulty": 2,
    "idea": "Выделить доминирующий член 5z",
    "prerequisites": [
      "оценка на единичной окружности"
    ],
    "methodRefs": [
      "rouche"
    ],
    "shortSolution": "Выделить доминирующий член 5z. Оценить cos z через экспоненты. Применить Руше и проверить простоту корня. Ответ: Один простой корень.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "4c2f03112a90a0246fa9d98cea498abe980679cd9887d43995be134c68511e21",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены 1+ch(1)<5",
          "существование вещественного корня и оценка производной исключают второй"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены 1+ch(1)<5; существование вещественного корня и оценка производной исключают второй. Решение прочитано и проверено.",
      "statementSha256": "0a9729cc6520238eb00849d5d28dbe17cf1db52257f5597d44ce00d5738abacf",
      "answerSha256": "4542d0a8df65a009f216fcb4bd36ba47366d7129943abc406dd469387e6edd0c",
      "solutionSha256": "6160e8bdf9005d7cfb084344df78c42225235722c2688cffe3fb8edc58dcf3b7"
    }
  },
  {
    "id": "oral-2007-2008-n39",
    "variantId": "oral-2007-2008-n39",
    "variant": "39",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "39",
    "title": "Устная экзаменационная задача №39 · Гипербола и горизонтальный луч",
    "topic": "Конформные отображения",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 39 · с. 20",
    "sourcePage": 20,
    "bookPage": 26,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти отображение, переводящее конформно область, изображённую на рисунке, на верхнюю полуплоскость.\n\nБерём правую сторону правой ветви $2(x^2-y^2)=1$, исключая луч $[1,+\\infty)$. Вершина $1/\\sqrt2$ лежит левее начала разреза. $x>0,\\ 2(x^2-y^2)>1$ с удалённым лучом $[1,\\infty)$.",
    "statementPretty": "Найти отображение, переводящее конформно область, изображённую на рисунке, на верхнюю полуплоскость.\n\nБерём правую сторону правой ветви $2(x^2-y^2)=1$, исключая луч $[1,+\\infty)$. Вершина $1/\\sqrt2$ лежит левее начала разреза. $x>0,\\ 2(x^2-y^2)>1$ с удалённым лучом $[1,\\infty)$.",
    "method": "Гипербола и горизонтальный луч",
    "answer": "$s=S(1-1/z^2)$, $w=((1+s)/(1-s))^2$.",
    "solution": "$S(v)$ — квадратный корень с аргументом от $0$ до $\\pi$ при $0<\\arg v<2\\pi$. $H$ — верхняя полуплоскость, $U$ — верхний единичный полукруг.\n**1. Выпрямим границу**\nПоскольку $x>0$, квадрат однолистен. Имеем $\\Re(z^2)=x^2-y^2>1/2$. Каждое $u$ с $\\Re u>1/2$ имеет ровно один корень с положительной вещественной частью. Луч переходит в $[1,+\\infty)$.\n\n**2. Превратим луч в радиус**\nПоложим $v=(u-1)/u$. Неравенство $|u-1|<|u|$ равносильно $\\Re u>1/2$. Обратная дробь $u=1/(1-v)$, а луч переходит в $[0,1)$. Поэтому $s=S(v)$ переводит оставшийся круг на $U$.\n\n**3. Раскроем полукруг**\nФункция $T(s)=(1+s)/(1-s)$ переводит $U$ в первый квадрант, поскольку\n$$\n \\Re T=\\frac{1-|s|^2}{|1-s|^2},\\qquad \\Im T=\\frac{2\\Im s}{|1-s|^2}.\n$$\nОбратная дробь $s=(T-1)/(T+1)$ даёт весь полукруг. Квадрат переводит квадрант на $H$.\n$$\n \\boxed{w=\\left(\\frac{1+S(1-1/z^2)}{1-S(1-1/z^2)}\\right)^2}.\n$$\n\n**Проверка**\nГипербола переходит на отрицательную полуось, два берега луча на интервалы $(0,1)$ и $(1,\\infty)$. Внутренняя точка $z=\\sqrt{2/3}$ даёт $v=-1/2$, $s=i/\\sqrt2$, поэтому $\\Im w>0$. Производные всех звеньев ненулевые внутри.",
    "algorithm": [
      "Возвести z в квадрат в правой полуплоскости",
      "Дробью перевести гиперболу в окружность, разрез в радиус",
      "Раскрыть разрез корнем и полукруг дробью с квадратом"
    ],
    "hints": [
      "Дробью перевести гиперболу в окружность, разрез в радиус",
      "Раскрыть разрез корнем и полукруг дробью с квадратом"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "39",
    "primaryTopic": "Конформные отображения",
    "topics": [
      "Конформные отображения"
    ],
    "subtopics": [
      "гипербола и разрез"
    ],
    "difficulty": 4,
    "idea": "Возвести z в квадрат в правой полуплоскости",
    "prerequisites": [
      "гипербола и разрез"
    ],
    "methodRefs": [
      "conformal",
      "branches"
    ],
    "shortSolution": "Возвести z в квадрат в правой полуплоскости. Дробью перевести гиперболу в окружность, разрез в радиус. Раскрыть разрез корнем и полукруг дробью с квадратом. Ответ: $s=S(1-1/z^2)$, $w=((1+s)/(1-s))^2$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "3dcfacfcb580511502217500c0fba8cf89f92e5eb291489368cd9622aebd6f34",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены области каждого звена, обратная дробь",
          "пробная внутренняя точка и образ границы"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены области каждого звена, обратная дробь; пробная внутренняя точка и образ границы. Решение прочитано и проверено.",
      "statementSha256": "40a0f38355df7bd51dda745cf45cf02a4058595daaa8a750be35253c9983314c",
      "answerSha256": "6a17c85d5606687dcc5886a78f0089d15cf3086257e9227baa60216b260d5808",
      "solutionSha256": "2e7e3790e90849475770b5710ddd3857a26abf9449008518723f9b515b29ae58"
    }
  },
  {
    "id": "oral-2007-2008-n41",
    "variantId": "oral-2007-2008-n41",
    "variant": "41",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "41",
    "title": "Устная экзаменационная задача №41 · Полоса с вертикальным разрезом",
    "topic": "Конформные отображения",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 41 · с. 21",
    "sourcePage": 21,
    "bookPage": 27,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти отображение, переводящее конформно область, изображённую на рисунке, на верхнюю полуплоскость.\n\nИсходная полоса $-\\pi<\\Im z<\\pi$ разрезана от $-\\pi i$ до $0$. $-\\pi<\\Im z<\\pi$ с разрезом $[-\\pi i,0]$.",
    "statementPretty": "Найти отображение, переводящее конформно область, изображённую на рисунке, на верхнюю полуплоскость.\n\nИсходная полоса $-\\pi<\\Im z<\\pi$ разрезана от $-\\pi i$ до $0$. $-\\pi<\\Im z<\\pi$ с разрезом $[-\\pi i,0]$.",
    "method": "Полоса с вертикальным разрезом",
    "answer": "$u=e^{z/2}$, $w=S(1+((u+i)/(u-i))^2)$.",
    "solution": "$S(v)$ — квадратный корень с аргументом от $0$ до $\\pi$ при $0<\\arg v<2\\pi$. $H$ — верхняя полуплоскость, $U$ — верхний единичный полукруг.\n**1. От полосы к полуплоскости**\nПусть $u=e^{z/2}$. Тогда $-\\pi/2<\\arg u<\\pi/2$, модуль меняется от $0$ до $\\infty$. Обратная функция $2(\\ln|u|+i\\arg u)$ однозначна. Разрез переходит в четверть окружности от $-i$ до $1$.\n\n**2. Выпрямим дугу**\nДробь $v=(u+i)/(u-i)$ даёт $\\Im v=2\\Re u/|u-i|^2>0$. Обратно, $u=i(v+1)/(v-1)$. На $|u|=1$ имеем $\\Re v=0$. Концы $-i,1$ переходят в $0,i$, а дуга в вертикальный отрезок между ними.\n\n**3. Раскроем разрез**\nКвадрат однолистен в $H$ и даёт плоскость без $[0,+\\infty)$. Дополнительно вырезанный отрезок переходит в $[-1,0]$. Сдвиг на $1$ объединённый разрез переводит в $[0,+\\infty)$. Значит,\n$$\n \\boxed{w=S\\left(1+\\left(\\frac{e^{z/2}+i}{e^{z/2}-i}\\right)^2\\right)} .\n$$\n\n**Проверка**\nДля произвольного $w\\in H$ точка $w^2-1$ не лежит на $[-1,+\\infty)$. Тогда $v=S(w^2-1)$ единственно и не попадает на $[0,i]$. Применяя обратную дробь и логарифм, получаем ровно одно допустимое $z$. Нули производных квадратов приходятся на границу, внутри конформность следует из теоремы 18.1.",
    "algorithm": [
      "Экспонентой перейти в правую полуплоскость",
      "Дробью выпрямить дугу в отрезок [0,i]",
      "Квадрат, сдвиг и регулярный корень раскрывают разрез"
    ],
    "hints": [
      "Дробью выпрямить дугу в отрезок [0,i]",
      "Квадрат, сдвиг и регулярный корень раскрывают разрез"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "41",
    "primaryTopic": "Конформные отображения",
    "topics": [
      "Конформные отображения"
    ],
    "subtopics": [
      "полоса с разрезом"
    ],
    "difficulty": 4,
    "idea": "Экспонентой перейти в правую полуплоскость",
    "prerequisites": [
      "полоса с разрезом"
    ],
    "methodRefs": [
      "conformal",
      "branches"
    ],
    "shortSolution": "Экспонентой перейти в правую полуплоскость. Дробью выпрямить дугу в отрезок [0,i]. Квадрат, сдвиг и регулярный корень раскрывают разрез. Ответ: $u=e^{z/2}$, $w=S(1+((u+i)/(u-i))^2)$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "3a189f078a964c07e85f74cdff2a1311a0028b36e2e97ebd201b651292d45639",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены образ четверти окружности и однолистность квадрата",
          "явная обратная цепочка"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены образ четверти окружности и однолистность квадрата; явная обратная цепочка. Решение прочитано и проверено.",
      "statementSha256": "a1113ed3eeb89c13c4a268db5240aeaf17b6e2864bd9fdd8185c66a86303e5d5",
      "answerSha256": "fc75b871cb1564afb2e9ce364456482ba797ab9a126e3f67968c0e1e16c7d4a9",
      "solutionSha256": "4087aa5c484bacf6ba1e4ae3a3141f3dd5ba79382c391b9aa505e506bee36c43"
    }
  },
  {
    "id": "oral-2007-2008-n43",
    "variantId": "oral-2007-2008-n43",
    "variant": "43",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "43",
    "title": "Устная экзаменационная задача №43 · Что меняет удаление диаметра",
    "topic": "Конформные отображения",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 43 · с. 22",
    "sourcePage": 22,
    "bookPage": 28,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти, если это возможно, конформные отображения указанных на рисунке открытых множеств друг на друга (т.е. каждое множество отобразить на два других). Если искомое отображение не существует, то объяснить почему.\n\n$A=U$, $B=\\mathbb D\\setminus(-1,1)$, $C=\\mathbb D$. Цветом отмечены открытые множества. По условию требуются взаимно однозначные конформные отображения. $A=\\{|z|<1,\\Im z>0\\},\\ B=\\{|z|<1,\\Im z\\ne0\\},\\ C=\\{|z|<1\\}$.",
    "statementPretty": "Найти, если это возможно, конформные отображения указанных на рисунке открытых множеств друг на друга (т.е. каждое множество отобразить на два других). Если искомое отображение не существует, то объяснить почему.\n\n$A=U$, $B=\\mathbb D\\setminus(-1,1)$, $C=\\mathbb D$. Цветом отмечены открытые множества. По условию требуются взаимно однозначные конформные отображения. $A=\\{|z|<1,\\Im z>0\\},\\ B=\\{|z|<1,\\Im z\\ne0\\},\\ C=\\{|z|<1\\}$.",
    "method": "Что меняет удаление диаметра",
    "answer": "Только A и C. $T=(1+z)/(1-z)$, $w=(T^2-i)/(T^2+i)$, обратно $p=\\sqrt{i(1+w)/(1-w)}$ в I квадранте, $z=(p-1)/(p+1)$.",
    "solution": "$U$ — верхний единичный полукруг, $\\mathbb D$ — единичный круг, $H$ — верхняя полуплоскость.\n**1. Исключим четыре направления**\nВ $B$ две компоненты, верхняя и нижняя. Любой путь от одной к другой должен иметь точку с нулевой мнимой частью. В $B$ таких точек нет. Множества $A,C$ выпуклы и потому связны. Непрерывный образ связного множества связен, значит $A\\to B$ и $C\\to B$ невозможны. Обратное конформное отображение непрерывно, поэтому $B\\to A$ и $B\\to C$ также невозможны.\n\n**2. Построим оставшиеся два отображения**\nПри $z\\in A$ имеем $T=(1+z)/(1-z)$ в первом квадранте. Действительно, числители вещественной и мнимой частей после приведения к знаменателю $|1-z|^2$ равны $1-|z|^2$ и $2\\Im z$. Поэтому $T^2\\in H$. Дробь Кейли переводит $H$ на круг:\n$$\n \\boxed{A\\to C:\\quad w=\\frac{T^2-i}{T^2+i}}.\n$$\nПри $w\\in C$ имеем $\\Im(i(1+w)/(1-w))=(1-|w|^2)/|1-w|^2>0$. Из двух корней берём лежащий в первом квадранте:\n$$\n \\boxed{C\\to A:\\quad z=\\frac{p-1}{p+1},\\qquad p=\\sqrt{i\\,\\frac{1+w}{1-w}}}.\n$$\n\n**Проверка**\nПодстановка первого равенства во второе даёт $p^2=T^2$. Поскольку $p,T$ находятся в первом квадранте, $p=T$, и исходное $z$ восстановлено. Производные дробей не обращаются в нуль, $T=0$ исключён. Проверены все шесть направлений.",
    "algorithm": [
      "Сначала сравнить число компонент связности",
      "Полукруг перенести дробью в квадрант",
      "Квадрат и преобразование Кейли, затем обратная цепь"
    ],
    "hints": [
      "Полукруг перенести дробью в квадрант",
      "Квадрат и преобразование Кейли, затем обратная цепь"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "43",
    "primaryTopic": "Конформные отображения",
    "topics": [
      "Конформные отображения"
    ],
    "subtopics": [
      "связность и невозможность отображения"
    ],
    "difficulty": 3,
    "idea": "Сначала сравнить число компонент связности",
    "prerequisites": [
      "связность и невозможность отображения"
    ],
    "methodRefs": [
      "conformal"
    ],
    "shortSolution": "Сначала сравнить число компонент связности. Полукруг перенести дробью в квадрант. Квадрат и преобразование Кейли, затем обратная цепь. Ответ: Только A и C. $T=(1+z)/(1-z)$, $w=(T^2-i)/(T^2+i)$, обратно $p=\\sqrt{i(1+w)/(1-w)}$ в I квадранте, $z=(p-1)/(p+1)$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "19ab6e823f31e2f4b96181cae0ebb10fbe9815329946ce6ef6928bb6701efee3",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены компоненты и непрерывность обратного",
          "подстановка обратной карты возвращает исходное z"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены компоненты и непрерывность обратного; подстановка обратной карты возвращает исходное z. Решение прочитано и проверено.",
      "statementSha256": "6c849952ccbcc85e608023437fc723071627ac4dc2d36f386232e8f3ce0fc512",
      "answerSha256": "c03ec5a28129c7e5239c61be4eada6097e20b2d9bca231e19c17d5d469c9aa20",
      "solutionSha256": "3c058f5a3185c3b5bdefef329f2992b65eff8234b68a6ac2568e5d2079b7eb7b"
    }
  },
  {
    "id": "oral-2007-2008-n45",
    "variantId": "oral-2007-2008-n45",
    "variant": "45",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "45",
    "title": "Устная экзаменационная задача №45 · Сфера, полуполоса и четверть круга",
    "topic": "Конформные отображения",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 45 · с. 23",
    "sourcePage": 23,
    "bookPage": 29,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти, если это возможно, конформные отображения указанных на рисунке открытых множеств друг на друга (т.е. каждое множество отобразить на два других). Если искомое отображение не существует, то объяснить почему.\n\n$A=\\widehat{\\mathbb C}$, $B=\\{x>0, 0<y<\\pi\\}$, $C=\\{|w|<1, \\Re w>0, \\Im w>0\\}$. $A=\\widehat{\\mathbb C}, B=\\{x>0,0<y<\\pi\\}, C=\\{|z|<1,x>0,y>0\\}$.",
    "statementPretty": "Найти, если это возможно, конформные отображения указанных на рисунке открытых множеств друг на друга (т.е. каждое множество отобразить на два других). Если искомое отображение не существует, то объяснить почему.\n\n$A=\\widehat{\\mathbb C}$, $B=\\{x>0, 0<y<\\pi\\}$, $C=\\{|w|<1, \\Re w>0, \\Im w>0\\}$. $A=\\widehat{\\mathbb C}, B=\\{x>0,0<y<\\pi\\}, C=\\{|z|<1,x>0,y>0\\}$.",
    "method": "Сфера, полуполоса и четверть круга",
    "answer": "Только B и C. $w=i e^{-z/2}$, $z=i\\pi-2\\log w$ с аргументом в I квадранте.",
    "solution": "**1. Какие пары невозможны**\nСфера компактна. Ни $B$, ни $C$ не компактны: в каждом есть последовательность, стремящаяся к нулю, который не принадлежит этому множеству. Непрерывный образ компакта компактен. Применяя это рассуждение также к обратному отображению, исключаем все четыре направления с участием $A$.\n\n**2. Полуполоса на четверть круга**\nНужно превратить $x>0$ в условие $0<|w|<1$, а интервал длины $\\pi$ в интервал аргументов длины $\\pi/2$. Берём\n$$\n \\boxed{w=i e^{-z/2}},\\qquad |w|=e^{-x/2},\\quad \\arg w=\\frac\\pi2-\\frac y2.\n$$\nМодуль однозначно определяет $x$, а аргумент в первом квадранте однозначно определяет $y$. Производная $-w/2$ нигде не равна нулю.\n\n**3. Обратное отображение**\nДля $0<\\arg w<\\pi/2$ имеем\n$$\n \\boxed{z=-2\\ln|w|+i(\\pi-2\\arg w)=i\\pi-2\\log w}.\n$$\nЗдесь логарифм регулярен в первом квадранте, производная равна $-2/w$.\n\n**Проверка по границе**\nПри $x=0$ получаем дугу единичной окружности. Луч $y=0$ переходит в мнимый радиус, $y=\\pi$ в вещественный. При $x\\to+\\infty$ оба сходятся к $0$. Подстановка обратной формулы даёт $ie^{-i\\pi/2}e^{\\log w}=w$.",
    "algorithm": [
      "Сравнить компактность сферы и открытых областей",
      "Экспонентой превратить полуполосу в сектор круга",
      "Восстановить z однозначным логарифмом"
    ],
    "hints": [
      "Экспонентой превратить полуполосу в сектор круга",
      "Восстановить z однозначным логарифмом"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "45",
    "primaryTopic": "Конформные отображения",
    "topics": [
      "Конформные отображения"
    ],
    "subtopics": [
      "компактность и полуполоса"
    ],
    "difficulty": 3,
    "idea": "Сравнить компактность сферы и открытых областей",
    "prerequisites": [
      "компактность и полуполоса"
    ],
    "methodRefs": [
      "conformal"
    ],
    "shortSolution": "Сравнить компактность сферы и открытых областей. Экспонентой превратить полуполосу в сектор круга. Восстановить z однозначным логарифмом. Ответ: Только B и C. $w=i e^{-z/2}$, $z=i\\pi-2\\log w$ с аргументом в I квадранте.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "8e8bc7433eb44bd0d0b1958595a46971a03d5e10f41454467095205f77798d71",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены компактность, модуль и аргумент",
          "обратная формула и образы границы"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены компактность, модуль и аргумент; обратная формула и образы границы. Решение прочитано и проверено.",
      "statementSha256": "da25ed13ee9c4ba0ae26d9ec1a5739f483c2f94647c1451aef2bd97924c796f8",
      "answerSha256": "9e2c8ced85686ad755805f5e1c585e7100ebaae6e07302f71e337caa5f95657c",
      "solutionSha256": "d30a66b83727097b4d4e83b464daf447a358e263b9bcfaac66b5d5c574429b89"
    }
  },
  {
    "id": "oral-2007-2008-n48",
    "variantId": "oral-2007-2008-n48",
    "variant": "48",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "48",
    "title": "Устная экзаменационная задача №48 · Нормировка производной в полукруге",
    "topic": "Конформные отображения",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 48 · с. 24",
    "sourcePage": 24,
    "bookPage": 30,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Найти функцию $w(z)$, конформно отображающую полукруг $\\{z:|z|<1, \\Im z>0\\}$ на круг $\\{w:|w|<1\\}$ и удовлетворяющую условиям $w(i/2)=0$, $\\arg w'(i/2)=0$.",
    "statementPretty": "Найти функцию $w(z)$, конформно отображающую полукруг $\\{z:|z|<1, \\Im z>0\\}$ на круг $\\{w:|w|<1\\}$ и удовлетворяющую условиям $w(i/2)=0$, $\\arg w'(i/2)=0$.",
    "method": "Нормировка производной в полукруге",
    "answer": "$F=((1+z)/(1-z))^2$, $a=i/2$, $b=F(a)$, $d=F'(a)$, $w=(i\\bar d/|d|)(F-b)/(F-\\bar b)$.",
    "solution": "$H$ — верхняя полуплоскость.\n**1. Образ отмеченной точки**\nПолукруг выпуклый, его граница содержит более одной точки. По теореме 18.3 достаточно предъявить одно нормированное отображение. Дробь $(1+z)/(1-z)$ переводит полукруг на первый квадрант, так как вещественная и мнимая части имеют знаки $1-|z|^2$ и $\\Im z$. Возводим в квадрат:\n$$\n F(z)=\\left(\\frac{1+z}{1-z}\\right)^2,\\quad a=i/2,\\quad\n b=F(a)=\\left(\\frac{3+4i}5\\right)^2=\\frac{-7+24i}{25}.\n$$\n\n**2. Переведём $b$ в нуль**\nДля $u\\in H$ расстояние до $b$ меньше расстояния до $\\bar b$. Поэтому $V=(F-b)/(F-\\bar b)$ переводит полукруг в круг и на весь круг по обратной дроби $F=(b-\\bar b V)/(1-V)$. При $a$ получаем\n$$\n V'(a)=\\frac{F'(a)}{2i\\Im b},\\qquad d=F'(a)=\\frac{4(1+a)}{(1-a)^3},\\quad |d|=\\frac{16}5.\n$$\n\n**Ответ**\nУмножим на коэффициент модуля $1$, устраняющий аргумент производной:\n$$\n \\boxed{w(z)=\\frac{i\\bar d}{|d|}\\,\\frac{F(z)-b}{F(z)-\\bar b}} .\n$$\n\n**Проверка**\n$w(a)=0$ и $w'(a)=|d|/(2\\Im b)=5/3>0$. Независимо проверим масштаб: формула $|F'(a)|=4|1+a|/|1-a|^3$ и $\\Im b=24/25$ дают обратную производную $2\\Im b/|d|=3/5$. На диаметре и дуге $F$ вещественна, откуда $|w|=1$ по пределу.",
    "algorithm": [
      "Перевести полукруг в верхнюю полуплоскость",
      "Дробью Кейли перенести образ i/2 в нуль",
      "Убрать аргумент производной вращением"
    ],
    "hints": [
      "Дробью Кейли перенести образ i/2 в нуль",
      "Убрать аргумент производной вращением"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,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",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "48",
    "primaryTopic": "Конформные отображения",
    "topics": [
      "Конформные отображения"
    ],
    "subtopics": [
      "нормировка конформного отображения"
    ],
    "difficulty": 4,
    "idea": "Перевести полукруг в верхнюю полуплоскость",
    "prerequisites": [
      "нормировка конформного отображения"
    ],
    "methodRefs": [
      "conformal"
    ],
    "shortSolution": "Перевести полукруг в верхнюю полуплоскость. Дробью Кейли перенести образ i/2 в нуль. Убрать аргумент производной вращением. Ответ: $F=((1+z)/(1-z))^2$, $a=i/2$, $b=F(a)$, $d=F'(a)$, $w=(i\\bar d/|d|)(F-b)/(F-\\bar b)$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "85f11d00817dc47a765076d773784fbe43d2edb062120141a6399dd95fe08896",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены b=(-7+24i)/25, |d|=16/5",
          "w′(i/2)=5/3>0 и модуль на границе"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены b=(-7+24i)/25, |d|=16/5; w′(i/2)=5/3>0 и модуль на границе. Решение прочитано и проверено.",
      "statementSha256": "d7f45496847b82ca0e3d13f683d0ea3ad4d3a51accc18a8e4480c533a3e28dc0",
      "answerSha256": "0f37642e1bbe95c86c6351316247abc069b0d92e21ef53dc05e5f04bdd5fb23e",
      "solutionSha256": "00e28e8e7f83f9da96f613ca113ddd7686fc228c675993bea293555160dadf86"
    }
  },
  {
    "id": "oral-2007-2008-n50",
    "variantId": "oral-2007-2008-n50",
    "variant": "50",
    "mode": "oral",
    "type": "oral",
    "year": "2007/2008",
    "semester": "устные",
    "taskNo": "50",
    "title": "Устная экзаменационная задача №50 · Данные Дирихле в нижнем полукруге",
    "topic": "Задача Дирихле",
    "sourceFile": "устные задачи.pdf",
    "sourceLabel": "МФТИ 2007/08 · № 50 · с. 25",
    "sourcePage": 25,
    "bookPage": 31,
    "tags": [
      "МФТИ",
      "устные задачи",
      "2027 · дополнение"
    ],
    "statement": "Решить общую задачу Дирихле в полукруге $G=\\{(x,y):x^2+y^2<1, y<0\\}$\n$$\n \\Delta u=0\\quad ((x,y)\\in G),\\qquad\n u|_{x\\in[-1,1],\\,y=0}=0,\\qquad u|_{x^2+y^2=1,\\,y<0}=1 .\n$$",
    "statementPretty": "Решить общую задачу Дирихле в полукруге $G=\\{(x,y):x^2+y^2<1, y<0\\}$\n$$\n \\Delta u=0\\quad ((x,y)\\in G),\\qquad\n u|_{x\\in[-1,1],\\,y=0}=0,\\qquad u|_{x^2+y^2=1,\\,y<0}=1 .\n$$",
    "method": "Данные Дирихле в нижнем полукруге",
    "answer": "$u=(2/\\pi)\\arctan(-2y/(1-x^2-y^2))$ в классе ограниченных решений. Непрерывного решения на замыкании нет.",
    "solution": "**1. Что означают данные в углах**\nВ концах диаметра односторонние граничные значения различны. Решения, непрерывного на всём замыкании, нет. Для общей задачи ищем ограниченное гармоническое решение с указанными пределами во всех точках непрерывности данных. На самих концах можно присвоить граничное значение $0$, не требуя там непрерывности.\n\n**2. Сведём к углу**\nПусть $p=(1+z)/(1-z)$. Тогда $\\Re p=(1-|z|^2)/|1-z|^2>0$, $\\Im p=2y/|1-z|^2<0$. Обратная дробь $z=(p-1)/(p+1)$ показывает, что образ есть весь четвёртый квадрант. На диаметре $\\arg p=0$, на дуге $\\arg p=-\\pi/2$. Функция $-2\\arg p/\\pi$ гармонична как мнимая часть регулярного логарифма с постоянным множителем. По теореме 18.2\n$$\n \\boxed{u(x,y)=-\\frac2\\pi\\arg\\frac{1+z}{1-z}\n =\\frac2\\pi\\arctan\\frac{-2y}{1-x^2-y^2}} .\n$$\n\n**3. Проверка и единственность**\nВнутри $0<u<1$. При подходе к внутренней точке диаметра дробь под арктангенсом стремится к нулю, на открытой дуге к $+\\infty$. В полярных координатах квадранта у линейной функции угла обе радиальные производные и вторая угловая производная равны нулю.\n\nПусть $v$ — разность двух ограниченных решений. Положим $B=\\ln(4/|1-z^2|)>0$. Она гармонична в $G$ и стремится к $+\\infty$ у обоих концов. Для каждого $\\varepsilon>0$ вырежем столь малые круги у концов, чтобы $|v|\\le\\varepsilon B$ на новых дугах. На прежней границе $v=0$. По теореме 17.3 для $\\pm v-\\varepsilon B$ получаем $|v|\\le\\varepsilon B$ в оставшейся области. В фиксированной точке устремляем $\\varepsilon$ к нулю. Значит, $v=0$.",
    "algorithm": [
      "Учесть разрыв данных на концах диаметра",
      "Перевести нижний полукруг в четвёртый квадрант",
      "Взять аргумент и доказать единственность в ограниченном классе"
    ],
    "hints": [
      "Перевести нижний полукруг в четвёртый квадрант",
      "Взять аргумент и доказать единственность в ограниченном классе"
    ],
    "status": "verified",
    "notes": "Факультет не указан.",
    "figurePng": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoYAAACqCAIAAAC/GRlKAAAhuUlEQVR4nO3deVxU5f4H8O/MwADDjuyLsqghoGwmKqnlmqZp7plbhqaWZmqm9bvaYptWaiaEJq5Xc8/UcsVwAVGBARVZZFWWAVmHbfbfH9zLJfZtOIfh8/7jvvQ5Z57zub2KD+fMOc/hqFQqAgAAAKZxmQ4AAAAARKhkAAAAlkAlAwAAsAIqGQAAgBVQyQAAAKyASgYAAGAFVDIAAAAroJIBAABYAZUMAADACqjkliorK2M6AgAAdBkyhVwik7XqI1pqiqIxnj17tmnTpuLiYmdn59TUVIFA8PXXXzs4ODCdCwAAWOrQnduH7oT3tbImooTcnDmDBi/yH96SD6KSm/LgwYOxY8du3bp17ty51SPHjh3z8fG5cuWKl5cXo9EAAICNlh85eC897eqHHxnrCYiorKpq1LYtt1OS985/p9nPcvDaicbI5XJfX99+/fr99ttvtcffeuut6OjomJgYXV1dprIBAAALnYi6O3N34OPPv3G1tqkZTBbl9t24/sDCxfOH+Df9cXyX3KjTp0/HxcXVnB/XWLhwYUJCwtGjRxlJBQAArLXxjzM+PXvV7mMi6mNlPcS598ZzZ5o9B0YlN+rs2bNE9MILL9QZd3d3J6JDhw4xkAkAANgqJT8vITfnBSub+pvcbe0yCp7fepLU9Ayo5IYpFIqLFy9yuVxHR8c6m2xsbLS1tSMiIuRyORPRAACAjc7HCYmot6Vl/U29zHoQ0Y1kVHKbpKWlFRYWmpuba2tr19nE4XCsrKyqqqpSUlIYyQYAACx0Nz2ViGyNTetvsjUxIaIHWc+angGV3LDs7Gwi0tJq+I50Pp9PREVFRZ2aCQAAWCy7uJiItHgNFCtfS4uIiirKm54BldwwsVhMRPVPkatVV3VJSUmnZgIAABYTS6qISJvHq79Ji8sjopLKyqZnQCU3TCqVEhGvoX+yNeOoZAAAqCGVy4mIx22gWHlcDhGVVFY0PQMquWE6OjpEpFQqG9yqUCia2AoAAN2QjpY2ESmVDTzppFCqiEiJh6DaxsTEhIgau6e6upL19PQ6MxIAALCZiUBARHKlov4mhVJJRHra/KZnQCU3rLqSqy9f11c9bm5u3pmRAACAzUz0BEQklTdQyVKFnIjMDQyangGV3DALCwsiKigoaHCxlby8PCJycXHp7FgAAMBWFoaGRJRfVlp/k6i0lIhcLBp4ZLk2VHLDLCws7O3tFQrF8+fP62wqLi6WSCSWlpbW1taMZAMAABYa2MuRiHIauvM3p6SYiLwdejU9Ayq5URMmTCCiJ0+e1BlPTk4mosmTJzOQCQAA2GqcW38uh/MkT1R/U3KeiMPhTBzg2fQMqORGLV++nIjOnDlTZ7x6JCAggIFMAADAVnamppO9fP5OSqjzsJO4qvJaQvyr7v3tTc2angGV3ChPT881a9YcPHhQJPrfrzz5+fn79+9ftmzZoEGDGMwGAAAstGPmHH0dnR3XrtQe/Cn0qo6W1k+z3mr243hfclPkcvlHH3108+bNwMBAX1/fmJiY9957z9PTMygoqLFVRAAAoDu7n542a0/g4mEvLx8xksOhX25c//n6teNLlvs5NX9HMCq5eYmJiadPn87JyenZs+e4ceP69+/PdCIAAGAviUx2NjbmXnoaj8vtb2c/3WegTiPLM9eBSgYAAGAFfJcMAADACqhkAAAAVkAlAwAAdIDgG9ezi4vaMwMqGQAAoL1kCvkHx46sO3W8PZOgkgEAANpLm6e1ZNiIf9+NOB8nbPMkqGQAAIAOsHnyNDcb27f2Bt96ktS2GVDJAAAAHcBIT+/SB2vN9PVHbdtyODK8DTM081xyaWVlr0/WtDUeaCA3G9vb6/6P6RQAbOS/ZXN8TjbTKYBhSpWqvKpKoVLNH+y/f2EAh8Np+We1mt681Wta8cvNvN8RupWU2McHZq1ZcOwHpoMAsMvuCcsmJKU/8jcv0cVqu0BE9LSoUKFQaGk107O1NbOrrkK15V7ZzCu/tC8YaAhxVt7ZqWvIFy+KBmhY+LpP9a3NmU4BjCmuqJj9a1CSKHfja5MXDPHnclv37XAzlaylw1cplO2IBxpFXilhOgIAAEtJ5fIF+/ek5OcFz104pp97G2ZopsB52loKqaxN2UATqVREpKXDZzoHAADr/BR6JfbZ063TZrWtj6nZSuYbCJQyuUImb9vsoGFk5ZVExNfXYzoIAAC7yBSKPbfCxrl5TPHyafMkzVy4rv7hKyuv5JkYtvkYoDGqK1lHX8B0EAAAdtHm8Ra/NGLmwEHtmaSZStYxEBCRpKhUF5UMRFJxBeEsGQCgIWvHjm/nDM1cuDa06kFE0vLKdh4GNINUXE5Egh4mTAcBANBALarkyrx2vdoCNEZlYQkRGeEZDwAANWi2ks2JqCKvsFPCANtV/3JmYGXGdBAAAA3UTCVX//BFJUO16n8TDC17MB0EAEADtegsuRyVDEREVJFfRP/9OgMAADpWM5VsbGtBRKXpWEgdSKlQlmbmaOnqCMyMmc4CAKCBmqlk0542XG2tspznTb8wCrqDCtFzlUJp7uLAdBAAAM3UTCVzuNwejnaysorKfNx03d2VpGUTUQ9UMgCAejT/kooevR2IqDgtS/1hgNVK0rOJyKJPT6aDAABopuYr2bKvIxEVJWWoPQuwW8HjNPrvvw8AANDhmq9kO+9+RFSYiEru7oqSM4nI1suV6SAAAJqp+Uq2HdCXiIoS09WeBVhMVlElzswxsrXUx2qaAADq0Xwl6xoZmDnZlWbmSkrKOiEQsFNBfIpKqbLzfIHpIAAAGqv5SiYie+9+RCSKeqzmMMBeuVGPicje143pIAAAGqtFlVz9dXJuVLyawwB75d57RP/95QwAANShRZXs/JIPEeUJE9UcBlhKXiUpTMzQNTaw9ujNdBYAAI3Voko2cbA2tDYvfvK0AguGdEuiqMdKqcze153L4zGdBQBAY7WokonIZZgvEWWHx6ozDLBUVngsEbkM82E6CACAJmtpJfcdPZiIsiPi1BkGWCr7ThwR9R09hOkgAACarKWV3NNvAI+vnRUeK6+sUmsgYJvCpIyyZ3nmvXsa2VgwnQUAQJO1tJJ1DAQuwwcqJNLsOw/UGgjY5tnNaCLqN/4lpoMAAGi4llYyEblPGkFET8Oi1BYG2Cgz9B4RuU96hekgAAAarhWV3PsVPy1dnadhUbh23X0Upz4rfvLU8gXHHs72TGdhRnl5eXp6eicfVKFQJCcnt3z/zMzMBsfj4xlYSyAhIaHzDwqgGVpRyXyBbp9XBskrqjJC76kvELBK8u/Xicht4gimgzCjsLBw3rx5WlpanXxcHo/31VdfXbx4sSU7nzt37rPPPqszqFKpli5dmpOT0/HhmnP9+vXPP/+8848LoAFaUclE5D7pZSJKPX9DLVmAZZRyRfqlCCJymzCc6SwMUKlUAQEBmzdvtrf/xxUCpVK5Y8eOM2fOqPXou3bt2rx5c2pqarN77tmzZ8GCBXUGv//++4EDB44aNarO+KVLlzZv3txhKRuybNmyjIyM06dPq/UoABqpdZXcZ6SfgaWZKCZR/FSkpkDAHk9vREmKxU7+3qa9bJnOwoDt27e7urq6uf1vWe8jR44sW7YsICBg1apVQqGw2RlOnToll8vbdnR9ff3du3fPnj1bKpU2sZtIJEpKSho+/B+/M929e/fChQvvvPNOzUhkZOTKlSsDAgLmzZt35cqVtkVquaCgoM8++6wlv08AQG2tq2SuFs9z+lhSqZLOXFNTIGCPpJPXiMhnzmtMB2GAWCzevHnz2rVraw+OHTt269atISEhLZzkm2++KSgoaHMGNzc3CwuLffv2NbHPgQMH5s2bx+Fwag9+9NFHa9eurT3o5ua2adOmX3/9tV+/zlilXEdHZ/78+Z988kknHAtAk7SukonIe/Z44nBS/gjDTV6arTgtSxQVb2Bp1nfUYKazMODAgQODBg0yMzOrPWhubm5gYNDySVQqlUqlak+MFStW/PTTT03scODAgYULF9YeefjwYWxs7NixY2sPGhoa9ujRoz1JWmvx4sXnz59n5MtsgK6r1ZVsbGvZ+5VBUnFF6sVwdQQClkg8fpmIvGe9ytXqjutaHz16dPr06Z1wIKFQePjw4ZKSkuq/RkZG1t46fPjwhISExu6+vn37toODg52dXe3Bo0ePTpw4kc/nqylwjWfPnh06dCgtLa36r9HR0TKZrGarsbGxh4fH+fPn1R0DQJO0upKJyO/tKUSUcPRiO88AgLUkJeLUCzd5fG3vN7vjVWuZTBYVFeXjo/Y1vYOCgry9vefNm+fn53f//v2dO3dGRETU3kEgEHh4eNy+fbvBj+/duzcgIKDO4J07d3x9fdWV+L/u3r3r5uY2f/58T0/PU6dOhYaGbt++XVtbu/Y+fn5+t27dUncSAE3Slkp2HOJl6+VampGDZUM0VcJvlxUS2YBpYwwtzZrfW+MkJydLJBIXFxe1HqWiouLixYsZGRkFBQVBQUE7d+6Mj49ftWpVnd2cnJyysrLqf7ysrCw0NPT111+vMx4XF6fu5ES0a9euq1evisXia9euJSUlbdiwISgoqM4+zs7ODSYHgMa08YFL/6WzTiz9PG7PaYcRvnVuLYGuTlJannDsEofHHfruTKazMKP6nqxWfW1MREKhsKrqHzdYlJeXR0dH1/5Cmsvl9u/fX09Pj4gEAsHZs2erxzkcjpmZ2Q8//FB/WmNj4waL7fjx45MnT65/gbqwsNDIyKhVyWUymVAoVCgUTewjEAgGDBhQ89cDBw5U/8Ha2joxMfH8+fP6+vr1k2dnZ7cqCUA318ZK7jPKz6qfs+hxatZtof1L3h2bCZiV8NtFWXll/ymjTOytmM7CDKVSyeVyudxWXEOSSqXbtm2rU8kikSg4OFhXV7dmhMvlbtiwoXa3EdG+ffsKCgq2bdvW4My6urplZWX1x0NCQgIDA+snJ6LWrm2SlZW1bdu2pitZX19/z549vH++MPvu3bsHDhwIDAwUCAQtTw4AjWljJXM4HP9ls0+v/Dpuzxk7fy+cKGsMaXll4okrxOG89P6bTGdhjI2NjVKpLC8vr3/m1xg+n19z4ljD19c3ODjY2tq6sU8plcpNmzZ5e3u//fbbje1TWlpqbm5eZzAxMbGqqqpOtRMRl8u1tLSsuVmshRwdHY8cOdKqjxDRsWPHEhMTf/7558b+8y8tLTU2Nm7ttADdWVu+S67m+qq/VT/nwoS0zOtYX1NzxB86Ly0td3ttuJmjXfN7a6jqe5ifP3+u1qMoFIr333//9ddfnzp1avXI9u3b69/JJRKJHB0d6wzu3bt30aJFDU5rZ2en7uREFBgYKBaLN27cWN3Ht2/frn+WLxKJevXqpe4kAJqk7Yv3crjckR+/c3Thp8LAEw7Dfbidvg4wdLjKguLHRy7y+Noj1zX8476b0NfX79WrV0xMTIONUlpaWvO/7fHOO+9kZGSEhITExMRYWlpevXpVKBR+8MEHdXZ79OjRF198UXtELpefOHEiJiamwWk9PDyio6PrL7FZO3w77du3b8eOHcOHDy8tLe3Tp49QKNy/f394eN2nIh8+fDh4cHd8qB2gzdrVo84v+TgO8UyPiI3/918eCyZ1VCZgyv1t/1ZIpH6LphrbWjKdhWEzZsyIiIiYMmVK7cHjx49fvnw5NTXVyMjo5MmTBQUFfD5/165dOjo6rZ1/z549AwcO3Ldv3/Xr16dPn15UVDRq1KizZ8/WuQgsFAolEsnAgQNrD/75559DhgwxMTFpcOaZM2fWf+tDbGzszp07S0tLqx8jnjlzppGR0YoVKzw9PVub/OHDhzdu3BAKhfn5+ZMmTaq+wfvEiRNWVv+480Aul1+7du3DDz9s7fwA3Rmnnc8Wix6n7p28gqfLn3zye70e+N6oC8uPS760+As9E8PloSG6Rq272VjzREVFTZ8+PSUlpVU3edXh6+t74cKFBr9LFovFhoaG1X+uqKgoKyuztGzg16D169dLpdIff/yx9uDkyZNXrlxZ/5US1WQymY2NTWRkpJoehaqoqNDV1a3+x6JQKLKzsx0cHOrvdunSpQ0bNkRHR6sjAzvtnrAsPyn9jbPb9K3rfvcP3ZaDqVmrfoa0/cdNNat+zp7TxsgrqqK2/7udUwGDlHJF5Hf7iGj4qnnoYyLy9fUdMGBAzUNKbePk5NTgrchEVNPHRCQQCBrsY4lE8vvvv69YsaL2oEgkio+PHzlyZGMH1dbW/vTTT3fs2NHW1M0QCAQ1P2J4PF6DfUxEISEhH3/8sZoyAGiq9lYyEb2ybpG+hWn65YicyIftnw0YkfDbpeInT229XH3enMB0FrbYtWvXd999157HeE6ePNnaR4Rr+/bbb1evXu3k5FR78ODBg3Pnzm36GYeVK1cKhcKHDxn77zEsLIzH482aNYupAABdVAdUssDUaORHi4jo7tb9CklTL5IDdioXFcT9eprD5b762XIurzuuaN0ge3v7TZs2LVu2jJGj37p1KyMjY8mSJXXG9+/fX+c9E/XxeLz9+/d/+OGHxcXFaorXBJFItGXLluDg4Gb3LCoqWrp0afWz1ABAHVLJRNT/jVFO/t7ip6LYPXhveRejUqkivwmRV0peXDDZxqMP03HYZfz48UuWLKmz7nQnUCgUYWFhu3fvrjNeVVU1Z86cljxZ5OzsfPDgQUbe+nDixImQkJDaV+YbIxAI9u/fX+dNGwDdWXtv76pRlJG9Z+JyuUQ6dve/LPrjJ3uX8eTs33e+3mtsb/XuX79o6+k2/wGAjjNt2jQ7O7umX0DZVeD2Lqivs2/vqmHay3bMv5aqlKpb/wqUiss7alpQq5K0rHs/HuZq8ab8uA59DJ1v9erVv/76a25uLtNBAFihwyqZiLxnvtpnlF95zvN7PxzqwGlBTRQyefjnwYoqydB3Z9r7uDEdB7ojf3//1157bcaMGVIpbkMB6NBKJqLXvl6lb2Ga9tftxBNXOnZm6HD3vj9Q8DjNzsv1pfe673LWwLi9e/eKRKLFixfjPi+ADq5k/R4mb2xfz+Fyo3ceLXrytGMnhw6Uef3ek9//1jEQTN35CY+v3fwHANTDyMgoLCxMKBQOGzYsJSWF6TgATOr4hal7+Q14Ze3C0C0hYR9vHx/ymY5x8zdeQicrTn0W8eVuIpqyY72RjQXTcTqPVCqdNWtWYWFhg1uVSuXjx4/lcnntQQ6H4+Li0uAroZRKZWJiYs+ePVv4wqj8/Pzc3FxnZ+eW719WVlbnuWR27i8Wi9PS0urfK2poaOjs7NySyblcbnh4uKur69y5c0NCQvByOeie1PKuiMGLp2dExqWE3b/56a6RO9ZxeR18Lg7tISkt//ujbbLyqiFLZvQe8SLTcToVn8+fM2dOQUFBYztERUWVl//j5kQtLS0vL6/GFuGKjY3t06dPY1vryMvLS01NHTBgQAv3z8/PLy0tbfm6mAzuX15eHhsbW/+3GWtr6z59WvT8RWhoqFAodHd3f/PNN9HH0G2ppZI5HM7rW9fun/5h7r1H0T8dGfjhXHUcBdpAIZPfWP9T2bO83iP9Xl7T8MuCNNuMGTOYjgB1nTp16ty5c0FBQe+++y76GLozdZ2/CsyMZ+/brGOon/DbpaRT19R0FGgVlUoV8eVuUVS8ee+ek3/4CAt1ARtERkYuXLjw6NGjS5cuRR9DN6fGS8pmvWyn/rSBw+Xe+/7A07Ao9R0IWijm52PplyIEpkYzgjfpGrbo60wAtVIoFIsWLVq/fn2d92ACdE/q/ZbXeZjvuE3LVErVzU925t5/pNZjQdMeHjgXf/iClq7OzD2fm/WyZToOABHRwYMH5XL5unXrmA4CwApqv/HK962JL69ZoJQrwtbteB6fqu7DQYPSLoYLA49ztbVmBm+y83JlOg7AfwQFBS1evFhbG4/hARB1QiUTkf+y2f7LZ8vKK0M/2IJW7nzpV+6Ef7Gbw+W+vnWtk78303EA/iM/P//+/ft4hyNAjU56POnl1QsGvf2GtLT82nvfPH+E1QA6T/rliNsbA0mlmvDVSveJI5iOA/A/pqamf//9t4ODA9NBANii854YHvPpEr93psoqqq6t+C4/LrnTjtudpf51+/amIJVSNfG7D71mjGM6DsA/aGlpDR8+nOkUACzSqYt4jFofMDhgmqy88trK77IjH3TmobuhxBNXwj8PJuJM2rJmwBujmY4DAADN6NRK5nA4o9YHDP9grrxS8vfqH1LO3ejMo3cfKpUqeudv974/yNXiTdn+8YCp6GMAgC6AgaUuh61467WvVykVyojNe2KDT9VfFxfaQyGR3vpXYPzhCzqG+m/u2+w2ARcGAQC6BrUsqNksr5njBGZGv6/e8iDk99KnuUM3LsHLiDpEVVHp9TU/FjxKMbQ2nxm8ydq9N9OJAACgpRh7IUTf0UPm/fs7A6seGVfuXFn6VUV+EVNJNEZhYvpfCzcWPEqxdnNZeOJH9DEAQNfC5DuabPr3XXTmJzvvfs8fpVyY+ylu+GqPxJNXLwZ8UZ5b4D7p5fnHf+hWr1wEANAMDL820dDSbO7hb71nj5cUi0M/2Bqz65jyn+93g2ZJSstvbNh5b+sBUipHf7JkyraPtXV1mA4FAACtxvybjLV0+BM2r5y0ZY2WDv/RwfMX3/miNDOX6VBdhij68YU5GzJD7+pbmL516Fu/RW8wnQgAANqI+UquNmDq6IBzP1v1cy5MSLsw99OE45dxJ3bT5FXS+z8evrL8m4r8or6jh7z7V3DPFz2YDgUAAG3Hlkomoh5O9gtPbhuyZIZSJr//w6Gr731blp3PdCiWev7wyZ/z/y/h2CW+QHf85pXTg/6lZ2LIdCgAAGgXZh6CaoyWDn/kukV9xwz5Y+33oqj483M2eLw9ud+c8TxtduVkkLSsImrHkZRzN0il6jmo/6TvVps4WDMdCgAAOgCLzpJr2Hv3W3x+l9+iqQqJTBh4/K+FG/Nik5gOxTyVSpV2MfyPmetS/gjjC3Rf/ey9uYe/RR8DAGgMlp59auvpjv5kscfkV/7atCtbmHB5yZf2w328ls80cbJjOhozsiPiYoNPFjxOIyK3iSNGb1hsaNWD6VAAANCRWFrJ1azdey888eOjP65f+27vsxvRWbeFfd4Y2f/tyXrmJkxH6zxFyZmxwSef3YwhIktXpwlfrrDz7sd0KAAA6HisrmQi4nA4HpNH9h0z9O6+M+HBx5NOXk05F+YyaYTHgkkCSzOm06lXUXLmg5CzmdfvkUplZGMxYvX8/pNHcrhs/K4BAADaj+2VXI0v0H3pvTc9Z4yL2H0i5uifSSevPvkjzGnc0P6LXjewtWQ6XcfLi016uP+P7PBYItK3MB0cMM33rYlYAAQAQLNxutzjv+Lc55H7zkQf/VNWUUUcju3g/n2njbJ7yZvD4TAdrb3kVdL0S+FJp0MLE9KIyMCqh9/bb/i8OYGvr8d0NABoxu4Jy/KT0t84u03f2pzpLMAWDqZm3NZc2uwaZ8m1GVqbj96weMiSGVGHz0X/9ld2RFx2RJyBnaXzay/1njSii17NLkrOTP79esa1u5KiUiLq4eLgt+iN/lNGaenwmY4GAACdpOudJdcmq5I8+D1UePxiTlwSEXG4HDt/r15jBvd8eSCvK5RZVVFp+uWI9EsRzx+lEBGHy3UZ7us9e0KfUX4acNIP0K3gLBnq0/yz5Nq0dXV8Zo/3mT0+Nz5FePzSw9+vPbsZ8+xmzB0dvp2/l91LXnZDBuiaGTMdsy5xVt6zG9HPbsbkCRNUCiURGdlYeM4Y5zVjLN7gBADQbXXts+Q6ZFWSlLD7D8+Gpt6MklVKiIg4HEvPvtYvulv59jN3d+HxtZnKJi2vzItJEEU9zr7zoCT1WfWgwMz4hTFD3F9/peeLHriVGqBLw1ky1Ne9zpLr0NbVcR3n7zrOX1pRlXY7OvFS+JO/7+YJE/OEibSHeDra5h59zD1cLPr3Nu3bS1/NS22oVKrSzNzCx2nP41OexyUXJqarlP/57cfYzrLv6CGu4/ztfd24PJ5aYwAAQFehUZVcgy/QfWHM0BfGDFWpVFkxj9PChRl34rJiHoui4kVR8dX76JoZGTvZm7jYmzjbGzpY6duYCyzN2ryYtrxKUpbzvDzneWlGTkl6VnHy05L0bFl5Zc0OukYGDi96OA7xdPL3tujTqwP+TwIAgGbRzEquweFw7H3c7H3chr0/Ry6RZscl5SWmZUY+ED1OLUzPqir8X0NX761nbsLX19PtYcI3FGgb6PH1BVx+A/+I5JUSWXmlrKxCKq6oLCiRisslxeK6h+Zxrfo5W7v3dhjobuXmYuXqhEvTAADQBA2v5Nq0dPg9X/To+aLHwLmTiEhWJclLSCtMzypIeVqSnV+SJSrJzheLnlfmF5WkZ7dqZh5f28zJztjW0sjWwtjW0qKvo2kvW4s+PXFRGgAAWq4bVXId2ro6dl6udl6utQeVCkVZXqGkrEJSViERl0vLKuVSqaxKWnsfHX09Lo+na2ygY6ivYyjQMdQ3MDft3OwAAKCBum8lN4jL4+ExJAAAYAS+3QQAAGAFVDIAAAAroJIBAABYAZUMAADACqhkAAAAVkAlAwAAsAIquRXkcjnTEQAAQGOhkltEJpN9+eWX48aNYzoIAABoLCwV0pSwsLDMzMzo6OiLFy8mJCQMHTqU6UQAAKCxcJbclMuXL6enp8+YMWPv3r1MZwGATqWUK5iOAN0OzpKb8tVXX1X/4c6dO8wmAYBOo5DJw4OPZ0bGvXXoW6azQPeCSgYAICLKiIwrzcnPffQk5UZUQcpTex83phNBt4ML1wAARERpt6KLn4n6jR828ZtVTGeBbgpnyQAAREQvr1lY/YesmMct2b80J//Rub9dx/mb9rKts0leJU05F2bkaGvzonvHhgTNhrNkAIC2EOc+D92675dX372770zt8cLE9HOz1t37/mDWrRimskEXhbNkAIC2sPPu915oyOXNv1z5andhRo5KpSIiUUxC5Df7dEwMX9m21m6oJ9MZoYvBWTIAQBuZOFjPCNroPevVqMPnKgqKiSjy6xB9K7Nxv25EH0Mb4CwZAKDtOFzu+M0rJeWV8efDiMvRNtAbtWuDvqUZ07mgS8JZMgBAu3A4nInfrDJztCOlathX76OPoc1wlgwA0F7aerrTAv8v80GSy1AfprMAi3A4nFbtj0oGAOgAln0dLfs6Mp0CujZcuAYAAGAFVDIAAAAroJIBAABYAZXcIg8ePCCijIwMsVjMdBYAANBMuL2rKcuXL79z545YLM7LyzMyMhKLxS4uLtbW1tra2oGBgX5+fkwHBAAAzYFKbkpgYCDTEQAAoLvAhWsAgH/IS0onopLsPElZBdNZoHvhVC+VDgDQzf216efsmARJeWX1atVExONrG1iYcrW0Xv38PTsvV0bTQbeASgYAAGAFXLgGAABgBVQyAAAAK6CSAQAAWAGVDAAAwAqoZAAAAFZAJQMAALACKhkAAIAVUMkAAACsgEoGAABghf8HrBbRLxh0W5kAAAAASUVORK5CYII=",
    "kind": "oral",
    "sourceAuthor": "МФТИ, кафедра высшей математики",
    "sourceEdition": "2007/2008",
    "sourceTask": "50",
    "primaryTopic": "Задача Дирихле",
    "topics": [
      "Задача Дирихле",
      "Конформные отображения"
    ],
    "subtopics": [
      "кусочно-постоянные граничные данные"
    ],
    "difficulty": 4,
    "idea": "Учесть разрыв данных на концах диаметра",
    "prerequisites": [
      "кусочно-постоянные граничные данные"
    ],
    "methodRefs": [
      "dirichlet",
      "conformal"
    ],
    "shortSolution": "Учесть разрыв данных на концах диаметра. Перевести нижний полукруг в четвёртый квадрант. Взять аргумент и доказать единственность в ограниченном классе. Ответ: $u=(2/\\pi)\\arctan(-2y/(1-x^2-y^2))$ в классе ограниченных решений. Непрерывного решения на замыкании нет.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "35a1f787bf47db8aa507c4371b569a8e621b49ed82d142ea0d81367af7af23b1",
      "sourceDocument": "устные задачи.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены гармоничность и два граничных предела",
          "барьер исключает неоднозначность ограниченных решений"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены гармоничность и два граничных предела; барьер исключает неоднозначность ограниченных решений. Решение прочитано и проверено.",
      "statementSha256": "9cba6ba7c9e69d108107bc73aeb9677b899ea2846dca101c004a7847a993857e",
      "answerSha256": "59e07e80f2f1d0d970fae9800976dc3d3afea30a3cc97419898fe02bc5b7d5c0",
      "solutionSha256": "f29f6f248724b00d8a06d44a9dfb75648f7448bafd9c56faeddb4ed79d330547"
    }
  },
  {
    "id": "samarova-maximum-n1",
    "variantId": "samarova-maximum-n1",
    "variant": "С1",
    "mode": "written",
    "type": "textbook",
    "year": "Не указан",
    "semester": "практика",
    "taskNo": "1",
    "title": "Самарова · Произведение расстояний до вершин",
    "topic": "Голоморфные и гармонические функции",
    "sourceFile": "maksimum_modulya.pdf",
    "sourceLabel": "Самарова · ФОПФ · Максимум модуля № 1 · с. 1",
    "sourceUrl": "https://resolventa.ru/data/mfti/tfkp/maksimum_modulya.pdf#page=1",
    "sourcePage": 1,
    "bookPage": 38,
    "tags": [
      "ФОПФ",
      "дополнительно",
      "2027 · дополнение"
    ],
    "statement": "Вершины $a_1,\\ldots,a_n$ правильного многоугольника лежат на границе единичного круга $D$. Найти точную верхнюю грань $\\prod_{k=1}^n|z-a_k|$ при $z\\in D$ и доказать, что она равна двум.",
    "statementPretty": "Вершины $a_1,\\ldots,a_n$ правильного многоугольника лежат на границе единичного круга $D$. Найти точную верхнюю грань $\\prod_{k=1}^n|z-a_k|$ при $z\\in D$ и доказать, что она равна двум.",
    "method": "Произведение расстояний до вершин",
    "answer": "Точная верхняя грань $2$, внутри не достигается.",
    "solution": "**1. Составим многочлен**\nПусть $a_1=e^{i\\alpha}$. При обходе против часовой стрелки\n$$\n a_k=e^{i\\alpha+2\\pi i(k-1)/n},\\qquad a_k^n=e^{in\\alpha}.\n$$\nВсе $n$ корней различны. Многочлены $\\prod_{k=1}^n(z-a_k)$ и $z^n-e^{in\\alpha}$ имеют те же корни с теми же кратностями и старший коэффициент один. Они равны. Поэтому нужно найти верхнюю грань $|z^n-e^{in\\alpha}|$.\n\n**2. Перейдём к границе**\nМногочлен целый и непостоянный, круг ограничен. По теореме 17.2 достаточно вычислить максимум на окружности. Там $|z^n-e^{in\\alpha}|\\le2$. В середине дуги $z_*=e^{i(\\alpha+\\pi/n)}$ имеем $z_*^n=-e^{in\\alpha}$, значит, равенство достигается.\n\n**Ответ и проверка**\nВ открытом круге $|z|^n+1<2$. Однако при $z=r z_*$, $0<r<1$, произведение равно $1+r^n\\to2$. Это даёт независимую проверку без принципа максимума и различает максимум на замыкании и $\\boxed{\\sup_D=2}$.",
    "algorithm": [
      "Собрать произведение в многочлен zⁿ−a₁ⁿ",
      "Найти максимум на окружности",
      "Подойти к граничной точке радиально"
    ],
    "hints": [
      "Найти максимум на окружности",
      "Подойти к граничной точке радиально"
    ],
    "status": "verified",
    "notes": "Учебный пример, не экзамен.",
    "figurePng": "data:image/png;base64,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",
    "kind": "textbook",
    "sourceAuthor": "С. С. Самарова",
    "sourceEdition": "Учебное пособие ФОПФ",
    "sourceTask": "1",
    "primaryTopic": "Голоморфные и гармонические функции",
    "topics": [
      "Голоморфные и гармонические функции"
    ],
    "subtopics": [
      "принцип максимума модуля"
    ],
    "difficulty": 2,
    "idea": "Собрать произведение в многочлен zⁿ−a₁ⁿ",
    "prerequisites": [
      "принцип максимума модуля"
    ],
    "methodRefs": [
      "max-modulus",
      "complex"
    ],
    "shortSolution": "Собрать произведение в многочлен zⁿ−a₁ⁿ. Найти максимум на окружности. Подойти к граничной точке радиально. Ответ: Точная верхняя грань $2$, внутри не достигается.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "1feeca7012aac4eeddd604fae02b344529581957f913d73bf4064110d0f4ad4e",
      "sourceDocument": "maksimum_modulya.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены корни и старший коэффициент",
          "верхняя грань 2 достигается в пределе r→1"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены корни и старший коэффициент; верхняя грань 2 достигается в пределе r→1. Решение прочитано и проверено.",
      "statementSha256": "f073645d9560957855a2d984df698cc37684fb710544f0c268b95b4b7dae28de",
      "answerSha256": "ff63b18df2865f3a8c450df17c2000a9bf5fc994a78afcb6177579bdb53e4843",
      "solutionSha256": "40704d6d5d82c9b4b4f8b2d111fa85e2a2a7094cbe236cbb5d07fa29b853c7c0"
    }
  },
  {
    "id": "samarova-maximum-n2",
    "variantId": "samarova-maximum-n2",
    "variant": "С2",
    "mode": "written",
    "type": "textbook",
    "year": "Не указан",
    "semester": "практика",
    "taskNo": "2",
    "title": "Самарова · Старший коэффициент как значение в нуле",
    "topic": "Голоморфные и гармонические функции",
    "sourceFile": "maksimum_modulya.pdf",
    "sourceLabel": "Самарова · ФОПФ · Максимум модуля № 2 · с. 3",
    "sourceUrl": "https://resolventa.ru/data/mfti/tfkp/maksimum_modulya.pdf#page=3",
    "sourcePage": 3,
    "bookPage": 39,
    "tags": [
      "ФОПФ",
      "дополнительно",
      "2027 · дополнение"
    ],
    "statement": "Пусть $P(z)=z^n+c_1z^{n-1}+\\ldots+c_n$ отличается от $z^n$. Доказать существование точки $|z_0|=1$, где $|P(z_0)|>1$.",
    "statementPretty": "Пусть $P(z)=z^n+c_1z^{n-1}+\\ldots+c_n$ отличается от $z^n$. Доказать существование точки $|z_0|=1$, где $|P(z_0)|>1$.",
    "method": "Старший коэффициент как значение в нуле",
    "answer": "Максимум строго больше $1$.",
    "solution": "**1. Уберём отрицательные степени**\nВ точке $0$ значение $P$ зависит от $c_n$, а фиксирован старший коэффициент. Обратим порядок коэффициентов:\n$$\n Q(w)=w^nP(1/w)=1+c_1w+\\cdots+c_nw^n,\\qquad w\\ne0.\n$$\nПравая часть даёт продолжение $Q(0)=1$. Хотя бы один $c_j\\ne0$, поэтому $Q$ непостоянен. Это многочлен, голоморфный в круге и непрерывный на замыкании.\n\n**2. Получим строгое неравенство**\nЕсли бы $|Q|\\le1$ на окружности, то по теореме 17.2 то же было бы верно в круге. Тогда в нуле достигался бы максимум, что невозможно по теореме 17.1. Значит, для некоторого $|w_0|=1$ имеем $|Q(w_0)|>1$. Полагая $z_0=1/w_0$, заключаем\n$$\n \\boxed{|z_0|=1,\\qquad |P(z_0)|=|Q(w_0)|>1}.\n$$\n\n**Независимая проверка средним квадратом**\nПоложим $c_0=1$. Тогда\n$$\n |P(e^{it})|^2=\\sum_{j,k=0}^n c_j\\overline{c_k}\\,e^{i(k-j)t}.\n$$\nПо интегрированию экспоненты на полном периоде члены с $k\\ne j$ дают нуль, а каждый диагональный член даёт $2\\pi|c_j|^2$. Следовательно,\n$$\n \\max_{|z|=1}|P(z)|^2\\ge\\frac1{2\\pi}\\int_0^{2\\pi}|P(e^{it})|^2dt\n =1+\\sum_{j=1}^n|c_j|^2>1.\n$$\nСтрогость исчезает ровно для исключённого в условии многочлена $P(z)=z^n$.",
    "algorithm": [
      "Обратить порядок коэффициентов многочлена",
      "Применить строгий принцип максимума к Q(0)=1",
      "Перенести точку на исходную окружность"
    ],
    "hints": [
      "Применить строгий принцип максимума к Q(0)=1",
      "Перенести точку на исходную окружность"
    ],
    "status": "verified",
    "notes": "Учебный пример, не экзамен.",
    "figurePng": null,
    "kind": "textbook",
    "sourceAuthor": "С. С. Самарова",
    "sourceEdition": "Учебное пособие ФОПФ",
    "sourceTask": "2",
    "primaryTopic": "Голоморфные и гармонические функции",
    "topics": [
      "Голоморфные и гармонические функции"
    ],
    "subtopics": [
      "принцип максимума модуля"
    ],
    "difficulty": 2,
    "idea": "Обратить порядок коэффициентов многочлена",
    "prerequisites": [
      "принцип максимума модуля"
    ],
    "methodRefs": [
      "max-modulus"
    ],
    "shortSolution": "Обратить порядок коэффициентов многочлена. Применить строгий принцип максимума к Q(0)=1. Перенести точку на исходную окружность. Ответ: Максимум строго больше $1$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "c4cf2c5b6e248178637e7fef0c6e9255f063f05f55147d5d951547fb88564724",
      "sourceDocument": "maksimum_modulya.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены непостоянство Q и обратная подстановка",
          "средний квадрат 1+Σ|cⱼ|²>1"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены непостоянство Q и обратная подстановка; средний квадрат 1+Σ|cⱼ|²>1. Решение прочитано и проверено.",
      "statementSha256": "8692bced74a90f2a918bfd7e7bc5779fabfe1e47d5a73a58f345199e2786ad57",
      "answerSha256": "801f6ccce9687486d036dcdd882c41bfdaa37e7496b0be41b85781f3f274e697",
      "solutionSha256": "0d38ed310e23e3b3f5d6bc4e08fbf2835cb728b838401584c12042e0c85abae7"
    }
  },
  {
    "id": "samarova-dirichlet-n1",
    "variantId": "samarova-dirichlet-n1",
    "variant": "С3",
    "mode": "written",
    "type": "textbook",
    "year": "Не указан",
    "semester": "практика",
    "taskNo": "1",
    "title": "Самарова · Гармоническое продолжение дроби",
    "topic": "Задача Дирихле",
    "sourceFile": "dirikhle.pdf",
    "sourceLabel": "Самарова · ФОПФ · Дирихле № 1 · с. 4",
    "sourceUrl": "https://resolventa.ru/data/mfti/tfkp/dirikhle.pdf#page=4",
    "sourcePage": 4,
    "bookPage": 40,
    "tags": [
      "ФОПФ",
      "дополнительно",
      "2027 · дополнение"
    ],
    "statement": "В круге $|z|<1$ требуется найти гармоническую функцию с граничными значениями\n$$\n u(e^{i\\theta})=\\frac{4+5\\cos\\theta}{(5+4\\cos\\theta)^2}.\n$$",
    "statementPretty": "В круге $|z|<1$ требуется найти гармоническую функцию с граничными значениями\n$$\n u(e^{i\\theta})=\\frac{4+5\\cos\\theta}{(5+4\\cos\\theta)^2}.\n$$",
    "method": "Гармоническое продолжение дроби",
    "answer": "$u=\\Re(z/(2+z)^2)$.",
    "solution": "**1. Выберем множитель без нулей в круге**\nПри $\\zeta=e^{i\\theta}$ имеем $\\bar\\zeta=1/\\zeta$. Знаменатель положителен, так как $5+4\\cos\\theta\\ge1$. Будем искать вещественную часть голоморфной дроби. Для этого заметим, что\n$$\n (2+\\zeta)(2+\\bar\\zeta)=5+2(\\zeta+\\bar\\zeta)=5+4\\cos\\theta.\n$$\nНуль $2+z$ лежит в $-2$, вне замкнутого круга. Если выбрать $1+2z$, модуль на окружности был бы тем же, но появился бы полюс внутри.\n\n**2. Восстановим числитель**\nДля дроби $F(z)=z/(2+z)^2$ после умножения на сопряжённое выражение получаем\n$$\n \\zeta(2+\\bar\\zeta)^2=4\\zeta+4+\\bar\\zeta,\\qquad\n \\Re(4\\zeta+4+\\bar\\zeta)=4+5\\cos\\theta .\n$$\nЗначит, граничные значения совпадают. Внутри $F$ голоморфна. Из $u_x=v_y$, $u_y=-v_x$ при $F=u+iv$ получаем $u_{xx}+u_{yy}=v_{yx}-v_{xy}=0$, поскольку рациональная функция здесь гладкая.\n\n**Ответ и единственность**\n$$\n \\boxed{u(z)=\\Re\\frac{z}{(2+z)^2}\n =\\frac{4x+4(x^2+y^2)+x(x^2+y^2)}{((2+x)^2+y^2)^2}} .\n$$\nРазность двух непрерывных на замыкании решений гармонична и равна нулю на окружности. По теореме 17.3 и максимум, и минимум равны нулю, если разность непостоянна. Следовательно, она тождественно нулевая.\n\n**Проверка в центре**\nОтвет даёт $u(0)=0$. Среднее граничной функции тоже равно нулю, поскольку она есть производная по $\\theta$ от $\\sin\\theta/(5+4\\cos\\theta)$, а это периодическая функция. В точках $1,-1$ ответ даёт $1/9,-1$, что совпадает с условием.",
    "algorithm": [
      "Выбрать знаменатель с нулём вне круга",
      "Восстановить числитель на окружности",
      "Проверить гармоничность и единственность"
    ],
    "hints": [
      "Восстановить числитель на окружности",
      "Проверить гармоничность и единственность"
    ],
    "status": "verified",
    "notes": "Учебный пример, не экзамен.",
    "figurePng": null,
    "kind": "textbook",
    "sourceAuthor": "С. С. Самарова",
    "sourceEdition": "Учебное пособие ФОПФ",
    "sourceTask": "1",
    "primaryTopic": "Задача Дирихле",
    "topics": [
      "Задача Дирихле"
    ],
    "subtopics": [
      "гармоническое продолжение"
    ],
    "difficulty": 3,
    "idea": "Выбрать знаменатель с нулём вне круга",
    "prerequisites": [
      "гармоническое продолжение"
    ],
    "methodRefs": [
      "dirichlet",
      "cr"
    ],
    "shortSolution": "Выбрать знаменатель с нулём вне круга. Восстановить числитель на окружности. Проверить гармоничность и единственность. Ответ: $u=\\Re(z/(2+z)^2)$.",
    "statementVerification": "source-verified",
    "answerVerification": "independently-verified",
    "solutionVerification": "reviewed",
    "verificationEvidence": {
      "date": "2027-01-01",
      "sourcePageSha256": "cf773d78bd66801c80edde457e7ecca28aaa69c788eda49a5111d754fdd19060",
      "sourceDocument": "dirikhle.pdf",
      "sourcePageHashMethod": "SHA-256 PNG full page rendered at 1.5x; oral PDF media/form box expanded without changing content",
      "answerReview": {
        "status": "independently-verified",
        "checks": [
          "Проверены алгебра на окружности и голоморфность",
          "значения в ±1 и среднее в нуле"
        ],
        "reviewType": "analytical-editorial"
      },
      "summary": "Условие и рисунок (если есть) сверены с оригинальной страницей. Проверены алгебра на окружности и голоморфность; значения в ±1 и среднее в нуле. Решение прочитано и проверено.",
      "statementSha256": "845c1040251be78c9e58931cf37d59af1bf101a5d2963ea465299b8c44b5aad0",
      "answerSha256": "a4256fda46c5a7324d97d92e165797099d8c1815ba0962540807798f819e6a29",
      "solutionSha256": "cf6188cb311dde415e8eef576cc03640db7f946dc3bc89c44771d735d74edf1c"
    }
  }
]];
window.TFKP_METHODS["max-modulus"]={"title": "Принцип максимума модуля", "body": "Если функция голоморфна в ограниченной области, непрерывна на замыкании и непостоянна, её модуль не достигает максимума внутри. На компактном замыкании максимум достигается на границе. Для многочлена с фиксированным старшим коэффициентом удобно перейти к обратному многочлену. Для произведения расстояний до корней единицы сначала собрать многочлен и оценить его модуль на окружности. В открытом круге различать максимум и точную верхнюю грань.", "source": "С. С. Самарова, Принцип максимума модуля, с. 1–3; ТФКП, билет 27."};

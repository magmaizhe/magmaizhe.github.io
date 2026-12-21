---
title: 第8章 & 作业9 精选实战刷题（在线做题）
order: 60
---

<script setup>
const q = {
  // 单选题选项
  c2_2: [
    { key: 'A', label: '+' },
    { key: 'B', label: '-' },
    { key: 'C', label: '=' },
    { key: 'D', label: '==' }
  ],
  c2_3: [
    { key: 'A', label: '2134' },
    { key: 'B', label: '1212' },
    { key: 'C', label: '1234' },
    { key: 'D', label: '2112' }
  ],
  c2_4: [
    { key: 'A', label: '1234' },
    { key: 'B', label: '1221' },
    { key: 'C', label: '2131' },
    { key: 'D', label: '2113' }
  ],
  c2_5: [
    { key: 'A', label: '4 5 3 2 1 6' },
    { key: 'B', label: '4 3 2 1 5 6' },
    { key: 'C', label: '3 2 1 4 5 6' },
    { key: 'D', label: '2 1 3 4 5 6' }
  ],
  c2_6: [
    { key: 'A', label: '3' },
    { key: 'B', label: '4' },
    { key: 'C', label: '5' },
    { key: 'D', label: '非法' }
  ],
  c2_7: [
    { key: 'A', label: 'gm' },
    { key: 'B', label: 'rg' },
    { key: 'C', label: 'or' },
    { key: 'D', label: 'ga' }
  ],
  c2_8: [
    { key: 'A', label: '9' },
    { key: 'B', label: '61490' },
    { key: 'C', label: '61' },
    { key: 'D', label: '5' }
  ],
  c2_11: [
    { key: 'A', label: '5#6' },
    { key: 'B', label: '6#6' },
    { key: 'C', label: '10#11' },
    { key: 'D', label: '11#11' }
  ],
  c2_12: [
    { key: 'A', label: '5,2,3' },
    { key: 'B', label: '-5,-12,-7' },
    { key: 'C', label: '-5,-12,-17' },
    { key: 'D', label: '5,-2,-7' }
  ],
  c2_13: [
    { key: 'A', label: '*(a+i)' },
    { key: 'B', label: 'a[p-a+i]' },
    { key: 'C', label: 'p+i' },
    { key: 'D', label: '*(&a[i])' }
  ],
  c2_14: [
    { key: 'A', label: '3' },
    { key: 'B', label: '4' },
    { key: 'C', label: 'a[4]的地址' },
    { key: 'D', label: '非法' }
  ],
  c2_15: [
    { key: 'A', label: 's 和 p 完全相同' },
    { key: 'B', label: '数组 s 中的内容和指针变量 p 中的内容相等' },
    { key: 'C', label: '数组 s 的长度和 p 所指向的字符串长度相等' },
    { key: 'D', label: '*p 与 s[0] 相等' }
  ],
  c2_16: [
    { key: 'A', label: 'LANGUAGE' },
    { key: 'B', label: 'ANGU' },
    { key: 'C', label: 'LANGU' },
    { key: 'D', label: 'LANG' }
  ],
  c2_22: [
    { key: 'A', label: 'LANGUAGE' },
    { key: 'B', label: 'language' },
    { key: 'C', label: 'LANG' },
    { key: 'D', label: 'langUAGE' }
  ],

  // 填空题（读程序写输出）
  f4_1: [{ label: '*p 的值', answers: ['2'], ignoreSpaces: true }],
  f4_2: [{ label: '输出结果', answers: ['4 6'], ignoreSpaces: false, placeholder: '两个数用空格隔开，如 1 2' }],
  f4_3: [{ label: '输出结果', answers: ['*2*4*6*8*'], ignoreSpaces: true }],
  f4_4: [{ label: '输出结果', answers: ['ef'], ignoreSpaces: true }],
  f4_5: [{ label: '输出结果', answers: ['bcdBCD'], ignoreSpaces: true }],
  f4_6: [{ label: '输出结果', answers: ['6 6 7'], ignoreSpaces: false, placeholder: '三个数用空格隔开' }],

  // 程序填空题
  f5_2: [
    { label: '空 1', answers: ['a, 10, &maxsub, &minsub', 'a, sizeof(a)/sizeof(a[0]), &maxsub, &minsub'] },
    { label: '空 2', answers: ['*maxsub = i'] },
    { label: '空 3', answers: ['*minsub = i'] }
  ],
  f5_3: [
    { label: '空 1', answers: ['i < *n', '*n > i'] },
    { label: '空 2', answers: ['j >= i', 'i <= j'] },
    { label: '空 3', answers: ['a[j + 1]', '*(a + j + 1)'] },
    { label: '空 4', answers: ['x'] }
  ],
  f5_4: [
    { label: '空 1', answers: ['s', '&s[0]'] },
    { label: '空 2', answers: ['p++', '++p', 'p = p + 1', 'p += 1'] },
    { label: '空 3', answers: ['s + n - 1', '&s[n - 1]'] },
    { label: '空 4', answers: ['q--', '--q', 'q = q - 1', 'q -= 1'] },
    { label: '空 5', answers: ['p < q', 'q > p'] },
    { label: '空 6', answers: ['q--', '--q', 'q = q - 1', 'q -= 1'] }
  ],
  f5_5: [
    { label: '空 1', answers: ['q = p'] },
    { label: '空 2', answers: ['p > str', 'str < p', 'p != str'] },
    { label: '空 3', answers: ['p--', '--p', 'p = p - 1', 'p -= 1'] }
  ],
  f5_6: [
    { label: '空 1', answers: ['cnt % 3 == 0', '!(cnt % 3)'] },
    { label: '空 2', answers: ['k++', '++k', 'k = k + 1', 'k += 1'] },
    { label: '空 3', answers: ["s2[k] = '\\0'", 's2[k] = 0'] }
  ],

  // 多文件程序填空题
  f9_8: [
    { label: '空 1', answers: ['j < n - i', 'j <= n - i - 1', 'j <= n - 1 - i'] },
    { label: '空 2', answers: ['array[j] = array[j + 1]', '*(array + j) = *(array + j + 1)'] },
    { label: '空 3', answers: ['sort(a + m, n)', 'sort(&a[m], n)'] }
  ],
  f9_1: [
    { label: '空 1', answers: ['char a[]', 'char *a'] },
    { label: '空 2', answers: ['slen = strlen(s)'] },
    { label: '空 3', answers: ['j = alen'] },
    { label: '空 4', answers: ['a[i + j] = s[j]', '*(a + i + j) = *(s + j)'] },
    { label: '空 5', answers: ['s', '&s[0]'] }
  ],
  f9_9: [
    { label: '空 1', answers: ["(s[i] = getchar()) != '#'"] },
    { label: '空 2', answers: ["'\\0'", '0'] },
    { label: '空 3', answers: ['s1[k]', '*(s1 + k)'] },
    { label: '空 4', answers: ['a[k]++', '++a[k]', 'a[k] = a[k] + 1', 'a[k] += 1'] },
    { label: '空 5', answers: ['a[k] > max', 'max < a[k]'] }
  ],
  f9_7: [
    { label: '空 1', answers: ['t = sum = 0', 'sum = t = 0'] },
    { label: '空 2', answers: ['i <= n', 'i < n + 1'] },
    { label: '空 3', answers: ['sum += t = t * 10 + i', 'sum = sum + (t = t * 10 + i)'] }
  ]
}
</script>

# 第8章 & 作业9 精选实战刷题页

> **使用方式**：作业 9 在 PTA 已截止，这里把去重提纯后的**高含金量核心题**全部做成了可在线交互练习的版本。
> - **第一 ~ 五部分（判断 / 单选 / 读程序填空 / 程序填空 / 多文件填空）**：直接点选或输入代码点击 **「核对答案」**，自动判分并显示解析，点 **「重做本题」** 可反复刷！
> - **第六部分（函数题 & 编程大题）**：附完整裁判测试程序框架（点代码块右上角一键复制即可本地编译测试），思路提示与参考代码默认折叠不剧透。
> - 忘记概念时可随时切回 [第8章 指针详细知识点](/cs/c-programming/ch08-pointers)。

---

## 一、精选判断题（12 题）

<QuizCard
  id="1-1"
  title="整数直接赋给指针"
  type="tf"
  tag="概念必考"
  answer="F"
  explanation="不能把普通整数（如 1000）直接赋给指针变量当作地址，指针变量只能赋以有效变量的地址、同类型指针或空指针 NULL（0）。"
>
`int *p = 1000;` 后，指针变量 `p` 指向地址为 `1000` 的变量。
</QuizCard>

<QuizCard
  id="1-2"
  title="指针定义语法陷阱"
  type="tf"
  tag="超高频"
  answer="F"
  explanation="星号 * 只修饰紧跟其后的标识符 p，因此这里只定义了 1 个指针变量 p，而 q 和 r 都是普通的 int 变量。定义 3 个指针应写 int *p, *q, *r;。"
>
`int *p, q, r;` 定义了 3 个指针变量。
</QuizCard>

<QuizCard
  id="1-4"
  title="不同类型指针互赋"
  type="tf"
  tag="概念辨析"
  answer="F"
  explanation="不同类型的指针变量（如 int * 与 double *）步长和解释方式不同，不能直接相互赋值，需要通过强制类型转换。"
>
不同类型的指针变量是可以直接相互赋值的。
</QuizCard>

<QuizCard
  id="1-5"
  title="野指针解引用"
  type="tf"
  tag="必防崩溃"
  answer="F"
  explanation="p 未初始化，里面存放的是随机垃圾地址（野指针），直接执行 *p = 50 会向未知内存写入数据，导致运行时崩溃（段错误）。"
>
`int *p; *p = 50;` 执行时，不会有任何错误。
</QuizCard>

<QuizCard
  id="1-6"
  title="指针作函数参数"
  type="tf"
  answer="T"
  explanation="传递变量地址（指针）并在被调函数内通过解引用 *p 修改该内存单元，即可改变主调函数中对应实参的值。"
>
要通过函数调用来改变主调函数中某个变量的值，可以把指针作为函数的参数。
</QuizCard>

<QuizCard
  id="1-7"
  title="多指针参数的绝对化表述"
  type="tf"
  tag="审题坑"
  answer="F"
  explanation="说法过于绝对：如果在函数内部只修改形参指针本身的指向（如 swap3），或者只读不写 *p，函数并不会“带回”多个值。"
>
只要将多个指针作为函数的参数，函数就一定会返回多个值。
</QuizCard>

<QuizCard
  id="1-8"
  title="数组名与基地址"
  type="tf"
  answer="T"
  explanation="数组在内存中连续存放，其首元素地址即为数组的基地址；数组名在表达式中代表指向首元素的地址常量。"
>
数组的基地址是在内存中存储数组的起始位置，数组名本身就是一个地址即指针值。
</QuizCard>

<QuizCard
  id="1-9"
  title="数组名不能自赋值"
  type="tf"
  tag="超高频"
  answer="F"
  explanation="p 是指针变量，p = a + 1; 合法；但数组名 a 是地址常量，不能出现在赋值号左边，a = a + 1; 会直接编译报错！"
>
对于定义 `int a[10], *p = a;`，语句 `p = a + 1;` 和 `a = a + 1;` 都是合法的。
</QuizCard>

<QuizCard
  id="1-10"
  title="指针关系运算限制"
  type="tf"
  answer="F"
  explanation="只有指向同一类型（且在语义上通常指向同一数组）的两个指针才能用关系运算符比较前后位置，任意不同类型指针不能直接比较。"
>
两个任意类型的指针可以使用关系运算符比较大小。
</QuizCard>

<QuizCard
  id="1-13"
  title="字符串常量的本质"
  type="tf"
  answer="T"
  explanation="双引号字符串常量存放在静态只读常量区，在表达式中代表指向该字符串首字符的地址（指针常量），因此 'ABCD' + 1 这样的写法才合法。"
>
字符串常量实质上是一个指向该字符串首字符的指针常量。
</QuizCard>

<QuizCard
  id="1-14"
  title="printf 的 %s 参数"
  type="tf"
  answer="T"
  explanation="%s 需要的是一个以 '\0' 结尾的字符序列首地址，字符数组名、指向合法字符串的字符指针和字符串常量本质都提供 char * 首地址。"
>
调用 `printf` 函数 `%s` 输出字符串时，字符数组名、字符指针和字符串常量都可以作为输出参数。
</QuizCard>

<QuizCard
  id="1-15"
  title="strcmp 比较规则"
  type="tf"
  tag="易错"
  answer="F"
  explanation="strcmp 从头开始按字符的 ASCII 码逐个比较，遇到第一个不同字符即分出大小，与长度无关！例如 'b' > 'aaaa'。"
>
调用 `strcmp` 函数比较字符串大小时，通常较长的字符串会较大。
</QuizCard>

---

## 二、精选单选题（14 题）

<QuizCard
  id="2-2"
  title="同类型指针禁止的运算"
  type="choice"
  tag="必背"
  :options="q.c2_2"
  answer="A"
  explanation="同类型指针可以赋值(=)、判等/比较(==)、相减(- 得到元素个数)，但两个地址相加(+)没有任何内存意义，C 语言禁止指针相加！"
>
以下选项中，对基本类型相同的指针变量**不能**进行运算的运算符是（ ）。
</QuizCard>

<QuizCard
  id="2-3"
  title="双指针传参追踪"
  type="choice"
  :options="q.c2_3"
  answer="C"
  explanation="fun(&x, &y) 先打印 *x 和 *y 即 12，然后把主函数的 x 改为 3、y 改为 4；回到 main 后打印 x, y 即 34，合起来输出 1234。"
>
下面程序的输出结果是（ ）。

```c
#include <stdio.h>
void fun(int *x, int *y)
{
    printf("%d%d", *x, *y);
    *x = 3;
    *y = 4;
}
int main(void)
{
    int x = 1, y = 2;
    fun(&x, &y);
    printf("%d%d", x, y);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-4"
  title="混合传址与传值追踪（对比 2-3）"
  type="choice"
  tag="易错对比"
  :options="q.c2_4"
  answer="D"
  hint="特别注意实参顺序是 fun(&y, x)，且第二个参数不是指针！"
  explanation="调用 fun(&y, x)：形参 x 指向主函数的 y(2)，形参 y 收到主函数 x(1) 的副本。函数内先打印 *x, y 即 21；*x = 3 把主函数的 y 改成 3，而 y = 4 只改了局部副本不影响主函数的 x(1)。回到 main 打印 x, y 即 13，最终输出 2113。"
>
下面程序的输出结果是（ ）。

```c
#include <stdio.h>
void fun(int *x, int y)
{
    printf("%d%d", *x, y);
    *x = 3;
    y = 4;
}
int main(void)
{
    int x = 1, y = 2;
    fun(&y, x);
    printf("%d%d", x, y);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-5"
  title="冒泡排序第 3 趟状态"
  type="choice"
  tag="教材 8.3"
  :options="q.c2_5"
  answer="C"
  explanation="第1趟(6沉底): 4 5 3 2 1 6；第2趟(5沉底): 4 3 2 1 5 6；第3趟(4沉底): 3 2 1 4 5 6。"
>
用冒泡排序对 `4, 5, 6, 3, 2, 1` 进行从小到大排序，**第三趟**排序后的状态为（ ）。
</QuizCard>

<QuizCard
  id="2-6"
  title="偏移指针下标访问"
  type="choice"
  :options="q.c2_6"
  answer="C"
  explanation="p 指向 a[3]，p[2] 等价于 *(p + 2) 即 a[3 + 2] = a[5] = 5。"
>
下列程序的输出结果是（ ）。

```c
#include <stdio.h>
int main(void)
{
    int a[10] = {0,1,2,3,4,5,6,7,8,9}, *p = a + 3;
    printf("%d", p[2]);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-7"
  title="双字符串指针逐位比较"
  type="choice"
  tag="细心题"
  :options="q.c2_7"
  answer="D"
  hint="把两个字符串按 0~6 对齐写出来：p r o g r a m vs l a n g u a g"
  explanation="下标 0~6 逐位对比：0(p/l), 1(r/a), 2(o/n), 3(g==g 输出 g), 4(r/u), 5(a==a 输出 a), 6(m/g)。因此输出 ga。"
>
以下程序的输出结果是（ ）。

```c
int main(void)
{
    char a[] = "programming", b[] = "language";
    char *p1 = a, *p2 = b;
    int i;
    for (i = 0; i < 7; i++) {
        if (*(p1 + i) == *(p2 + i)) {
            printf("%c", *(p1 + i));
        }
    }
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-8"
  title="指针解析前缀数字"
  type="choice"
  :options="q.c2_8"
  answer="C"
  explanation="while 条件只要遇到非数字字符就立即终止循环！读完 '6'（n=6）和 '1'（n=61）后遇到 '*'，循环立刻结束返回 61。"
>
以下程序的输出结果是（ ）。

```c
int fun(char s[])
{
    int n = 0;
    while (*s <= '9' && *s >= '0') {
        n = 10 * n + *s - '0';
        s++;
    }
    return n;
}
int main(void)
{
    char s[10] = {'6', '1', '*', '4', '*', '9', '*', '0', '*'};
    printf("%d\n", fun(s));
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-11"
  title="(*px)++ 与函数修改实参"
  type="choice"
  tag="超高频"
  :options="q.c2_11"
  answer="A"
  explanation="f(px) 把 x 改为 5；(*px)++ 是先取 *px 的值 5 输出 5#，再把 x 自增为 6；最后打印 x 输出 6，合起来是 5#6。"
>
下面程序的输出结果是（ ）。

```c
void f(int *p) { *p = 5; }
int main(void)
{
    int x = 10, *px = &x;
    f(px);
    printf("%d#", (*px)++);
    printf("%d\n", x);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-12"
  title="指针形参连续三次调用"
  type="choice"
  :options="q.c2_12"
  answer="B"
  explanation="注意是 y - x（第二个参数减第一个参数）！a = 5 - 10 = -5；b = a - 7 = -12；c = b - a = -12 - (-5) = -7。"
>
以下程序的运行结果是（ ）。

```c
#include <stdio.h>
void sub(int x, int y, int *z)
{
    *z = y - x;
}
int main(void)
{
    int a, b, c;
    sub(10, 5, &a);
    sub(7, a, &b);
    sub(a, b, &c);
    printf("%d,%d,%d\n", a, b, c);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="2-13"
  title="数组元素的指针引用辨析"
  type="choice"
  :options="q.c2_13"
  answer="C"
  explanation="p + i 表示的是第 i 个元素的地址而不是元素本身的值！其余三项都正确引用了元素 a[i]（B 项中 p - a = 0，故 a[0 + i] 即 a[i]）。"
>
若有定义 `int a[] = {0,1,2,3,4,5,6,7,8,9}, *p = a, i;`（`0 <= i <= 9`），下列对数组元素的**错误**引用是（ ）。
</QuizCard>

<QuizCard
  id="2-14"
  title="*++p 前缀自增优先级"
  type="choice"
  tag="优先级必考"
  :options="q.c2_14"
  answer="B"
  explanation="* 与 ++ 同优先级且右结合，*++p 等价于 *(++p)：先把 p 从 a+3 移到 a+4，再解引用取 a[4] = 4。"
>
若有定义 `int a[10] = {0,1,2,3,4,5,6,7,8,9}, *p = a + 3;`，则 `printf("%d", *++p);` 输出（ ）。
</QuizCard>

<QuizCard
  id="2-15"
  title="字符数组名 vs 字符指针"
  type="choice"
  :options="q.c2_15"
  answer="D"
  explanation="s 是数组名（地址常量，占 6 字节含 '\0'），p 是指针变量（存地址），字符串有效长度为 5，因此 A、B、C 均错，只有 *p == s[0] == 'c' 正确。"
>
若有定义 `char s[] = "china"; char *p; p = s;`，则以下叙述正确的是（ ）。
</QuizCard>

<QuizCard
  id="2-16"
  title="姊妹题 A：*p++ 写在 while 条件里"
  type="choice"
  tag="最易翻车！"
  :options="q.c2_16"
  answer="B"
  hint="仔细跟踪：每次执行 while(*p++ != 'u') 判断完后，进入循环体之前 p 已经指向哪一个字符了？"
  explanation="第1轮比较 'l' != 'u' 后 p 已移到 'a'，打印 A；第2轮比 'a' 移到 'n' 打印 N；第3轮比 'n' 移到 'g' 打印 G；第4轮比 'g' 移到 'u' 打印 U；第5轮比 'u' == 'u' 退出！所以输出 ANGU（漏了 L、多了 U）。"
>
下面程序段的运行结果是（ ）。

```c
char s[] = "language", *p = s;
while (*p++ != 'u') {
    printf("%c", *p - 'a' + 'A');
}
```
</QuizCard>

<QuizCard
  id="2-22"
  title="姊妹题 B：p++ 写在循环体末尾（对比 2-16）"
  type="choice"
  tag="对比 2-16"
  :options="q.c2_22"
  answer="C"
  explanation="先判断 *p != 'u'，进入循环体打印当前字符大写（-32）后才执行 p++，依次打印 L、A、N、G，遇到 'u' 时立刻停止，输出 LANG。"
>
下面程序段的运行结果是（ ）。

```c
char a[] = "language", *p;
p = a;
while (*p != 'u') {
    printf("%c", *p - 32);
    p++;
}
```
</QuizCard>

---

## 三、读程序写结果填空题（全套 6 题，必做！）

<QuizCard
  id="4-1"
  title="双指针指向同一变量"
  type="fill"
  :blanks="q.f4_1"
  explanation="q = p 使 q 和 p 都指向变量 m；*q = 2 把 m 改成 2，因此 *p 的值也是 2。"
>
执行以下程序段后，`*p` 的值为？

```c
int m = 1, *p = &m, *q;
q = p;
*q = 2;
```
</QuizCard>

<QuizCard
  id="4-2"
  title="循环结束后 *--p 回退取值"
  type="fill"
  tag="高频陷阱"
  :blanks="q.f4_2"
  hint="第二个循环结束后，pa 和 pb 停留在下标 3 的位置（数组末元素后面一位）！"
  explanation="第一轮后 a={0,1,2}、b={0,2,4}；第二轮加上 i(0,1,2) 后 a={0,2,4}、b={0,3,6}，循环退出时 pa 指向 a[3]、pb 指向 b[3]。*--pa 先退到 a[2]=4，*--pb 退到 b[2]=6，输出 4 6。"
>
下面程序段的输出结果是？

```c
int a[10], b[10], *pa, *pb, i;
pa = a; pb = b;
for (i = 0; i < 3; i++, pa++, pb++) { *pa = i; *pb = 2 * i; }
pa = &a[0]; pb = &b[0];
for (i = 0; i < 3; i++, pa++, pb++) { *pa = *pa + i; *pb = *pb + i; }
printf("%d %d", *--pa, *--pb);
```
</QuizCard>

<QuizCard
  id="4-3"
  title="指针遍历按奇偶下标改写字符串"
  type="fill"
  :blanks="q.f4_3"
  explanation="下标 i=0,2,4,6,8（对应字符 '1','3','5','7','9'）满足 i % 2 == 0 被改成 '*'，其余保持不变，输出 *2*4*6*8*。"
>
下面程序段的运行结果是？

```c
char a[] = "123456789", *p;
int i = 0;
p = a;
while (*p != '\0') {
    if (i % 2 == 0) {
        *p = '*';
    }
    p++;
    i++;
}
puts(a);
```
</QuizCard>

<QuizCard
  id="4-4"
  title="\0 截断与指针偏移"
  type="fill"
  tag="必考"
  :blanks="q.f4_4"
  hint="把每个字符（包括 \0！）按 0, 1, 2, ... 标出下标，看 p + 5 指向谁。"
  explanation="0:'a', 1:'b', 2:'c', 3:'\0', 4:'d', 5:'e', 6:'f', 7:'\0'。p+5 指向 'e'，%s 输出到下标 7 的 '\0' 停止，结果为 ef。"
>
下面程序段的输出结果是？

```c
char str[] = "abc\0def\0ghi", *p = str;
printf("%s", p + 5);
```
</QuizCard>

<QuizCard
  id="4-5"
  title="字符串常量偏移与 strcat 返回值"
  type="fill"
  tag="综合难题"
  :blanks="q.f4_5"
  hint="sp + 1 指向 'bcd'，'ABCD' + 1 指向 'BCD'，且 strcat 返回的是它的第一个参数地址！"
  explanation="strcat(sp + 1, 'ABCD' + 1) 把 'BCD' 拼到 'bcd' 末尾，使原数组 s 变成 'abcdBCD'，并返回第一个参数 sp + 1（指向 'b'），因此 puts 输出 bcdBCD。"
>
下面程序段的输出结果是？

```c
char s[20] = "abcd", *sp = s;
puts(strcat(sp + 1, "ABCD" + 1));
```
</QuizCard>

<QuizCard
  id="4-6"
  title="++(*p) 与 (*p)++ 连续运算"
  type="fill"
  tag="高频"
  :blanks="q.f4_6"
  explanation="k 初始为 5；i = ++(*p) 先让 k 变 6 再赋给 i(6)；j = (*p)++ 先把 6 赋给 j(6) 再让 k 变 7。最终输出 6 6 7。"
>
下面程序段的输出结果是？

```c
int i, j, k = 5, *p = &k;
i = ++(*p);
j = (*p)++;
printf("%d %d %d", i, j, k);
```
</QuizCard>

---

## 四、核心程序填空题（5 题，直接填代码核对）

<QuizCard
  id="5-2"
  title="查找最大元素和最小元素的下标"
  type="fill"
  tag="指针带回多值"
  :blanks="q.f5_2"
  hint="主函数数组有 10 个元素，需把 maxsub 和 minsub 的地址传进去；函数里更新的是 *maxsub 和 *minsub。"
  explanation="空 1 传入数组首地址、长度 10 及两个结果变量的地址：a, 10, &maxsub, &minsub；空 2 和空 3 通过解引用更新下标：*maxsub = i 和 *minsub = i。"
>
查找一维数组 `a` 的最大元素和最小元素的下标，分别存放在 `main()` 的 `maxsub` 和 `minsub` 中。

```c
#include <stdio.h>
void find(int *, int, int *, int *);

int main(void)
{
    int maxsub, minsub, a[] = {5, 3, 7, 9, 2, 0, 4, 1, 6, 8};
    find( ___1___ );
    printf("%d,%d\n", maxsub, minsub);
    return 0;
}

void find(int *a, int n, int *maxsub, int *minsub)
{
    int i;
    *maxsub = *minsub = 0;
    for (i = 1; i < n; i++) {
        if (a[i] > a[*maxsub]) {
            ___2___ ;
        }
        if (a[i] < a[*minsub]) {
            ___3___ ;
        }
    }
}
```
</QuizCard>

<QuizCard
  id="5-3"
  title="数组插值"
  type="fill"
  tag="数组后移"
  :blanks="q.f5_3"
  hint="当 i 在数组有效下标内（i < *n）时，从最后一个元素 *n-1 开始倒序往后挪一位到 i 为止。"
  explanation="空 1 判断 i < *n（否则走 else 插到末尾 *n）；空 2 倒序挪到 j >= i；空 3 把 a[j] 挪到 a[j+1]；空 4 把待插元素 x 放入 a[i]。"
>
函数 `insert()` 在一维数组 `a` 中将 `x` 插入到下标 `i`（`i >= 0`）之前；若 `i >=` 元素个数，则插到末尾。元素个数由指针 `n` 指向，插入后加 1。

```c
void insert(int a[], int *n, int x, int i)
{
    int j;
    if ( ___1___ ) {
        for (j = *n - 1; ___2___ ; j--) {
            ___3___ = a[j];
        }
    } else {
        i = *n;
    }
    a[i] = ___4___ ;
    (*n)++;
}
```
</QuizCard>

<QuizCard
  id="5-4"
  title="去首尾空格后双指针判断回文"
  type="fill"
  tag="经典必会"
  :blanks="q.f5_4"
  hint="p 从开头 s 往右跳过空格，q 从末尾 s + n - 1 往左跳过空格，最后只要 p < q 且 *p == *q 就向中间靠拢。"
  explanation="空 1 令 p = s；空 2 跳过前导空格 p++；空 3 令 q = s + n - 1 指向末字符；空 4 跳过尾随空格 q--；空 5 循环条件 p < q；空 6 右指针左移 q--。"
>
先消除输入字符串 `s` 的前后空格，再用双指针判断其是否为回文。

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char s[80], *p, *q;
    int n;

    gets(s);
    p = ___1___ ;
    while (*p == ' ') {
        ___2___ ;
    }
    n = strlen(s);
    q = ___3___ ;
    while (*q == ' ') {
        ___4___ ;
    }
    while ( ___5___ && *p == *q ) {
        p++;
        ___6___ ;
    }
    if (p < q) printf("NO\n");
    else printf("YES\n");
    return 0;
}
```
</QuizCard>

<QuizCard
  id="5-5"
  title="最大字符移位到串首"
  type="fill"
  tag="指针倒序移动"
  :blanks="q.f5_5"
  hint="找到更大字符时用 q 记录其地址；移动时从 q 往前倒着挪到 str，把每个前面的字符后移一位。"
  explanation="空 1 记录最大字符地址 q = p；空 2 只要还没退到串首 p > str 就继续把 *(p-1) 复制到 *p；空 3 指针前移 p--。（注：严格来说应在循环前先 q = str 初始化以防首字符就是最大值。）"
>
在字符串 `str` 中找出最大的字符，将该字符前的所有字符往后移动一位，再把最大字符放到首位（如 `"knowledge"` → `"wknoledge"`）。

```c
#include <stdio.h>

int main(void)
{
    char max, str[80], *p, *q;

    p = str;
    gets(p);
    max = *p;
    p++;
    while (*p != '\0') {
        if (max < *p) {
            max = *p;
            ___1___ ;
        }
        p++;
    }
    p = q;
    while ( ___2___ ) {
        *p = *(p - 1);
        ___3___ ;
    }
    *p = max;
    puts(p);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="5-6"
  title="每隔 3 个字符插入星号 *"
  type="fill"
  :blanks="q.f5_6"
  hint="每存满 3 个字符（cnt % 3 == 0）就在 s2[k] 放 '*' 并把 k 加 1；全部结束后别忘给 s2 补字符串结束符！"
  explanation="空 1 判断 cnt % 3 == 0；空 2 放入 '*' 后下标后移 k++；空 3 循环结束后必须手动补结束符 s2[k] = '\0'。"
>
将 `s1` 的所有字符传送到 `s2` 中，每传送 3 个字符就多存放一个 `*`（如 `"abcdefg"` → `"abc*def*g"`）。

```c
#include <stdio.h>

int main(void)
{
    char s1[80], s2[80], *p = s1;
    int cnt = 0, k = 0;

    gets(p);
    while (*p != '\0') {
        s2[k] = *p;
        k++;
        p++;
        cnt++;
        if ( ___1___ ) {
            s2[k] = '*';
            ___2___ ;
        }
    }
    ___3___ ;
    puts(s2);
    return 0;
}
```
</QuizCard>

---

## 五、精选多文件程序填空题（4 题，直接填代码核对）

<QuizCard
  id="9-8"
  title="数组区间冒泡排序（教材 8.3 核心！）"
  type="fill"
  tag="指针偏移传子数组"
  :blanks="q.f9_8"
  hint="空 3 最精彩：怎样把从下标 m 开始的 n 个元素交给只接收 (int *array, int n) 的 sort 函数？"
  explanation="空 1 内层冒泡上界 j < n - i；空 2 交换相邻元素 array[j] = array[j+1]；空 3 传入偏移后的指针 sort(a + m, n)（或 sort(&a[m], n)），完美体现指针与数组的关系！"
>
从数组 `a` 下标为 `m` 的元素起，对连续 `n` 个元素进行递增冒泡排序（例如 `a = {6,5,7,1,3,5,3,2,9,8}`，输入 `2 6` → 输出 `6 5 1 2 3 3 5 7 9 8`）。

```c
#include <stdio.h>

void sort(int *array, int n)
{
    int i, j, t;
    for (i = 1; i < n; i++)
        for (j = 0; ___1___ ; j++)
            if (array[j] > array[j + 1]) {
                t = array[j];
                ___2___ ;
                array[j + 1] = t;
            }
}

int main(void)
{
    int i, m, n, a[10] = {6, 5, 7, 1, 3, 5, 3, 2, 9, 8};
    scanf("%d%d", &m, &n);
    ___3___ ;
    for (i = 0; i < 10; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```
</QuizCard>

<QuizCard
  id="9-1"
  title="在 a[i] 处插入子串 s"
  type="fill"
  tag="5空综合"
  :blanks="q.f9_1"
  hint="特别注意空 3！为了把原字符串末尾的 '\0' 也一并往后挪动，j 应该从 alen 开始而不是 alen - 1！"
  explanation="空 1 形参 char a[]（或 char *a）；空 2 求子串长度 slen = strlen(s)；空 3 j = alen（必须带上末尾 '\0' 一起右移，因为 main 先把 a 全填成了 'A'！）；空 4 填入子串 a[i+j] = s[j]；空 5 传入实参 s。"
>
输入 `a`、`i`、`s`，`insert()` 将 `s` 插入到 `a[i]` 处（例如输入 `ABCDEFG 3 xyz` → 输出 `ABCxyzDEFG`）。

```c
#include <stdio.h>
#include <string.h>

void insert( ___1___ , int i, char s[])
{
    int alen, slen, j;
    ___2___ ;
    alen = strlen(a);
    for ( ___3___ ; j >= i; j--) {
        a[j + slen] = a[j];
    }
    for (j = 0; j < slen; j++) {
        ___4___ ;
    }
}

int main(void)
{
    char a[100], s[100];
    int i;
    for (i = 0; i < sizeof(a); i++) a[i] = 'A';
    scanf("%s %d %s", a, &i, s);
    insert(a, i, ___5___ );
    puts(a);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="9-9"
  title="字符串中出现次数最多的字符"
  type="fill"
  tag="频次统计"
  :blanks="q.f9_9"
  hint="s1[] 用来按首次出现顺序去重保存字符，a[] 对应保存每个字符出现的次数；空 1 注意用括号包住赋值！"
  explanation="空 1 逐字符读到 '#' 结束：(s[i] = getchar()) != '#'；空 2 补结束符 '\0'；空 3 在已记录字符表 s1 中查找 s1[k] == s[i]；空 4 找到后对应计数 a[k]++；空 5 找最大频次 a[k] > max。"
>
输入以 `#` 结束的字符串，按输入出现顺序输出出现次数最多的所有字符，空格后输出最大次数（例如 `AAAaaBbb0123cc6669a#` → `Aa6 3`）。

```c
#include <stdio.h>

int main(void)
{
    char s[80], s1[80] = {0};
    int i = 0, max = 0, a[80] = {0}, flag, j, k;

    while ( ___1___ )
        i++;
    s[i] = ___2___ ;
    j = 0;
    for (i = 0; s[i] != '\0'; i++) {
        flag = 1;
        for (k = 0; k < j; k++) {
            if ( ___3___ == s[i] ) {
                flag = 0;
                ___4___ ;
                break;
            }
        }
        if (flag) {
            s1[j] = s[i]; a[j]++; j++;
        }
    }
    for (k = 0; k < j; k++)
        if ( ___5___ )
            max = a[k];
    for (k = 0; k < j; k++)
        if (a[k] == max)
            printf("%c", s1[k]);
    printf(" %d\n", max);
    return 0;
}
```
</QuizCard>

<QuizCard
  id="9-7"
  title="输出 1 + 12 + 123 + ... + 1...n 的和"
  type="fill"
  tag="连续赋值技巧"
  :blanks="q.f9_7"
  hint="题目禁用逗号表达式！利用 C 语言赋值表达式的返回值特性（从右向左），可以用一句 t = sum = 0 初始化，并用 sum += t = t * 10 + i 同时更新当前项和总和。"
  explanation="空 1 连等初始化 t = sum = 0；空 2 循环条件 i <= n；空 3 先更新当前项 t = t * 10 + i 再累加到 sum：sum += t = t * 10 + i。"
>
输入 `n`（`1 <= n <= 9`），输出 `1 + 12 + 123 + ... + 1...n`（如输入 `3` → `136`，输入 `6` → `137171`）。注意空 1 和空 3 **禁止使用逗号表达式**。

```c
#include <stdio.h>

int main(void)
{
    int i, n, s, sum, t;
    scanf("%d", &n);
    s = 0;
    ___1___ ;
    for (i = 1; ___2___ ; i++) {
        ___3___ ;
        s = s + t;
    }
    printf("%d\n", sum);
    return 0;
}
```
</QuizCard>

---

## 六、必手敲函数题（8 题）与编程大题（4 题）

> **刷题方法**：点击每题代码框右上角「复制」按钮，贴到本地编译器（Dev-C++ / VS Code）自己补完代码并跑通样例，写完再展开折叠栏核对思路和参考代码！

### 函数题 1（`6-6`）：拆分实数的整数与小数部分

- **要求**：将实数 `x`（`0 <= x < 10000`）拆分为整数部分 `*intpart` 与小数部分 `*fracpart`。
- **样例**：输入 `2.718` → 输出 `The integer part is 2` / `The fractional part is 0.718`

```c
#include <stdio.h>

void splitfloat(float x, int *intpart, float *fracpart);

int main(void)
{
    float x, fracpart;
    int intpart;
    scanf("%f", &x);
    splitfloat(x, &intpart, &fracpart);
    printf("The integer part is %d\n", intpart);
    printf("The fractional part is %g\n", fracpart);
    return 0;
}

/* 请在下面实现 splitfloat 函数 */
```

::: details 查看参考代码与坑点
```c
void splitfloat(float x, int *intpart, float *fracpart)
{
    *intpart = (int)x;
    *fracpart = x - *intpart;
}
```
- **坑点**：别漏写解引用符号 `*`，也别写成 `intpart = (int)x`。
:::

---

### 函数题 2（`6-4`）：使用函数的选择法排序

- **要求**：用选择法将数组 `a` 中 `n` 个元素按升序排列。
- **样例**：输入 `4` / `5 1 7 6` → 输出 `After sorted the array is: 1 5 6 7`

```c
#include <stdio.h>
#define MAXN 10

void sort(int a[], int n);

int main(void)
{
    int i, n, a[MAXN];
    scanf("%d", &n);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    sort(a, n);
    printf("After sorted the array is:");
    for (i = 0; i < n; i++) printf(" %d", a[i]);
    printf("\n");
    return 0;
}

/* 请在下面实现 sort 函数 */
```

::: details 查看参考代码
```c
void sort(int a[], int n)
{
    int i, j, idx, t;
    for (i = 0; i < n - 1; i++) {
        idx = i;
        for (j = i + 1; j < n; j++) {
            if (a[j] < a[idx]) idx = j;
        }
        t = a[i]; a[i] = a[idx]; a[idx] = t;
    }
}
```
:::

---

### 函数题 3（`6-5`）：数组循环右移

- **要求**：数组 `a` 存有 `n`（`> 0`）个整数，循环右移 `m`（`>= 0`）个位置，结果仍存于 `a[]`。
- **样例**：输入 `6 2` / `1 2 3 4 5 6` → 输出 `5 6 1 2 3 4`

```c
#include <stdio.h>
#define MAXN 10

void ArrayShift(int a[], int n, int m);

int main(void)
{
    int a[MAXN], n, m, i;
    scanf("%d %d", &n, &m);
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    ArrayShift(a, n, m);
    for (i = 0; i < n; i++) {
        if (i != 0) printf(" ");
        printf("%d", a[i]);
    }
    printf("\n");
    return 0;
}

/* 请在下面实现 ArrayShift 函数 */
```

::: details 看一点思路提示
1. 第一件事一定是 **`m = m % n;`**（防止 `m >= n`！）。
2. 可以用临时数组 `tmp[(i + m) % n] = a[i]` 再拷回，或者做 `m` 次“每次右移 1 位”，也可以用“三次局部逆序法”原地 $O(1)$ 空间完成！
:::

::: details 查看参考代码（推荐三次逆序 / 辅助数组两种写法）
```c
/* 写法一：直观好写不易错 */
void ArrayShift(int a[], int n, int m)
{
    int tmp[100], i;
    m %= n;
    for (i = 0; i < n; i++) {
        tmp[(i + m) % n] = a[i];
    }
    for (i = 0; i < n; i++) {
        a[i] = tmp[i];
    }
}
```
:::

---

### 函数题 4（`6-8`）：使用函数实现字符串部分复制（`strmcpy`）

- **要求**：将 `t` 中从第 `m` 个字符（1-based）开始的全部字符复制到 `s` 中；若 `m` 超过字符串长度，则 `s` 为空串。
- **样例**：输入 `7` / `happy new year` → 输出 `new year`

```c
#include <stdio.h>
#define MAXN 20

void strmcpy(char *t, int m, char *s);

int main(void)
{
    char t[MAXN], s[MAXN];
    int m, i = 0;
    scanf("%d\n", &m);
    while ((t[i] = getchar()) != '\n' && i < MAXN - 1) i++;
    t[i] = '\0';
    strmcpy(t, m, s);
    printf("%s\n", s);
    return 0;
}

/* 请在下面实现 strmcpy 函数 */
```

::: details 看一点思路提示
先算 `t` 的长度 `len`（或者让 `t` 往后走 `m - 1` 步时边走边检查是否碰到 `'\0'`）。若 `m <= 0` 或 `m > len`，直接 `*s = '\0'; return;`！
:::

::: details 查看参考代码
```c
void strmcpy(char *t, int m, char *s)
{
    int len = 0;
    while (t[len] != '\0') len++;
    if (m <= 0 || m > len) {
        *s = '\0';
        return;
    }
    t += m - 1;
    while (*t != '\0') {
        *s++ = *t++;
    }
    *s = '\0';
}
```
:::

---

### 函数题 5（`6-10`）：删除指定字符（`delchar`）

- **要求**：将字符串 `str` 中出现的所有字符 `c` 原地删除。
- **样例**：输入 `a` / `happy new year` → 输出 `hppy new yer`

```c
#include <stdio.h>
#define MAXN 20

void delchar(char *str, char c);

int main(void)
{
    char str[MAXN], c;
    int i = 0;
    scanf("%c\n", &c);
    while ((str[i] = getchar()) != '\n' && i < MAXN - 1) i++;
    str[i] = '\0';
    delchar(str, c);
    printf("%s\n", str);
    return 0;
}

/* 请在下面实现 delchar 函数 */
```

::: details 查看参考代码
```c
void delchar(char *str, char c)
{
    char *p = str, *q = str;
    while (*p != '\0') {
        if (*p != c) {
            *q++ = *p;
        }
        p++;
    }
    *q = '\0';
}
```
:::

---

### 函数题 6（`6-11`）：字符串的连接（`str_cat`）

- **要求**：将字符串 `t` 拼接到 `s` 末尾，并**返回 `s` 的首地址**。
- **样例**：输入 `abc` / `def` → 输出两行 `abcdef`

```c
#include <stdio.h>
#define MAXS 10

char *str_cat(char *s, char *t);

int main(void)
{
    char str1[MAXS + MAXS], str2[MAXS], *p;
    scanf("%s%s", str1, str2);
    p = str_cat(str1, str2);
    printf("%s\n%s\n", p, str1);
    return 0;
}

/* 请在下面实现 str_cat 函数 */
```

::: details 查看参考代码与坑点
```c
char *str_cat(char *s, char *t)
{
    char *p = s;          /* 必须保留原首地址 s 用于返回！ */
    while (*p != '\0') p++;
    while (*t != '\0') {
        *p++ = *t++;
    }
    *p = '\0';
    return s;
}
```
- **常见错误**：直接拿形参 `s++` 往后走，最后 `return s;` 返回的就变成了末尾的空串！
:::

---

### 函数题 7（`6-12`）：纯指针实现字符串逆序

- **要求**：对 `p` 指向的字符串原地逆序。**禁止定义任何数组，禁止调用任何字符串库函数！**
- **样例**：输入 `Hello World!` → 输出 `!dlroW olleH`

```c
#include <stdio.h>
#define MAXS 20

void f(char *p);

int main(void)
{
    char s[MAXS];
    int i = 0;
    while ((s[i] = getchar()) != '\n' && i < MAXS - 1) i++;
    s[i] = '\0';
    f(s);
    printf("%s\n", s);
    return 0;
}

/* 请在下面实现 f 函数（禁数组、禁 <string.h>） */
```

::: details 查看参考代码
```c
void f(char *p)
{
    char *q = p, ch;
    if (*p == '\0') return;  /* 防止空串时 q-- 越界 */
    while (*q != '\0') q++;
    q--;
    while (p < q) {
        ch = *p;
        *p = *q;
        *q = ch;
        p++;
        q--;
    }
}
```
:::

---

### 函数题 8（`6-5`）：判断回文字符串（`palindrome`）

- **要求**：若是回文返回 `true`，否则返回 `false`。
- **样例**：`thisistrueurtsisiht` → `Yes`；`thisisnottrue` → `No`

```c
#include <stdio.h>
#include <string.h>
#define MAXN 20

typedef enum { false, true } bool;
bool palindrome(char *s);

int main(void)
{
    char s[MAXN];
    scanf("%s", s);
    if (palindrome(s) == true) printf("Yes\n");
    else printf("No\n");
    return 0;
}

/* 请在下面实现 palindrome 函数 */
```

::: details 查看参考代码
```c
bool palindrome(char *s)
{
    char *p = s, *q = s + strlen(s) - 1;
    while (p < q) {
        if (*p != *q) return false;
        p++;
        q--;
    }
    return true;
}
```
:::

---

### 编程大题精选（4 题）

#### 编程题 1（`7-1`）：输出学生成绩（动态内存分配必练！）
- **要求**：第 1 行输入正整数 `N`，第 2 行输入 `N` 个成绩（空格分隔），**使用 `malloc` 或 `calloc` 动态分配内存**，输出平均成绩、最高成绩、最低成绩（均保留 2 位小数），最后 `free`。
- **样例输入**：`3` / `85 90 95`
- **样例输出**：
  ```text
  average = 90.00
  max = 95.00
  min = 85.00
  ```

::: details 查看参考代码
（完整模板已写在 [第8章 8.5 节](/cs/c-programming/ch08-pointers#_2-标准安全使用四步模板-pta-7-1-必背)，注意 `max = min = p[0]` 不要初始化成 `0`！）
:::

#### 编程题 2（`7-3`）：字符串排序
- **要求**：输入 5 个由空格分隔的非空字符串（每个长度 `< 80`），按字典序从小到大排序输出，第一行输出 `After sorted:`，之后每行一个字符串。
- **样例输入**：`red yellow blue black white`
- **样例输出**：`After sorted:` / `black` / `blue` / `red` / `white` / `yellow`

::: details 查看参考代码
```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char s[5][80], tmp[80];
    int i, j;
    for (i = 0; i < 5; i++) scanf("%s", s[i]);

    for (i = 0; i < 4; i++) {
        for (j = 0; j < 4 - i; j++) {
            if (strcmp(s[j], s[j + 1]) > 0) {
                strcpy(tmp, s[j]);
                strcpy(s[j], s[j + 1]);
                strcpy(s[j + 1], tmp);
            }
        }
    }
    printf("After sorted:\n");
    for (i = 0; i < 5; i++) printf("%s\n", s[i]);
    return 0;
}
```
:::

#### 编程题 3（`7-4`）：IP 地址转换
- **要求**：将 32 位二进制字符串转换为点分十进制 IP 地址（4 段每段 8 位，用 `.` 隔开）。
- **样例输入**：`11001100100101000001010101110010`
- **样例输出**：`204.148.21.114`

::: details 查看参考代码
```c
#include <stdio.h>

int main(void)
{
    char s[40];
    int i, j, val;
    scanf("%s", s);
    for (i = 0; i < 4; i++) {
        val = 0;
        for (j = 0; j < 8; j++) {
            val = val * 2 + (s[i * 8 + j] - '0');
        }
        if (i > 0) printf(".");
        printf("%d", val);
    }
    printf("\n");
    return 0;
}
```
:::

#### 编程题 4（`7-5`）：找最长的字符串
- **要求**：第 1 行正整数 `N`，随后 `N` 行每行一个长度 `< 80` 的非空字符串，输出最长的字符串（长度相同时输出先输入的），格式：`The longest is: 最长的字符串`。
- **样例输入**：`5` / `li` `wang` `zhang` `jin` `xiang` → **输出**：`The longest is: zhang`

::: details 查看参考代码
```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    int n, i;
    char s[80], longest[80];
    scanf("%d", &n);
    scanf("%s", longest);
    for (i = 1; i < n; i++) {
        scanf("%s", s);
        if (strlen(s) > strlen(longest)) { /* 严格大于，保证等长保留先输入的 */
            strcpy(longest, s);
        }
    }
    printf("The longest is: %s\n", longest);
    return 0;
}
```
:::

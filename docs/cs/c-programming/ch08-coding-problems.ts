import type { ForbiddenRule, TestCase } from '../../.vitepress/utils/cJudge'

export interface CodingProblemSpec {
  id: string
  title: string
  mode: 'function' | 'program'
  tag?: string
  starterCode: string
  judgeHeader?: string
  judgeMain?: string
  judgePreview?: string
  cases: TestCase[]
  forbiddenRules?: ForbiddenRule[]
  hint?: string
  solutionCode: string
  solutionNotes?: string
}

export const ch08CodingProblems: Record<string, CodingProblemSpec> = {
  p6_6: {
    id: '6-6',
    title: '拆分实数的整数与小数部分',
    mode: 'function',
    tag: '指针带回多值',
    starterCode: `void splitfloat(float x, int *intpart, float *fracpart)
{
    // 在此编写你的代码
}`,
    judgeHeader: `void splitfloat(float x, int *intpart, float *fracpart);`,
    judgeMain: `int __study_judge_main__(void)
{
    float x, fracpart;
    int intpart;
    if (scanf("%f", &x) != 1) return 0;
    splitfloat(x, &intpart, &fracpart);
    printf("The integer part is %d\\n", intpart);
    printf("The fractional part is %g\\n", fracpart);
    return 0;
}`,
    judgePreview: `#include <stdio.h>
void splitfloat(float x, int *intpart, float *fracpart);

int main(void)
{
    float x, fracpart;
    int intpart;
    scanf("%f", &x);
    splitfloat(x, &intpart, &fracpart);
    printf("The integer part is %d\\n", intpart);
    printf("The fractional part is %g\\n", fracpart);
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '2.718\n',
        expected: 'The integer part is 2\nThe fractional part is 0.718'
      },
      {
        name: '纯小数',
        input: '0.25\n',
        expected: 'The integer part is 0\nThe fractional part is 0.25'
      },
      {
        name: '无小数部分整数',
        input: '125\n',
        expected: 'The integer part is 125\nThe fractional part is 0'
      },
      {
        name: '零值边界',
        input: '0\n',
        expected: 'The integer part is 0\nThe fractional part is 0'
      },
      {
        name: '较大实数',
        input: '9876.5\n',
        expected: 'The integer part is 9876\nThe fractional part is 0.5'
      }
    ],
    hint: '整数部分用强制类型转换 (int)x，通过 *intpart = ... 写回；小数部分为 x - *intpart，通过 *fracpart = ... 写回。',
    solutionCode: `void splitfloat(float x, int *intpart, float *fracpart)
{
    *intpart = (int)x;
    *fracpart = x - *intpart;
}`,
    solutionNotes: '注意必须通过 *intpart 和 *fracpart 解引用写回结果，不能直接给指针变量本身赋值。'
  },

  p6_4: {
    id: '6-4',
    title: '使用函数的选择法排序',
    mode: 'function',
    tag: '必背排序',
    starterCode: `void sort(int a[], int n)
{
    // 使用选择法将 a[0..n-1] 升序排列
}`,
    judgeHeader: `#define MAXN 100
void sort(int a[], int n);`,
    judgeMain: `int __study_judge_main__(void)
{
    int i, n, a[MAXN];
    if (scanf("%d", &n) != 1) return 0;
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    sort(a, n);
    printf("After sorted the array is:");
    for (i = 0; i < n; i++) printf(" %d", a[i]);
    printf("\\n");
    return 0;
}`,
    judgePreview: `#include <stdio.h>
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
    printf("\\n");
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '4\n5 1 7 6\n',
        expected: 'After sorted the array is: 1 5 6 7'
      },
      {
        name: '含负数与重复元素',
        input: '6\n-3 5 0 -3 8 2\n',
        expected: 'After sorted the array is: -3 -3 0 2 5 8'
      },
      {
        name: '完全逆序',
        input: '5\n9 7 5 3 1\n',
        expected: 'After sorted the array is: 1 3 5 7 9'
      },
      {
        name: '单元素边界',
        input: '1\n42\n',
        expected: 'After sorted the array is: 42'
      }
    ],
    hint: '外层 i 从 0 到 n-2，假设 idx = i 为最小元素下标，内层 j 从 i+1 到 n-1 找更小值更新 idx，最后交换 a[i] 与 a[idx]。',
    solutionCode: `void sort(int a[], int n)
{
    int i, j, idx, t;
    for (i = 0; i < n - 1; i++) {
        idx = i;
        for (j = i + 1; j < n; j++) {
            if (a[j] < a[idx]) idx = j;
        }
        t = a[i];
        a[i] = a[idx];
        a[idx] = t;
    }
}`,
    solutionNotes: '数组名作为函数参数传递首地址，在函数内修改 a[i] 会直接作用于主函数中的原数组。'
  },

  p6_5_shift: {
    id: '6-5-shift',
    title: '数组循环右移',
    mode: 'function',
    tag: '必防 m >= n',
    starterCode: `void ArrayShift(int a[], int n, int m)
{
    // 将长度为 n 的数组 a 循环右移 m 位
}`,
    judgeHeader: `#define MAXN 100
void ArrayShift(int a[], int n, int m);`,
    judgeMain: `int __study_judge_main__(void)
{
    int a[MAXN], n, m, i;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (i = 0; i < n; i++) scanf("%d", &a[i]);
    ArrayShift(a, n, m);
    for (i = 0; i < n; i++) {
        if (i != 0) printf(" ");
        printf("%d", a[i]);
    }
    printf("\\n");
    return 0;
}`,
    judgePreview: `#include <stdio.h>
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
    printf("\\n");
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '6 2\n1 2 3 4 5 6\n',
        expected: '5 6 1 2 3 4'
      },
      {
        name: 'm > n 越界陷阱',
        input: '5 8\n10 20 30 40 50\n',
        expected: '30 40 50 10 20'
      },
      {
        name: 'm = 0 不移动',
        input: '4 0\n1 2 3 4\n',
        expected: '1 2 3 4'
      },
      {
        name: 'm = n 整周期',
        input: '4 4\n7 8 9 10\n',
        expected: '7 8 9 10'
      },
      {
        name: '单元素边界',
        input: '1 99\n5\n',
        expected: '5'
      }
    ],
    hint: '第一步一定要先执行 m %= n！然后既可以用临时数组 tmp[(i + m) % n] = a[i]，也可以用三次局部逆序法原地完成。',
    solutionCode: `void ArrayShift(int a[], int n, int m)
{
    int tmp[100], i;
    m %= n;
    for (i = 0; i < n; i++) {
        tmp[(i + m) % n] = a[i];
    }
    for (i = 0; i < n; i++) {
        a[i] = tmp[i];
    }
}`,
    solutionNotes: '如果不先做 m %= n，遇到 m >= n 的测试点（如 n=5, m=8）极易发生数组越界或逻辑错误。'
  },

  p6_8: {
    id: '6-8',
    title: '使用函数实现字符串部分复制（strmcpy）',
    mode: 'function',
    tag: '超长置空串',
    starterCode: `void strmcpy(char *t, int m, char *s)
{
    // 将 t 中从第 m 个字符(从1开始计数)起的子串复制到 s
    // 若 m 超过 t 的长度，s 应为空串
}`,
    judgeHeader: `#include <string.h>
#define MAXN 80
void strmcpy(char *t, int m, char *s);`,
    judgeMain: `int __study_judge_main__(void)
{
    char t[MAXN], s[MAXN];
    int m, i = 0, ch;
    memset(s, 'X', sizeof(s));
    s[MAXN - 1] = '\\0';
    if (scanf("%d", &m) != 1) return 0;
    ch = getchar(); /* 吸收 m 后的换行符 */
    if (ch == '\\r') getchar();
    while ((ch = getchar()) != '\\n' && ch != EOF && i < MAXN - 1) {
        if (ch != '\\r') t[i++] = (char)ch;
    }
    t[i] = '\\0';
    strmcpy(t, m, s);
    printf("%s\\n", s);
    return 0;
}`,
    judgePreview: `#include <stdio.h>
#define MAXN 20
void strmcpy(char *t, int m, char *s);
void ReadString(char s[]);

int main(void)
{
    char t[MAXN], s[MAXN];
    int m;
    scanf("%d\\n", &m);
    ReadString(t);
    strmcpy(t, m, s);
    printf("%s\\n", s);
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '7\nhappy new year\n',
        expected: 'new year'
      },
      {
        name: '从第 1 个字符起完整复制',
        input: '1\nHello C!\n',
        expected: 'Hello C!'
      },
      {
        name: '恰好复制最后一个字符',
        input: '5\nabcde\n',
        expected: 'e'
      },
      {
        name: 'm 超出串长（必须置空串）',
        input: '20\nhappy\n',
        expected: ''
      },
      {
        name: 'm 恰好等于串长 + 1',
        input: '4\nabc\n',
        expected: ''
      }
    ],
    hint: '先计算 t 的长度 len（或移动指针时同步判 *t != \'\\0\'）；若 m <= 0 或 m > len，直接 *s = \'\\0\'; return; 否则从 t + m - 1 复制到末尾并补 \'\\0\'。',
    solutionCode: `void strmcpy(char *t, int m, char *s)
{
    int len = 0;
    while (t[len] != '\\0') len++;
    if (m <= 0 || m > len) {
        *s = '\\0';
        return;
    }
    t += m - 1;
    while (*t != '\\0') {
        *s++ = *t++;
    }
    *s = '\\0';
}`,
    solutionNotes: '本裁判会预先把 s 填满垃圾字符，若超长时漏写 *s = \'\\0\' 会立刻被抓出 WA！'
  },

  p6_10: {
    id: '6-10',
    title: '删除字符（delchar）',
    mode: 'function',
    tag: '双指针原地过滤',
    starterCode: `void delchar(char *str, char c)
{
    // 原地删除字符串 str 中所有字符 c
}`,
    judgeHeader: `#include <string.h>
#define MAXN 80
void delchar(char *str, char c);`,
    judgeMain: `int __study_judge_main__(void)
{
    char str[MAXN], c;
    int i = 0, ch;
    ch = getchar();
    if (ch == EOF) return 0;
    c = (char)ch;
    ch = getchar(); /* 吸收换行 */
    if (ch == '\\r') getchar();
    while ((ch = getchar()) != '\\n' && ch != EOF && i < MAXN - 1) {
        if (ch != '\\r') str[i++] = (char)ch;
    }
    str[i] = '\\0';
    delchar(str, c);
    printf("%s\\n", str);
    return 0;
}`,
    judgePreview: `#include <stdio.h>
#define MAXN 20
void delchar(char *str, char c);
void ReadString(char s[]);

int main(void)
{
    char str[MAXN], c;
    scanf("%c\\n", &c);
    ReadString(str);
    delchar(str, c);
    printf("%s\\n", str);
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: 'a\nhappy new year\n',
        expected: 'hppy new yer'
      },
      {
        name: '全部字符都被删空',
        input: 'a\naaaa\n',
        expected: ''
      },
      {
        name: '不含目标字符',
        input: 'z\nhello world\n',
        expected: 'hello world'
      },
      {
        name: '删除空格字符',
        input: ' \na b  c\n',
        displayInput: '(空格)\na b  c',
        expected: 'abc'
      },
      {
        name: '首尾连续目标字符',
        input: 'x\nxxhelloxx\n',
        expected: 'hello'
      }
    ],
    hint: '定义读写双指针 char *p = str, *q = str; 只要 *p != c 就执行 *q++ = *p; 循环结束后一定别忘写 *q = \'\\0\'。',
    solutionCode: `void delchar(char *str, char c)
{
    char *p = str, *q = str;
    while (*p != '\\0') {
        if (*p != c) {
            *q++ = *p;
        }
        p++;
    }
    *q = '\\0';
}`,
    solutionNotes: '双指针原地删除时间复杂度 O(n)，比每次删字符就整体左移更干净且不会漏删相邻重复字符！'
  },

  p6_11: {
    id: '6-11',
    title: '字符串的连接（str_cat）',
    mode: 'function',
    tag: '返回指针首地址',
    starterCode: `char *str_cat(char *s, char *t)
{
    // 将 t 连接到 s 末尾，并返回 s 的首地址
}`,
    judgeHeader: `#include <string.h>
#define MAXS 40
char *str_cat(char *s, char *t);`,
    judgeMain: `int __study_judge_main__(void)
{
    char *p;
    char str1[MAXS + MAXS] = {0}, str2[MAXS] = {0};
    if (scanf("%s%s", str1, str2) != 2) return 0;
    p = str_cat(str1, str2);
    printf("%s\\n%s\\n", p, str1);
    return 0;
}`,
    judgePreview: `#include <stdio.h>
#include <string.h>
#define MAXS 10
char *str_cat(char *s, char *t);

int main(void)
{
    char *p;
    char str1[MAXS + MAXS] = {'\\0'}, str2[MAXS] = {'\\0'};
    scanf("%s%s", str1, str2);
    p = str_cat(str1, str2);
    printf("%s\\n%s\\n", p, str1);
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: 'abc\ndef\n',
        expected: 'abcdef\nabcdef'
      },
      {
        name: '长短拼接',
        input: 'hello\nworld123\n',
        expected: 'helloworld123\nhelloworld123'
      },
      {
        name: '单字符拼接',
        input: 'A\nB\n',
        expected: 'AB\nAB'
      },
      {
        name: '校验返回值首地址',
        input: 'C_\nPointer\n',
        expected: 'C_Pointer\nC_Pointer'
      }
    ],
    hint: '用临时指针 p = s 找到 s 末尾的 \'\\0\'，逐字符把 t 复制过去并补 \'\\0\'，最后 return s（千万不要直接移动 s 后再 return s！）。',
    solutionCode: `char *str_cat(char *s, char *t)
{
    char *p = s;
    while (*p != '\\0') p++;
    while (*t != '\\0') {
        *p++ = *t++;
    }
    *p = '\\0';
    return s;
}`,
    solutionNotes: '裁判会同时打印返回值 p 和 str1，如果移动了 s 本身，第一行输出就会变成空行！'
  },

  p6_12: {
    id: '6-12',
    title: '纯指针实现字符串逆序（禁数组 / 禁库函数）',
    mode: 'function',
    tag: '极高含金量',
    starterCode: `void f(char *p)
{
    // 原地逆序 p 指向的字符串
    // 限制：不能定义或使用数组 []，不能调用字符串库函数！
}`,
    judgeHeader: `#define MAXS 80
void f(char *p);`,
    judgeMain: `int __study_judge_main__(void)
{
    char s[MAXS];
    int i = 0, ch;
    while ((ch = getchar()) != '\\n' && ch != EOF && i < MAXS - 1) {
        if (ch != '\\r') s[i++] = (char)ch;
    }
    s[i] = '\\0';
    f(s);
    printf("%s\\n", s);
    return 0;
}`,
    judgePreview: `#include <stdio.h>
#define MAXS 20
void f(char *p);
void ReadString(char *s);

int main(void)
{
    char s[MAXS];
    ReadString(s);
    f(s);
    printf("%s\\n", s);
    return 0;
}`,
    forbiddenRules: [
      { pattern: '\\[', message: '本题要求不能定义任何数组或使用数组下标 [...]，请纯用指针 *p 操作！' },
      {
        pattern: '\\b(strlen|strcpy|strcat|strcmp|strrev|memcpy|memmove)\\b',
        message: '本题要求不能调用任何字符串处理库函数！'
      }
    ],
    cases: [
      {
        name: '题目样例（含空格标点）',
        input: 'Hello World!\n',
        expected: '!dlroW olleH'
      },
      {
        name: '偶数长度',
        input: '123456\n',
        expected: '654321'
      },
      {
        name: '奇数长度',
        input: 'abcde\n',
        expected: 'edcba'
      },
      {
        name: '单字符边界',
        input: 'Z\n',
        expected: 'Z'
      },
      {
        name: '空串边界（防 q-- 越界）',
        input: '\n',
        displayInput: '(空串)',
        expected: ''
      }
    ],
    hint: '先特判 if (*p == \'\\0\') return; 防止空串越界！再用 char *q = p; while (*q != \'\\0\') q++; q--; 让 q 指向尾字符，最后 while (p < q) 交换 *p 和 *q。',
    solutionCode: `void f(char *p)
{
    char *q = p, ch;
    if (*p == '\\0') return;
    while (*q != '\\0') q++;
    q--;
    while (p < q) {
        ch = *p;
        *p = *q;
        *q = ch;
        p++;
        q--;
    }
}`,
    solutionNotes: '注意本题自动开启了限制检查：若代码里出现 [ ] 或 strlen 等库函数会直接拦截提醒。'
  },

  p6_5_pal: {
    id: '6-5-pal',
    title: '判断回文字符串（palindrome）',
    mode: 'function',
    tag: '双指针回文',
    starterCode: `bool palindrome(char *s)
{
    // 若 s 是回文串返回 true，否则返回 false
}`,
    judgeHeader: `#include <string.h>
#include <stdbool.h>
#define MAXN 80
bool palindrome(char *s);`,
    judgeMain: `int __study_judge_main__(void)
{
    char s[MAXN];
    if (scanf("%s", s) != 1) return 0;
    if (palindrome(s) == true) printf("Yes\\n");
    else printf("No\\n");
    return 0;
}`,
    judgePreview: `#include <stdio.h>
#include <string.h>
#define MAXN 20
typedef enum { false, true } bool;
bool palindrome(char *s);

int main(void)
{
    char s[MAXN];
    scanf("%s", s);
    if (palindrome(s) == true) printf("Yes\\n");
    else printf("No\\n");
    return 0;
}`,
    cases: [
      {
        name: '题目样例 1（回文）',
        input: 'thisistrueurtsisiht\n',
        expected: 'Yes'
      },
      {
        name: '题目样例 2（非回文）',
        input: 'thisisnottrue\n',
        expected: 'No'
      },
      {
        name: '单字符（必为回文）',
        input: 'a\n',
        expected: 'Yes'
      },
      {
        name: '偶数长度回文',
        input: 'abba\n',
        expected: 'Yes'
      },
      {
        name: '仅中间两位不同',
        input: 'abcda\n',
        expected: 'No'
      }
    ],
    hint: 'p = s 指向首字符，q = s + strlen(s) - 1 指向尾字符，循环 while (p < q) 只要 *p != *q 就立刻 return false，循环结束 return true。',
    solutionCode: `bool palindrome(char *s)
{
    char *p = s, *q = s + strlen(s) - 1;
    while (p < q) {
        if (*p != *q) return false;
        p++;
        q--;
    }
    return true;
}`
  },

  p7_1: {
    id: '7-1',
    title: '输出学生成绩（动态内存分配）',
    mode: 'program',
    tag: '教材 8.5 必练',
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    // 读入 N 和 N 个成绩，建议用 malloc/calloc 动态分配数组
    // 输出 average / max / min（均保留 2 位小数），最后 free
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '3\n85 90 95\n',
        expected: 'average = 90.00\nmax = 95.00\nmin = 85.00'
      },
      {
        name: '单个学生成绩',
        input: '1\n77.5\n',
        expected: 'average = 77.50\nmax = 77.50\nmin = 77.50'
      },
      {
        name: '含 0 分与小数',
        input: '4\n0 100 66.5 83.5\n',
        expected: 'average = 62.50\nmax = 100.00\nmin = 0.00'
      },
      {
        name: '多组数据平均四舍五入',
        input: '6\n59 60 72 88 91 100\n',
        expected: 'average = 78.33\nmax = 100.00\nmin = 59.00'
      }
    ],
    hint: 'double *p = (double *)malloc(n * sizeof(double)); 判空后读入，用 p[0] 初始化 max 和 min，输出格式严格为 average = %.2f，最后别忘 free(p)。',
    solutionCode: `#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int n, i;
    double *p, sum = 0.0, max, min;
    scanf("%d", &n);
    p = (double *)malloc(n * sizeof(double));
    if (p == NULL) return 1;
    for (i = 0; i < n; i++) {
        scanf("%lf", p + i);
        sum += p[i];
    }
    max = min = p[0];
    for (i = 1; i < n; i++) {
        if (p[i] > max) max = p[i];
        if (p[i] < min) min = p[i];
    }
    printf("average = %.2f\\nmax = %.2f\\nmin = %.2f\\n", sum / n, max, min);
    free(p);
    p = NULL;
    return 0;
}`
  },

  p7_3: {
    id: '7-3',
    title: '字符串排序',
    mode: 'program',
    tag: 'strcmp + strcpy',
    starterCode: `#include <stdio.h>
#include <string.h>

int main(void)
{
    // 读入 5 个空格分隔的非空字符串，按字典序升序输出
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: 'red yellow blue black white\n',
        expected: 'After sorted:\nblack\nblue\nred\nwhite\nyellow'
      },
      {
        name: '完全逆序',
        input: 'zebra tiger panda monkey apple\n',
        expected: 'After sorted:\napple\nmonkey\npanda\ntiger\nzebra'
      },
      {
        name: '相同前缀按长度区分',
        input: 'ab a abc aa aba\n',
        expected: 'After sorted:\na\naa\nab\naba\nabc'
      },
      {
        name: '大小写 ASCII 序',
        input: 'banana Apple cherry Apricot date\n',
        expected: 'After sorted:\nApple\nApricot\nbanana\ncherry\ndate'
      }
    ],
    hint: '用 char s[5][80] 存 5 个字符串，比较用 strcmp(s[j], s[j+1]) > 0，交换必须用 strcpy 借助临时数组 tmp[80]！第一行别忘输出 After sorted:。',
    solutionCode: `#include <stdio.h>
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
    printf("After sorted:\\n");
    for (i = 0; i < 5; i++) printf("%s\\n", s[i]);
    return 0;
}`
  },

  p7_4: {
    id: '7-4',
    title: 'IP 地址转换',
    mode: 'program',
    tag: '字符串分段进制',
    starterCode: `#include <stdio.h>

int main(void)
{
    // 读入 32 位二进制字符串，转换为 4 段点分十进制 IP 地址输出
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '11001100100101000001010101110010\n',
        expected: '204.148.21.114'
      },
      {
        name: '全零地址',
        input: '00000000000000000000000000000000\n',
        expected: '0.0.0.0'
      },
      {
        name: '广播全一地址',
        input: '11111111111111111111111111111111\n',
        expected: '255.255.255.255'
      },
      {
        name: '经典内网 192.168.1.1',
        input: '11000000101010000000000100000001\n',
        expected: '192.168.1.1'
      }
    ],
    hint: '外层 i = 0..3 分 4 段，每段重置 val = 0，内层 j = 0..7 做 val = val * 2 + (s[i * 8 + j] - \'0\')；注意前 3 段后输出点号，最后一段不输出点号。',
    solutionCode: `#include <stdio.h>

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
    printf("\\n");
    return 0;
}`
  },

  p7_5: {
    id: '7-5',
    title: '找最长的字符串',
    mode: 'program',
    tag: '等长留先输入',
    starterCode: `#include <stdio.h>
#include <string.h>

int main(void)
{
    // 输入 N 和 N 个字符串，输出最长的字符串（等长保留先输入的）
    return 0;
}`,
    cases: [
      {
        name: '题目样例',
        input: '5\nli\nwang\nzhang\njin\nxiang\n',
        expected: 'The longest is: zhang'
      },
      {
        name: '等长必须保留先输入的',
        input: '4\ncat\ndog\nbird\nfish\n',
        expected: 'The longest is: bird'
      },
      {
        name: '单字符串边界',
        input: '1\npointer\n',
        expected: 'The longest is: pointer'
      },
      {
        name: '最长位于最后',
        input: '3\nhi\nhello\nprogramming\n',
        expected: 'The longest is: programming'
      }
    ],
    hint: '先读第一个字符串到 longest，后面每次读入 s 只有当 strlen(s) > strlen(longest)（严格大于，不要写 >=）时才用 strcpy(longest, s) 更新！',
    solutionCode: `#include <stdio.h>
#include <string.h>

int main(void)
{
    int n, i;
    char s[80], longest[80];
    scanf("%d", &n);
    scanf("%s", longest);
    for (i = 1; i < n; i++) {
        scanf("%s", s);
        if (strlen(s) > strlen(longest)) {
            strcpy(longest, s);
        }
    }
    printf("The longest is: %s\\n", longest);
    return 0;
}`
  }
}

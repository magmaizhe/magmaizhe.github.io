export interface TestCase {
  name: string
  input: string
  expected: string
  displayInput?: string
}

export interface ForbiddenRule {
  pattern: string
  message: string
}

export interface CaseResult {
  index: number
  name: string
  input: string
  expected: string
  actual: string
  status: 'AC' | 'WA' | 'RE' | 'TLE'
  detail?: string
}

export interface JudgeSummary {
  overall: 'AC' | 'WA' | 'CE' | 'RE' | 'TLE' | 'ERR'
  passed: number
  total: number
  durationMs: number
  compilerOutput?: string
  errorMessage?: string
  cases: CaseResult[]
}

const CODAPI_ENDPOINT = 'https://api.codapi.org/v1/exec'

/**
 * Normalize stdout for PTA-style comparison:
 * unify CRLF -> LF, strip trailing spaces on each line, trim trailing blank lines.
 */
export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n+$/g, '')
    .replace(/^\n+/g, '')
}

/**
 * Strip C comments and string/char literals before running lightweight restriction checks
 * (e.g. "no arrays / no string.h functions" in problem 6-12).
 */
export function stripCCommentsAndStrings(code: string): string {
  let out = ''
  let i = 0
  const n = code.length
  while (i < n) {
    if (code[i] === '/' && code[i + 1] === '/') {
      i += 2
      while (i < n && code[i] !== '\n') i++
    } else if (code[i] === '/' && code[i + 1] === '*') {
      i += 2
      while (i < n - 1 && !(code[i] === '*' && code[i + 1] === '/')) i++
      i += 2
    } else if (code[i] === '"' || code[i] === "'") {
      const q = code[i]
      out += ' '
      i++
      while (i < n && code[i] !== q) {
        if (code[i] === '\\') i++
        i++
      }
      i++
    } else {
      out += code[i]
      i++
    }
  }
  return out
}

export function checkForbiddenRules(code: string, rules?: ForbiddenRule[]): string | null {
  if (!rules || rules.length === 0) return null
  const cleaned = stripCCommentsAndStrings(code)
  for (const rule of rules) {
    const re = new RegExp(rule.pattern)
    if (re.test(cleaned)) {
      return rule.message
    }
  }
  return null
}

function buildForkRunnerMain(caseCount: number): string {
  return `
int main(void) {
    int __case_count = ${caseCount};
    for (int __t = 1; __t <= __case_count; __t++) {
        char __in_name[32];
        sprintf(__in_name, "in%d.txt", __t);
        int __pfd[2];
        if (pipe(__pfd) != 0) _exit(97);
        fflush(stdout);
        fflush(stderr);
        pid_t __pid = fork();
        if (__pid == 0) {
            alarm(2);
            close(__pfd[0]);
            dup2(__pfd[1], STDOUT_FILENO);
            close(__pfd[1]);
            if (!freopen(__in_name, "r", stdin)) _exit(99);
            __study_judge_main__();
            fflush(stdout);
            _exit(0);
        } else if (__pid > 0) {
            close(__pfd[1]);
            char __cap[8192];
            size_t __total = 0;
            ssize_t __nread;
            char __drain[512];
            while ((__nread = read(__pfd[0], __drain, sizeof(__drain))) > 0) {
                if (__total < sizeof(__cap)) {
                    size_t __avail = sizeof(__cap) - __total;
                    size_t __copy = (size_t)__nread < __avail ? (size_t)__nread : __avail;
                    for (size_t __k = 0; __k < __copy; __k++) {
                        __cap[__total + __k] = __drain[__k];
                    }
                    __total += __copy;
                }
            }
            close(__pfd[0]);
            int __st = 0;
            waitpid(__pid, &__st, 0);
            int __sig = 0;
            int __code = 0;
            if (WIFSIGNALED(__st)) {
                __sig = WTERMSIG(__st);
            } else if (WIFEXITED(__st)) {
                __code = WEXITSTATUS(__st);
            }
            printf("@@CASE_START|%d|%d|%d\\n", __t, __code, __sig);
            if (__total > 0) {
                fwrite(__cap, 1, __total, stdout);
            }
            printf("\\n@@CASE_END|%d\\n", __t);
            fflush(stdout);
        }
    }
    return 0;
}
`
}

function buildJudgeSource(
  mode: 'function' | 'program',
  caseCount: number,
  judgeHeader?: string,
  judgeMain?: string
): string {
  const sysIncludes = `#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>
#include <signal.h>
`
  if (mode === 'function') {
    return `${sysIncludes}
${judgeHeader || ''}
#include "user.inc"

${judgeMain || ''}
${buildForkRunnerMain(caseCount)}
`
  }

  return `${sysIncludes}
#define main __study_judge_main__
#include "user.inc"
#undef main
${buildForkRunnerMain(caseCount)}
`
}

function formatCompilerErrors(stderr: string): string {
  return stderr
    .replace(/In file included from main\.c:\d+:\n/g, '')
    .replace(/user\.inc:(\d+):(\d+):/g, '你的代码 第 $1 行第 $2 列:')
    .replace(/user\.inc:(\d+):/g, '你的代码 第 $1 行:')
    .replace(/__study_judge_main__/g, 'main')
    .trim()
}

function describeSignal(sig: number): { status: 'RE' | 'TLE'; detail: string } {
  if (sig === 14) {
    return { status: 'TLE', detail: '运行超时（超过 2 秒，请检查是否存在死循环）' }
  }
  if (sig === 11) {
    return { status: 'RE', detail: '段错误 (SIGSEGV)：访问了非法内存/野指针/数组越界' }
  }
  if (sig === 8) {
    return { status: 'RE', detail: '浮点异常 (SIGFPE)：可能存在除以 0 或对 0 取余' }
  }
  if (sig === 6) {
    return { status: 'RE', detail: '程序异常终止 (SIGABRT)：可能存在内存越界或重复 free' }
  }
  return { status: 'RE', detail: `运行时异常终止 (信号 ${sig})` }
}

export async function runJudge(params: {
  mode: 'function' | 'program'
  userCode: string
  cases: TestCase[]
  judgeHeader?: string
  judgeMain?: string
  forbiddenRules?: ForbiddenRule[]
}): Promise<JudgeSummary> {
  const { mode, userCode, cases, judgeHeader, judgeMain, forbiddenRules } = params

  if (!userCode.trim()) {
    return {
      overall: 'ERR',
      passed: 0,
      total: cases.length,
      durationMs: 0,
      errorMessage: '请先在编辑器中编写代码后再提交评测。',
      cases: []
    }
  }

  const ruleViolation = checkForbiddenRules(userCode, forbiddenRules)
  if (ruleViolation) {
    return {
      overall: 'CE',
      passed: 0,
      total: cases.length,
      durationMs: 0,
      compilerOutput: `题目限制检查未通过：${ruleViolation}`,
      cases: []
    }
  }

  const files: Record<string, string> = {
    '': buildJudgeSource(mode, cases.length, judgeHeader, judgeMain),
    'user.inc': userCode.endsWith('\n') ? userCode : `${userCode}\n`
  }

  cases.forEach((tc, idx) => {
    const content = tc.input.endsWith('\n') ? tc.input : `${tc.input}\n`
    files[`in${idx + 1}.txt`] = content
  })

  try {
    const resp = await fetch(CODAPI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sandbox: 'gcc',
        command: 'run',
        files
      })
    })

    if (!resp.ok) {
      return {
        overall: 'ERR',
        passed: 0,
        total: cases.length,
        durationMs: 0,
        errorMessage: `在线编译服务暂时不可用（HTTP ${resp.status}），请稍后重试。`,
        cases: []
      }
    }

    const data = (await resp.json()) as {
      ok: boolean
      duration: number
      stdout: string
      stderr: string
    }

    if (!data.ok && (!data.stdout || !data.stdout.includes('@@CASE_START|'))) {
      return {
        overall: 'CE',
        passed: 0,
        total: cases.length,
        durationMs: data.duration || 0,
        compilerOutput: formatCompilerErrors(data.stderr || '编译失败，请检查语法错误。'),
        cases: []
      }
    }

    const rawOut = (data.stdout || '').replace(/\r\n/g, '\n')
    const results: CaseResult[] = []
    let passed = 0
    let hasTLE = false
    let hasRE = false
    let hasWA = false

    for (let i = 0; i < cases.length; i++) {
      const idx = i + 1
      const tc = cases[i]
      const startRe = new RegExp(`@@CASE_START\\|${idx}\\|(\\d+)\\|(\\d+)\\n`)
      const startMatch = rawOut.match(startRe)
      const endMarker = `\n@@CASE_END|${idx}`

      if (!startMatch) {
        hasRE = true
        results.push({
          index: idx,
          name: tc.name,
          input: tc.displayInput ?? tc.input.trim(),
          expected: normalizeOutput(tc.expected),
          actual: '',
          status: 'RE',
          detail: '未获取到该测试点输出（可能前序运行超时或崩溃）'
        })
        continue
      }

      const exitCode = Number(startMatch[1])
      const sig = Number(startMatch[2])
      const bodyStart = (startMatch.index ?? 0) + startMatch[0].length
      const endPos = rawOut.indexOf(endMarker, bodyStart)
      const actualRaw = endPos >= 0 ? rawOut.slice(bodyStart, endPos) : rawOut.slice(bodyStart)
      const actualNorm = normalizeOutput(actualRaw)
      const expectedNorm = normalizeOutput(tc.expected)

      if (sig !== 0) {
        const info = describeSignal(sig)
        if (info.status === 'TLE') hasTLE = true
        else hasRE = true
        results.push({
          index: idx,
          name: tc.name,
          input: tc.displayInput ?? tc.input.trim(),
          expected: expectedNorm,
          actual: actualNorm,
          status: info.status,
          detail: info.detail
        })
      } else if (exitCode !== 0) {
        hasRE = true
        results.push({
          index: idx,
          name: tc.name,
          input: tc.displayInput ?? tc.input.trim(),
          expected: expectedNorm,
          actual: actualNorm,
          status: 'RE',
          detail: `程序非零退出（退出码 ${exitCode}）`
        })
      } else if (actualNorm === expectedNorm) {
        passed++
        results.push({
          index: idx,
          name: tc.name,
          input: tc.displayInput ?? tc.input.trim(),
          expected: expectedNorm,
          actual: actualNorm,
          status: 'AC'
        })
      } else {
        hasWA = true
        results.push({
          index: idx,
          name: tc.name,
          input: tc.displayInput ?? tc.input.trim(),
          expected: expectedNorm,
          actual: actualNorm,
          status: 'WA'
        })
      }
    }

    const overall =
      passed === cases.length
        ? 'AC'
        : hasTLE
          ? 'TLE'
          : hasRE
            ? 'RE'
            : hasWA
              ? 'WA'
              : 'ERR'

    return {
      overall,
      passed,
      total: cases.length,
      durationMs: data.duration || 0,
      compilerOutput: data.stderr ? formatCompilerErrors(data.stderr) : undefined,
      cases: results
    }
  } catch (err) {
    return {
      overall: 'ERR',
      passed: 0,
      total: cases.length,
      durationMs: 0,
      errorMessage: `无法连接到在线编译服务，请检查网络后重试。（${err instanceof Error ? err.message : String(err)}）`,
      cases: []
    }
  }
}

export async function runCustomInput(params: {
  mode: 'function' | 'program'
  userCode: string
  customInput: string
  judgeHeader?: string
  judgeMain?: string
}): Promise<{ ok: boolean; stdout: string; stderr: string; durationMs: number }> {
  const { mode, userCode, customInput, judgeHeader, judgeMain } = params
  const summary = await runJudge({
    mode,
    userCode,
    judgeHeader,
    judgeMain,
    cases: [{ name: '自定义输入', input: customInput, expected: '' }]
  })

  if (summary.overall === 'CE' || summary.overall === 'ERR') {
    return {
      ok: false,
      stdout: '',
      stderr: summary.compilerOutput || summary.errorMessage || '运行失败',
      durationMs: summary.durationMs
    }
  }
  const c = summary.cases[0]
  return {
    ok: c?.status !== 'RE' && c?.status !== 'TLE',
    stdout: c?.actual ?? '',
    stderr: c?.detail || summary.compilerOutput || '',
    durationMs: summary.durationMs
  }
}

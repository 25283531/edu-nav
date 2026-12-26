#!/usr/bin/env node
/**
 * 定时巡检脚本：扫描 src/content/resources/*.md 中的外链可用性与响应耗时
 * 运行方式：npm run check-links
 */
import fs from 'node:fs';
import path from 'node:path';

const RESOURCES_DIR = path.resolve(process.cwd(), 'src/content/resources');
const REPORT_FILE = path.resolve(process.cwd(), 'link-check-report.md');
const TIMEOUT_MS = 10000;

function extractFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const lines = match[1].split(/\r?\n/);
  const data = {};
  for (const line of lines) {
    const m = line.match(/^([a-zA-Z0-9_]+):\s*"?([^"#\n]*)"?/);
    if (m) data[m[1]] = m[2].trim();
  }
  return data;
}

async function checkUrl(url) {
  if (!url || !url.startsWith('http')) return { ok: true, status: 'LOCAL', ms: 0 };
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; KidsEduNavLinkChecker/1.0)',
      },
    });
    const ms = Date.now() - start;
    // 部分站点不支持 HEAD，降级用 GET 验证
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; KidsEduNavLinkChecker/1.0)' },
      });
      return { ok: getRes.ok, status: getRes.status, ms: Date.now() - start };
    }
    return { ok: res.ok, status: res.status, ms };
  } catch (err) {
    return { ok: false, status: err.name === 'AbortError' ? 'TIMEOUT' : 'ERROR', ms: Date.now() - start };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const files = fs.readdirSync(RESOURCES_DIR).filter((f) => f.endsWith('.md'));
  const results = [];

  console.log(`开始巡检 ${files.length} 个资源外链...\n`);

  for (const file of files) {
    const raw = fs.readFileSync(path.join(RESOURCES_DIR, file), 'utf-8');
    const fm = extractFrontmatter(raw);
    const title = fm.title || file;
    const url = fm.url || '';

    const check = await checkUrl(url);
    const icon = check.ok ? '✅' : '❌';
    console.log(`${icon} [${check.status}] (${check.ms}ms) ${title} -> ${url || '站内自托管'}`);
    results.push({ file, title, url, ...check });
  }

  const failed = results.filter((r) => !r.ok);
  const now = new Date().toISOString().slice(0, 10);
  const report = [
    `# 链接可用性巡检报告 (${now})`,
    '',
    `- 巡检总数：${results.length}`,
    `- 正常可用：${results.length - failed.length}`,
    `- 异常/超时：${failed.length}`,
    '',
    '| 状态 | 资源名称 | HTTP状态 | 耗时(ms) | 链接 |',
    '| :--- | :--- | :--- | :--- | :--- |',
    ...results.map(
      (r) => `| ${r.ok ? '✅' : '❌'} | ${r.title} | ${r.status} | ${r.ms} | ${r.url || '站内自托管'} |`
    ),
  ].join('\n');

  fs.writeFileSync(REPORT_FILE, report, 'utf-8');
  console.log(`\n巡检完成，报告已保存至 ${REPORT_FILE}`);
}

main();

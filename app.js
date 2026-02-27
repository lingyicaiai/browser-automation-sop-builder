const $ = (id) => document.getElementById(id);

function buildSop(data) {
  const inputs = data.inputs.filter(Boolean);
  return [
    `1) Open ${data.site || '[target site]'}`,
    '2) Login manually (if required) and confirm dashboard is visible',
    `3) Navigate to the page for: ${data.goal || '[task goal]'}`,
    ...inputs.map((v, i) => `${i + 4}) Fill input: ${v}`),
    `${4 + inputs.length}) Run filter/search action`,
    `${5 + inputs.length}) Validate output matches: ${data.output || '[expected output]'}`,
    `${6 + inputs.length}) Export/download and save with timestamp`,
    `${7 + inputs.length}) Log completion (${data.frequency.toLowerCase()})`
  ].join('\n');
}

function buildScript(data) {
  return `import { chromium } from 'playwright';\n\n(async () => {\n  const browser = await chromium.launch({ headless: false });\n  const page = await browser.newPage();\n\n  await page.goto('${data.site || 'https://example.com'}');\n\n  // TODO: login step (manual or scripted)\n  // TODO: navigate to task page for: ${data.goal || 'task goal'}\n\n  // Inputs\n${data.inputs.filter(Boolean).map(v => `  // - ${v}`).join('\n') || '  // - add inputs here'}\n\n  // TODO: trigger search/filter/export\n  // TODO: assertion for expected output: ${data.output || 'expected output'}\n\n  // await browser.close();\n})();`;
}

$('buildBtn').addEventListener('click', () => {
  const data = {
    goal: $('goal').value.trim(),
    site: $('site').value.trim(),
    frequency: $('frequency').value,
    inputs: $('inputs').value.split('\n').map(s => s.trim()),
    output: $('output').value.trim()
  };

  $('sop').textContent = buildSop(data);
  $('script').textContent = buildScript(data);
  $('result').classList.remove('hidden');
});

$('copyBtn').addEventListener('click', async () => {
  const text = $('script').textContent;
  await navigator.clipboard.writeText(text);
  $('copyBtn').textContent = 'Copied';
  setTimeout(() => $('copyBtn').textContent = 'Copy script', 1200);
});
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';

const codes = new Int32Array(64);

function judge(line) {
  let n = 0;
  for (let i = 0; i < line.length; i++) {
    let c = line.charCodeAt(i);
    if (c === 32 || c === 9 || c === 13) continue;
    if (c >= 97 && c <= 122) c -= 32;
    if (n < 64) codes[n] = c;
    n++;
  }
  const isLetter = (c) => c >= 65 && c <= 90;
  if (n < 2 || !isLetter(codes[0]) || !isLetter(codes[1])) return 'XX INVALID';
  const cc = String.fromCharCode(codes[0], codes[1]);
  if (n < 15 || n > 34) return cc + ' INVALID';
  if (codes[2] < 48 || codes[2] > 57 || codes[3] < 48 || codes[3] > 57) return cc + ' INVALID';
  let rem = 0;
  for (let k = 0; k < n; k++) {
    const c = codes[(k + 4) % n];
    if (c >= 48 && c <= 57) {
      rem = (rem * 10 + c - 48) % 97;
    } else if (isLetter(c)) {
      rem = (rem * 100 + c - 55) % 97;
    } else {
      return cc + ' INVALID';
    }
  }
  return cc + (rem === 1 ? ' VALID' : ' INVALID');
}

function run(text) {
  const lines = text.split('\n');
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) out[i] = judge(lines[i]);
  return out.length ? out.join('\n') + '\n' : '';
}

let inputFiles = [];
try {
  inputFiles = readdirSync('/input').filter((f) => f.endsWith('.in'));
} catch {}

if (inputFiles.length) {
  mkdirSync('/output', { recursive: true });
  for (const f of inputFiles) {
    writeFileSync('/output/' + f.slice(0, -3) + '.out', run(readFileSync('/input/' + f, 'utf8')));
  }
} else {
  process.stdout.write(run(readFileSync(0, 'utf8')));
}

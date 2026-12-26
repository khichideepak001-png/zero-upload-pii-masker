#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { maskPii } from '../src/index.mjs';

const args = process.argv.slice(2);

if (args.includes('-h') || args.includes('--help')) {
  console.log(`zero-upload-pii-masker - Redact PII locally before sharing text with AI

Usage:
  npx zero-upload-pii-masker <input-file> [--out <output-file>] [--indexed]
  cat server.log | npx zero-upload-pii-masker

Options:
  --out, -o    Write redacted text to file instead of stdout
  --indexed    Use numbered placeholders ([EMAIL_1], [EMAIL_2])
  --stats      Print redaction counts to stderr
  --help, -h   Show this help message

Browser GUI (zero uploads, 100% client-side):
  https://devtransform.pages.dev/convert/ai-pii-anonymizer/`);
  process.exit(0);
}

let inputFile = null;
let outFile = null;
let preserveTokens = false;
let showStats = false;

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--out' || arg === '-o') {
    outFile = args[i + 1] ?? null;
    i += 1;
  } else if (arg === '--indexed') {
    preserveTokens = true;
  } else if (arg === '--stats') {
    showStats = true;
  } else if (!arg.startsWith('-')) {
    inputFile = arg;
  }
}

const raw = inputFile ? readFileSync(inputFile, 'utf8') : readFileSync(0, 'utf8');
const { output, counts } = maskPii(raw, { preserveTokens });

if (outFile) {
  writeFileSync(outFile, output, 'utf8');
} else {
  process.stdout.write(output);
}

if (showStats) {
  console.error('Redacted:', JSON.stringify(counts));
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { maskPii } from '../src/index.mjs';

test('masks emails, ips, api keys, and ssn locally', () => {
  const sample = 'Contact alice@example.com from 192.168.1.45 with key sk-1234567890abcdefghij and ssn 123-45-6789.';
  const { output, counts } = maskPii(sample);

  assert.equal(output.includes('alice@example.com'), false);
  assert.equal(output.includes('192.168.1.45'), false);
  assert.equal(output.includes('sk-1234567890abcdefghij'), false);
  assert.equal(output.includes('123-45-6789'), false);
  assert.equal(counts.EMAIL, 1);
  assert.equal(counts.IPV4, 1);
  assert.equal(counts.API_KEY, 1);
  assert.equal(counts.SSN, 1);
});

test('supports indexed placeholders for reversible prompts', () => {
  const sample = 'alice@example.com emailed bob@example.org';
  const { output } = maskPii(sample, { preserveTokens: true });
  assert.equal(output, '[EMAIL_1] emailed [EMAIL_2]');
});

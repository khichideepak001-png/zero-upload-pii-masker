/**
 * Local, zero-dependency PII and secret redaction engine.
 */

const DEFAULT_RULES = [
  {
    name: 'API_KEY',
    pattern: /\b(?:sk-[a-zA-Z0-9_-]{20,}|ghp_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16})\b/g,
    placeholder: '[REDACTED_KEY]'
  },
  {
    name: 'EMAIL',
    pattern: /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g,
    placeholder: '[REDACTED_EMAIL]'
  },
  {
    name: 'SSN',
    pattern: /\b\d{3}-\d{2}-\d{4}\b/g,
    placeholder: '[REDACTED_SSN]'
  },
  {
    name: 'CREDIT_CARD',
    pattern: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,
    placeholder: '[REDACTED_CARD]'
  },
  {
    name: 'IPV4',
    pattern: /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
    placeholder: '[REDACTED_IP]'
  },
  {
    name: 'PHONE',
    pattern: /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g,
    placeholder: '[REDACTED_PHONE]'
  }
];

/**
 * Redacts common PII and secrets from input text locally in memory.
 * @param {string} input
 * @param {{ preserveTokens?: boolean }} [options]
 * @returns {{ output: string, counts: Record<string, number> }}
 */
export function maskPii(input, options = {}) {
  if (typeof input !== 'string') {
    throw new TypeError('Expected input to be a string');
  }

  let output = input;
  const counts = {};

  for (const rule of DEFAULT_RULES) {
    let index = 0;
    output = output.replace(rule.pattern, () => {
      index += 1;
      return options.preserveTokens ? `[${rule.name}_${index}]` : rule.placeholder;
    });
    if (index > 0) {
      counts[rule.name] = index;
    }
  }

  return { output, counts };
}

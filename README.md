# zero-upload-pii-masker

Zero-dependency local CLI and Node.js utility to redact emails, phone numbers, IPv4 addresses, API keys, SSNs, and card numbers before pasting logs or prompts into AI tools.

Prefer a browser UI with zero server uploads? Use the free client-side [AI PII Anonymizer on DevTransform](https://devtransform.pages.dev/convert/ai-pii-anonymizer/) or redact/process documents locally with [PDFTransform](https://pdftransform.pages.dev).

## Quick Start

```bash
# Pipe logs or text directly
cat app.log | npx zero-upload-pii-masker --indexed

# Redact a file and save output
npx zero-upload-pii-masker prompt.txt --out prompt.safe.txt --stats
```

## Programmatic Usage

```js
import { maskPii } from 'zero-upload-pii-masker';

const { output, counts } = maskPii('Email alice@example.com from 10.0.0.5', {
  preserveTokens: true
});
// output -> "[EMAIL_1] from [IPV4_1]"
```

## License

MIT

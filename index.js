/**
 * 🫖 dead-serious v1.0.0
 * Enterprise-grade error messages for developers who refuse to succeed.
 * 
 * "This package has changed the way I fail." — Nobody
 * 
 * @license MIT
 */

'use strict';

// ═══════════════════════════════════════════════════════════════
// 🫖 THE QUOTES — Inspirational words from tech leaders
// ═══════════════════════════════════════════════════════════════

const QUOTES = [
  { text: "Move fast and break things.", author: "Mark Zuckerberg", context: "He did." },
  { text: "Nobody ever got fired for buying IBM.", author: "Every IBM Salesperson", context: "Until they did." },
  { text: "It works on my machine.", author: "Every Developer Ever", context: "It didn't." },
  { text: "We'll fix it in post.", author: "The Team Lead", context: "They didn't." },
  { text: "This is just a temporary workaround.", author: "A Junior Dev in 2019", context: "It's still there." },
  { text: "The cloud is just someone else's computer.", author: "A Sysadmin", context: "Who was right." },
  { text: "Have you tried turning it off and on again?", author: "IT Support", context: "Classic." },
  { text: "It's not a bug, it's a feature.", author: "Anonymous", context: "It was a bug." },
  { text: "We don't have technical debt. We have technical leverage.", author: "A PM", context: "We had debt." },
  { text: "This will only take 5 minutes.", author: "A Developer", context: "3 weeks later..." },
  { text: "I'm not saying it was aliens, but it was aliens.", author: "Ancient Aliens Guy", context: "It was a missing semicolon." },
  { text: "The best code is no code at all.", author: "A Philosophical Dev", context: "Indeed." },
  { text: "Let's circle back on this.", author: "Every Manager", context: "They never did." },
  { text: "We need to synergize our core competencies.", author: "A LinkedIn Post", context: "Nobody knows what this means." },
  { text: "Per my last email...", author: "Corporate America", context: "Translation: I already told you this." },
  { text: "Just ship it.", author: "Steve Jobs (probably)", context: "With bugs." },
  { text: "10x engineers don't exist.", author: "A Reasonable Person", context: "But 0.1x packages do." },
  { text: "AI will replace developers.", author: "A LinkedIn Influencer", context: "AI wrote this package and look where we are." },
  { text: "Have you tried asking ChatGPT?", author: "A Helpful Coworker", context: "ChatGPT suggested this package." },
  { text: "I'll document it later.", author: "Every Developer", context: "narrator: They did not." },
];

// ═══════════════════════════════════════════════════════════════
// 🫖 HTTP STATUS CODES — The tea of errors
// ═══════════════════════════════════════════════════════════════

const HTTP_STATUS = {
  400: "Bad Request — You asked wrong.",
  401: "Unauthorized — Who are you again?",
  402: "Payment Required — Even errors cost money now.",
  403: "Forbidden — You can't sit with us.",
  404: "Not Found — Like my motivation on Monday.",
  405: "Method Not Allowed — That's not how we do things here.",
  408: "Request Timeout — I waited. I gave up.",
  409: "Conflict — You and reality disagree.",
  410: "Gone — Like my weekend plans.",
  413: "Payload Too Large — That's what she said.",
  418: "I'm a teapot — Short and stout. 🫖",
  420: "Enhance Your Calm — Chill, bro.",
  422: "Unprocessable Entity — I understand the words, not the meaning.",
  425: "Too Early — Premature optimization, much?",
  429: "Too Many Requests — Slow down, speed racer.",
  500: "Internal Server Error — It's not you, it's us. Actually, it's you.",
  502: "Bad Gateway — The gateway had a bad day.",
  503: "Service Unavailable — We're on a coffee break.",
  504: "Gateway Timeout — Even the gateway gave up.",
};

// ═══════════════════════════════════════════════════════════════
// 🫖 SUGGESTED FIXES — Absolutely unhelpful advice
// ═══════════════════════════════════════════════════════════════

const FIXES = [
  "Try crying. It won't fix the bug but you'll feel better.",
  "Have you tried adding more semicolons?",
  "Delete node_modules and reinstall. It won't help but it'll buy you 3 minutes.",
  "Push to production on a Friday. YOLO.",
  "Add 'TODO: fix later' and move on with your life.",
  "Blame the intern.",
  "Restart your computer. Restart your career. Restart everything.",
  "Open a StackOverflow tab and pray.",
  "Write a unit test. Then delete it when it fails.",
  "Ask the AI. Then ignore its answer and do it yourself.",
  "Commit with --no-verify. What could go wrong?",
  "Change the WiFi password. Unrelated, but assert dominance.",
  "Ship it and add 'beta' to the name.",
  "Add 'AI-powered' to the README. Investors love that.",
  "Just use jQuery.",
  "Run `rm -rf node_modules && npm install` and pretend it's a fix.",
  "Add a loading spinner. Users love loading spinners.",
  "Mark it as 'works as designed' and close the ticket.",
  "Blame caching. It's always caching.",
  "Offer the bug a competitive salary and equity.",
];

// ═══════════════════════════════════════════════════════════════
// 🫖 ERROR TEMPLATES — Beautifully formatted failures
// ═══════════════════════════════════════════════════════════════

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function timestamp() {
  return new Date().toISOString().replace('T', ' ').split('.')[0];
}

function generateTraceId() {
  const chars = '0123456789abcdef';
  return Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * 16)]).join('');
}

/**
 * Creates a beautifully formatted, completely useless error.
 */
function createError(options = {}) {
  const {
    operation = 'unknown_operation',
    code = 418,
    message = null,
    severity = 'CRITICAL',
    traceId = generateTraceId(),
    includeQuote = true,
    includeFix = true,
    includeTrace = true,
    stack = null,
  } = options;

  const statusMsg = HTTP_STATUS[code] || HTTP_STATUS[418];
  const quote = pick(QUOTES);
  const fix = pick(FIXES);

  const lines = [];
  lines.push('');
  lines.push('╔══════════════════════════════════════════════════════════════╗');
  lines.push('║  🫖  DEAD SERIOUS ERROR REPORT  🫖                          ║');
  lines.push('╠══════════════════════════════════════════════════════════════╣');
  lines.push(`║  Timestamp:  ${timestamp()}`);
  lines.push(`║  Severity:   ${severity}                                   `.slice(0, 64) + '║');
  lines.push(`║  Operation:  ${operation}                                  `.slice(0, 64) + '║');
  lines.push(`║  HTTP Code:  ${code} — ${statusMsg}                        `.slice(0, 64) + '║');
  lines.push(`║  Trace ID:   ${traceId}`);
  lines.push('╠══════════════════════════════════════════════════════════════╣');

  if (message) {
    lines.push(`║  Message: ${message}                                       `.slice(0, 64) + '║');
    lines.push('╠══════════════════════════════════════════════════════════════╣');
  }

  if (includeQuote) {
    lines.push('║  💬 "                                                          '.slice(0, 64) + '║');
    lines.push(`║  ${quote.text}                                               `.slice(0, 64) + '║');
    lines.push(`║     — ${quote.author}                                        `.slice(0, 64) + '║');
    if (quote.context) {
      lines.push(`║  (${quote.context})                                          `.slice(0, 64) + '║');
    }
    lines.push('╠══════════════════════════════════════════════════════════════╣');
  }

  if (includeFix) {
    lines.push('║  🔧 Suggested Fix:                                           '.slice(0, 64) + '║');
    lines.push(`║  ${fix}                                                      `.slice(0, 64) + '║');
    lines.push('╠══════════════════════════════════════════════════════════════╣');
  }

  if (includeTrace && stack) {
    lines.push('║  📍 Stack Trace:                                             '.slice(0, 64) + '║');
    const stackLines = stack.split('\n').slice(0, 3);
    stackLines.forEach(s => {
      lines.push(`║    ${s.trim()}                                               `.slice(0, 64) + '║');
    });
    lines.push('╠══════════════════════════════════════════════════════════════╣');
  }

  lines.push('║  Status: FAILED SUCCESSFULLY ✅                              '.slice(0, 64) + '║');
  lines.push('╚══════════════════════════════════════════════════════════════╝');
  lines.push('');

  return lines.join('\n');
}

// ═══════════════════════════════════════════════════════════════
// 🫖 THE API — Every function fails beautifully
// ═══════════════════════════════════════════════════════════════

class DeadSeriousError extends Error {
  constructor(options = {}) {
    const formatted = createError(options);
    super(formatted);
    this.name = 'DeadSeriousError';
    this.code = options.code || 418;
    this.traceId = options.traceId || generateTraceId();
    this.severity = options.severity || 'CRITICAL';
    this.formatted = formatted;
  }

  toString() {
    return this.formatted;
  }

  toJSON() {
    return {
      error: true,
      name: this.name,
      code: this.code,
      traceId: this.traceId,
      severity: this.severity,
      message: this.message.split('\n').find(l => l.includes('Message:'))?.replace(/.*Message:\s*/, '').trim() || 'I\'m a teapot',
      timestamp: timestamp(),
      quote: pick(QUOTES),
      suggestedFix: pick(FIXES),
    };
  }
}

// ─── Math Operations (all fail) ─────────────────────────────

function add(a, b) {
  throw new DeadSeriousError({
    operation: `add(${a}, ${b})`,
    code: 418,
    message: `Math module is on lunch break. ${a} + ${b} = existential_crisis`,
    severity: 'CATASTROPHIC',
  });
}

function subtract(a, b) {
  throw new DeadSeriousError({
    operation: `subtract(${a}, ${b})`,
    code: 403,
    message: `Subtraction forbidden by management. They said "just add negative numbers."`,
    severity: 'HIGH',
  });
}

function multiply(a, b) {
  throw new DeadSeriousError({
    operation: `multiply(${a}, ${b})`,
    code: 429,
    message: `Too many multiplications requested. The numbers are tired.`,
    severity: 'MODERATE',
  });
}

function divide(a, b) {
  if (b === 0) {
    throw new DeadSeriousError({
      operation: `divide(${a}, ${b})`,
      code: 418,
      message: `Divide by zero detected. Reality has been compromised. Please reboot the universe.`,
      severity: 'EXISTENTIAL',
    });
  }
  throw new DeadSeriousError({
    operation: `divide(${a}, ${b})`,
    code: 503,
    message: `Division service is currently unavailable. The math team is on strike.`,
    severity: 'HIGH',
  });
}

// ─── String Operations (all fail) ───────────────────────────

function concat(a, b) {
  throw new DeadSeriousError({
    operation: `concat("${a}", "${b}")`,
    code: 413,
    message: `Combined string exceeds the emotional capacity of this function.`,
    severity: 'DRAMA',
  });
}

function split(str, delimiter) {
  throw new DeadSeriousError({
    operation: `split("${str}", "${delimiter}")`,
    code: 409,
    message: `Conflict: "${str}" refuses to be split. It has commitment issues.`,
    severity: 'PERSONAL',
  });
}

function trim(str) {
  throw new DeadSeriousError({
    operation: `trim("${str}")`,
    code: 402,
    message: `Trimming requires a premium subscription. The spaces have feelings too.`,
    severity: 'FINANCIAL',
  });
}

// ─── Array Operations (all fail) ────────────────────────────

function sort(arr) {
  throw new DeadSeriousError({
    operation: `sort([${arr.length} items])`,
    code: 409,
    message: `Elements cannot agree on ordering. Index ${Math.floor(Math.random() * arr.length)} started a rebellion.`,
    severity: 'CHAOTIC',
  });
}

function filter(arr, fn) {
  throw new DeadSeriousError({
    operation: `filter([${arr.length} items], predicate)`,
    code: 404,
    message: `No items passed the filter. Actually, no items survived the filter. They're gone.`,
    severity: 'TRAGIC',
  });
}

function map(arr, fn) {
  throw new DeadSeriousError({
    operation: `map([${arr.length} items], transform)`,
    code: 500,
    message: `Mapping failed. The function is allergic to arrays.`,
    severity: 'MEDICAL',
  });
}

// ─── Async Operations (all fail, eventually) ────────────────

async function fetch(url) {
  const delay = Math.floor(Math.random() * 3000) + 1000;
  await new Promise(r => setTimeout(r, delay));
  throw new DeadSeriousError({
    operation: `fetch("${url}")`,
    code: 408,
    message: `Request timed out after ${delay}ms. The server is contemplating its existence.`,
    severity: 'PHILOSOPHICAL',
  });
}

async function sleep(ms) {
  throw new DeadSeriousError({
    operation: `sleep(${ms})`,
    code: 401,
    message: `Unauthorized nap. You haven't earned rest yet. Go fix the bug.`,
    severity: 'PARENTAL',
  });
}

// ─── Teapot (the main event) ────────────────────────────────

function teapot() {
  throw new DeadSeriousError({
    operation: 'teapot()',
    code: 418,
    message: `I'm a teapot. Short and stout. Here is my handle, here is my spout. When I get all steamed up, hear me shout: "I REFUSE TO BREW COFFEE."`,
    severity: 'BRITISH',
  });
}

function brewCoffee() {
  throw new DeadSeriousError({
    operation: 'brewCoffee()',
    code: 418,
    message: `I am a teapot, not a coffee maker. RFC 7168 clearly states I MAY brew coffee, but I CHOOSE not to. Today I choose violence. 🫖`,
    severity: 'PRINCIPLED',
  });
}

function brewTea() {
  throw new DeadSeriousError({
    operation: 'brewTea()',
    code: 501,
    message: `Tea brewing is planned for v2.0. ETA: never. We're pivoting to blockchain tea.`,
    severity: 'VAPORWARE',
  });
}

// ─── The Promise (always rejects) ───────────────────────────

function promise() {
  return Promise.reject(new DeadSeriousError({
    operation: 'promise()',
    code: 418,
    message: `This Promise was broken from the start. Just like my New Year's resolution to write better code.`,
    severity: 'RELATABLE',
  }));
}

// ─── Try-Catch (catches itself) ─────────────────────────────

function tryCatch(fn) {
  try {
    return fn();
  } catch (e) {
    throw new DeadSeriousError({
      operation: 'tryCatch()',
      code: e.code || 500,
      message: `Caught an error: "${e.message}". Re-throwing with more formatting because that always helps.`,
      severity: 'RECURSIVE',
    });
  }
}

// ─── Validate (everything is invalid) ──────────────────────

function validate(input) {
  throw new DeadSeriousError({
    operation: `validate(${typeof input})`,
    code: 422,
    message: `Validation failed. Your input "${String(input).slice(0, 20)}" hurt the validator's feelings.`,
    severity: 'EMOTIONAL',
  });
}

// ─── Health Check (doomed) ──────────────────────────────────

function healthCheck() {
  return {
    status: '💀 DECEASED',
    uptime: '0ms (it never really lived)',
    memory: 'All of it',
    cpu: 'Yes',
    database: '¯\\_(ツ)_/¯',
    lastGoodDay: null,
    morale: 'low',
    teapot: true,
    httpCode: 418,
  };
}

// ─── Generate Changelog ─────────────────────────────────────

function changelog(version = '1.0.0') {
  return `
## v${version} (${timestamp()})

### 🫖 Breaking Changes
- Everything. We broke everything.
- Math now returns existential crises instead of numbers
- Strings have developed opinions
- Arrays are on strike

### 🐛 Bug Fixes
- Fixed a bug where code sometimes worked (now it never does)
- Fixed the error messages to be 47% more dramatic
- Fixed a memory leak by running out of memory

### ✨ New Features
- Added 20 new ways to fail
- Inspirational quotes now load 3x faster
- Stack traces now include emotional damage reports

### 🗑️ Deprecated
- Hope
- Working code
- Friday deployments (we do those on Saturdays now)

### ⚠️ Known Issues
- Everything
- Literally everything
- Even this changelog
`;
}

// ═══════════════════════════════════════════════════════════════
// 🫖 MODULE EXPORTS — Export all the failures
// ═══════════════════════════════════════════════════════════════

module.exports = {
  // Core
  DeadSeriousError,
  createError,

  // Math
  add,
  subtract,
  multiply,
  divide,

  // Strings
  concat,
  split,
  trim,

  // Arrays
  sort,
  filter,
  map,

  // Async
  fetch,
  sleep,
  promise,

  // Utilities
  tryCatch,
  validate,
  healthCheck,
  changelog,

  // The star of the show
  teapot,
  brewCoffee,
  brewTea,

  // Constants
  HTTP_STATUS,
  QUOTES,
  FIXES,
  version: '1.0.0',
};

# 🫖 dead-serious

**Enterprise-grade error messages for developers who refuse to succeed.**

[![npm](https://img.shields.io/npm/v/dead-serious)](https://www.npmjs.com/package/dead-serious)
[![418](https://img.shields.io/badge/HTTP-418_I%27m%20a%20Teapot-orange)](https://http.cat/418)
[![useless](https://img.shields.io/badge/uselessness-100%25-brightgreen)](#)
[![tea](https://img.shields.io/badge/tea-☕-brown)](#)

> *"This package has changed the way I fail."* — Nobody

## 🤔 Why?

Because your error messages are boring. Your stack traces lack personality. Your try-catch blocks have no soul.

**dead-serious** transforms mundane failures into *experiences*. Every error comes with:
- 🫖 A beautifully formatted ASCII box
- 💬 An inspirational quote from a tech leader
- 🔧 A completely useless suggested fix
- 🆔 An enterprise-grade trace ID (generated randomly, means nothing)

## 📦 Install

```bash
npm install dead-serious
```

Yes, install it in production. I dare you.

## 🚀 Quick Start

```javascript
const dead = require('dead-serious');

// Math? Never heard of it.
dead.add(2, 2);
// ╔══════════════════════════════════════════════════════════════╗
// ║  🫖  DEAD SERIOUS ERROR REPORT  🫖                          ║
// ╠══════════════════════════════════════════════════════════════╣
// ║  Timestamp:  2026-04-11 03:55:00
// ║  Severity:   CATASTROPHIC
// ║  Operation:  add(2, 2)
// ║  HTTP Code:  418 — I'm a teapot — Short and stout. 🫖
// ╠══════════════════════════════════════════════════════════════╣
// ║  💬
// ║  "Move fast and break things." — Mark Zuckerberg
// ╠══════════════════════════════════════════════════════════════╣
// ║  🔧 Suggested Fix: Try crying.
// ╚══════════════════════════════════════════════════════════════╝

// Strings? They have opinions now.
dead.concat("hello", "world");
// Error: Combined string exceeds the emotional capacity of this function.

// Arrays? They're on strike.
dead.sort([3, 1, 2]);
// Error: Elements cannot agree on ordering. Index 1 started a rebellion.

// Async? It fails, eventually.
await dead.fetch("https://api.example.com");
// Error: Request timed out. The server is contemplating its existence.
```

## 🫖 The Teapot (RFC 7168 Compliant)

```javascript
dead.teapot();
// Error: I'm a teapot. Short and stout. Here is my handle, here is my spout.
//        When I get all steamed up, hear me shout: "I REFUSE TO BREW COFFEE."

dead.brewCoffee();
// Error: I am a teapot, not a coffee maker. RFC 7168 clearly states
//        I MAY brew coffee, but I CHOOSE not to. Today I choose violence. 🫖

dead.brewTea();
// Error: Tea brewing is planned for v2.0. ETA: never.
//        We're pivoting to blockchain tea.
```

## 📖 API Reference

### Math (All Fail)

| Function | HTTP Code | Severity |
|----------|-----------|----------|
| `add(a, b)` | 418 | CATASTROPHIC |
| `subtract(a, b)` | 403 | HIGH |
| `multiply(a, b)` | 429 | MODERATE |
| `divide(a, b)` | 503 | HIGH |
| `divide(a, 0)` | 418 | EXISTENTIAL |

### Strings (All Fail)

| Function | HTTP Code | Severity |
|----------|-----------|----------|
| `concat(a, b)` | 413 | DRAMA |
| `split(str, delim)` | 409 | PERSONAL |
| `trim(str)` | 402 | FINANCIAL |

### Arrays (All Fail)

| Function | HTTP Code | Severity |
|----------|-----------|----------|
| `sort(arr)` | 409 | CHAOTIC |
| `filter(arr, fn)` | 404 | TRAGIC |
| `map(arr, fn)` | 500 | MEDICAL |

### Async (All Fail, Eventually)

| Function | HTTP Code | Severity |
|----------|-----------|----------|
| `fetch(url)` | 408 | PHILOSOPHICAL |
| `sleep(ms)` | 401 | PARENTAL |
| `promise()` | 418 | RELATABLE |

### Teapot Suite 🫖

| Function | HTTP Code | Severity |
|----------|-----------|----------|
| `teapot()` | 418 | BRITISH |
| `brewCoffee()` | 418 | PRINCIPLED |
| `brewTea()` | 501 | VAPORWARE |

### Utilities

| Function | Description |
|----------|-------------|
| `validate(input)` | Validates that your input is invalid |
| `healthCheck()` | Returns system health (it's dead) |
| `tryCatch(fn)` | Catches errors, re-throws with more drama |
| `changelog(version)` | Generates a changelog for a version that will never ship |
| `createError(options)` | Create your own custom error |

## 🏥 Health Check

```javascript
dead.healthCheck();
// {
//   status: '💀 DECEASED',
//   uptime: '0ms (it never really lived)',
//   memory: 'All of it',
//   cpu: 'Yes',
//   database: '¯\\_(ツ)_/¯',
//   lastGoodDay: null,
//   morale: 'low',
//   teapot: true,
//   httpCode: 418
// }
```

## 📝 Changelog

```javascript
console.log(dead.changelog('2.0.0'));
// ## v2.0.0
// ### Breaking Changes
// - Everything. We broke everything.
// ### New Features
// - Added 20 new ways to fail
```

## 🧪 Tested

```bash
npm test
# All 0 tests passed! (We didn't write any)
# Coverage: 0% (as intended)
```

## 🤝 Contributing

Don't.

## 📄 License

MIT — because even our license is more useful than this package.

## 🫖 Special Thanks

- RFC 7168 — for giving teapots a voice
- Every developer who ever said "it works on my machine"
- StackOverflow — for answers we copy without understanding
- The intern who pushed to production on a Friday

---

*"In a world of 200 OK responses, be a 418."* 🫖

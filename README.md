# Itqan — First secondary, a clearer next step

See **README-AR.md** for Windows startup, Google sign-in setup, genuine daily streak rules, server credentials, AI configuration, payment limitations and verification.

```sh
npm install
npm run dev
```

For production:

```sh
npm run build
NODE_ENV=production npm start
```

Use an Express-compatible Node host; the server APIs are required for AI, server-verified streaks and billing state. Never publish service-account credentials or Gemini API keys in the client bundle.

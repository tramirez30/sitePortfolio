# Lighthouse (Phase 7)

Lighthouse 12, local build served by `npm run preview` (no compression, so transfer sizes are higher than on Netlify), headless Chrome, default mobile (simulated slow 4G, 4× CPU) and desktop presets. Google Analytics loads as in production.

| Page              | Form factor | Performance | Accessibility | Best practices | SEO | LCP   | CLS | TBT   |
| ----------------- | ----------- | ----------- | ------------- | -------------- | --- | ----- | --- | ----- |
| /                 | mobile      | 98          | 100           | 100            | 100 | 2.3 s | 0   | 30 ms |
| /                 | desktop     | 100         | 100           | 100            | 100 | 0.5 s | 0   | 0 ms  |
| /about            | mobile      | 99          | 100           | 100            | 100 | 2.0 s | 0   | 30 ms |
| /about            | desktop     | 100         | 100           | 100            | 100 | 0.5 s | 0   | 0 ms  |
| /aicma            | mobile      | 99          | 100           | 100            | 100 | 2.1 s | 0   | 30 ms |
| /aicma            | desktop     | 100         | 100           | 100            | 100 | 0.5 s | 0   | 0 ms  |
| /propertyinsights | mobile      | 99          | 100           | 100            | 100 | 2.2 s | 0   | 40 ms |
| /propertyinsights | desktop     | 100         | 100           | 100            | 100 | 0.5 s | 0   | 0 ms  |
| /404              | mobile      | 100         | 100           | 100            | 63  | 1.7 s | 0   | 60 ms |
| /404              | desktop     | 100         | 100           | 100            | 63  | 0.4 s | 0   | 0 ms  |

The 404 page is audited at `/404` (Lighthouse won't audit a response with a 404 status). Its SEO score is low on purpose: it carries `noindex`, so "page is blocked from indexing" fails by design.

**Page weight** (every lazy image loaded, brotli-estimated text, 375px at 3× DPR, which is the heaviest case): home 429 KB, About 545 KB (was ≈ 2.8 MB), AI CMA 528 KB, AI Property Insights 399 KB, 404 197 KB. About 140 KB of each is Google Analytics. First-party JS: 6.3 KB (budget 15 KB).

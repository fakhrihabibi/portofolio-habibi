# Performance & Resilience Assessment — Phase 13B.11 & Phase 14E

- **Date:** 2026-12-26
- **Production URL:** `https://portofolio-habibi23.vercel.app` (Commit `ae7f09a2e096c9c88528605f8f8f2268a973d98a`)
- **Tool:** Isolated `lighthouse@13.9.1`, `HeadlessChrome/159.0.0.0`, Node.js `v24.15.0`.

---

## 1. Live Production Lighthouse Results (`30` Runs — Median of 3/Combo)

| Route | Profile | Perf | A11y | BP | SEO | LCP | CLS | TBT | Transfer |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` | Mobile | **99** | **100** | **100** | **100** | `1,070 ms` | `0.0294` | `116 ms` | `217,708 B` |
| `/` | Desktop | **100** | **100** | **100** | **100** | `292 ms` | `0.0467` | `0 ms` | `209,297 B` |
| `/about` | Mobile | **100** | **100** | **100** | **100** | `922 ms` | `0.0109` | `16 ms` | `140,673 B` |
| `/about` | Desktop | **100** | **100** | **100** | **100** | `283 ms` | `0.0160` | `0 ms` | `252,017 B` |
| `/projects` | Mobile | **100** | **100** | **100** | **100** | `1,065 ms` | `0.0007` | `0 ms` | `157,528 B` |
| `/projects` | Desktop | **100** | **100** | **100** | **100** | `290 ms` | `0.0284` | `0 ms` | `157,543 B` |
| `/projects/sipintar` | Mobile | **100** | **100** | **100** | **100** | `1,067 ms` | `0.0013` | `0 ms` | `152,175 B` |
| `/projects/sipintar` | Desktop | **100** | **100** | **100** | **100** | `298 ms` | `0.0128` | `0 ms` | `127,055 B` |
| `/projects/panjir` | Mobile | **100** | **100** | **100** | **100** | `1,211 ms` | `0.0013` | `71 ms` | `192,286 B` |
| `/projects/panjir` | Desktop | **100** | **100** | **100** | **100** | `293 ms` | `0.0128` | `0 ms` | `157,862 B` |

- **Budget Compliance:** Homepage inline JS is `~1.54 KB` gzip (`<= 50 KB` budget); homepage mobile cold transfer is `217,708 B` (`<= 500 KB` budget); all `LCP <= 1,211 ms` (`<= 2.5 s`) and `CLS <= 0.0467` (`<= 0.1`).
- **Lab vs. Field Boundary:** Lighthouse measurements are simulated lab data; real-user Core Web Vitals (CrUX / field INP) require live visitor traffic.

---

## 2. Controlled Localhost Resilience Benchmark (`127.0.0.1:4328` Only)

- **Bounded Localhost Run (`200` requests, concurrency `10`, zero production traffic):** `errorRate: 0`, `throughput: 591.7 req/s`, `p50: 8.85 ms`, `p95: 15.24 ms`, `p99: 20.62 ms`.
- **Phase 14J Grafana k6 `v2.4.0` Bounded Localhost Suite (`127.0.0.1:4328`, 6 scenarios: smoke `2 VU`, baseline `10 VU`, stress `10→50 VU`, spike `60 VU`, soak `15 VU`, recovery `5 VU`; abort threshold `rate<0.05`):** `21,024` total requests, **`350.3 req/s`**, **`0%` error rate**, `p50: 1.07 ms`, `p95: 3.00 ms`, `max: 57.09 ms`, clean recovery.
- **Disclaimer:** Localhost loopback throughput does **not** prove Vercel edge DDoS mitigation capacity.

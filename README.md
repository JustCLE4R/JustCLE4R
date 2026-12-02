<a href="https://yudistira.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header-light.svg" width="100%" alt="Dimas Yudistira. Full-stack developer, backend-first. Software, systems, and the problems between them.">
  </picture>
</a>

<p align="center">
  <a href="https://yudistira.dev"><img src="https://img.shields.io/badge/yudistira.dev-121411?style=for-the-badge&logo=googlechrome&logoColor=ee5112" alt="Portfolio"></a>
  <a href="https://www.linkedin.com/in/d-yudistira/"><img src="https://img.shields.io/badge/LinkedIn-121411?style=for-the-badge&logo=linkedin&logoColor=ee5112" alt="LinkedIn"></a>
  <a href="mailto:d.yudistira2003@gmail.com"><img src="https://img.shields.io/badge/Email-121411?style=for-the-badge&logo=gmail&logoColor=ee5112" alt="Email"></a>
  <a href="https://t.me/Yudist_ira"><img src="https://img.shields.io/badge/Telegram-121411?style=for-the-badge&logo=telegram&logoColor=ee5112" alt="Telegram"></a>
  <a href="https://yudistira.dev/dimas-yudistira-cv.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-ee5112?style=for-the-badge&logo=readthedocs&logoColor=white" alt="Résumé (PDF)"></a>
</p>

### `(01)` Now

I build web applications, APIs and tools that keep systems running, with about four years of development behind me. Most of my work is backend: business rules, validation, and the code that keeps them honest.

- 🛰️ **Operations & Support at Hutabyte.** I watch tracking platforms (Grafana, Kafka, Rancher), dig into dashboard anomalies, and build small tools that take the repetition out of support work.
- 🖥️ **Running a home server.** A ThinkCentre on Debian with services in Docker, reachable through Cloudflare Tunnel and Tailscale. It's where I learn what "running in production" really involves.
- 🎓 **B.Sc. Computer Science, UIN Sumatera Utara.** My thesis was the weather station below.

### `(02)` Selected routes

I draw each project as a **route**: the path its data takes, from where something happens to where someone can act on it. Every station is a real component from the repository. Click a route to read its case study.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/legend-dark.svg">
  <img src="assets/legend-light.svg" width="100%" alt="Legend: filled dot, built by me. Half-filled, built with a collaborator. Hollow, hardware, services and tools it connects to.">
</picture>

<a href="https://yudistira.dev/work/weather-station">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/route-weather-station-dark.svg">
    <img src="assets/route-weather-station-light.svg" width="100%" alt="Weather station route: Sensors, ESP32 firmware, Express API, Forecast, Dashboard">
  </picture>
</a>

> An ESP32 weather station feeding a live dashboard, with a seven-day rainfall forecast from an LSTM model. · [case study](https://yudistira.dev/work/weather-station) · [repo](https://github.com/JustCLE4R/weather-monitoring)

<a href="https://yudistira.dev/work/telehook">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/route-telehook-dark.svg">
    <img src="assets/route-telehook-light.svg" width="100%" alt="teleHook route: telehook-watch, curl, teleHook API, Telegram Bot API, Chat">
  </picture>
</a>

> A small NestJS service that turns one curl call into a Telegram alert, with the diagnostics attached. · [case study](https://yudistira.dev/work/telehook) · [repo](https://github.com/JustCLE4R/teleHook)

<a href="https://yudistira.dev/work/minestatus">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/route-minestatus-dark.svg">
    <img src="assets/route-minestatus-light.svg" width="100%" alt="minestatus route: Paper server, Log watcher, Express backend, Socket.IO, Dashboard">
  </picture>
</a>

> A real-time dashboard for a self-hosted Minecraft server: who is online, what they have built, and what the server is saying. · [case study](https://yudistira.dev/work/minestatus) · [repo](https://github.com/JustCLE4R/minestatus)

<a href="https://yudistira.dev/work/tracer-study">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/route-tracer-study-dark.svg">
    <img src="assets/route-tracer-study-light.svg" width="100%" alt="Tracer Study route: Graduates and employers, Laravel app, MySQL, Import and export, Reports">
  </picture>
</a>

> A Laravel system for following graduates into work, built for UIN Sumatera Utara with a collaborator. · [case study](https://yudistira.dev/work/tracer-study) · [repo](https://github.com/JustCLE4R/tracer-study)

<details>
  <summary><b>More on the bench</b></summary>
  <br>

| Project | What it is |
| --- | --- |
| [**Rhea**](https://yudistira.dev/work/rhea) | A self-hosted collection of 87 small web tools. 85 run entirely in the browser; two use a Fastify API with a sandboxed download worker. |
| [**Dungeon Theory**](https://yudistira.dev/work/dungeon-theory) | A guild website with a chronicle timeline and a siphon ledger read live from a Google Sheet. Built with TanStack Start and React 19. |
| [**TgTunnel**](https://github.com/JustCLE4R/TgTunnel) | A Telegram bot that hands out temporary ngrok tunnels, each on the user's own account. |
| [**UINSU systems**](https://yudistira.dev/work) | Accreditation (AIPT, APS), an academic repository, document management and MoU records, built while I was a programmer at the university. |

</details>

### `(03)` How I work

<table>
  <tr>
    <td width="50%" valign="top"><b>1 · Understand the system before changing it.</b><br>Read the logs, follow the workflow, find where the time goes. The useful fix is usually smaller than the first idea.</td>
    <td width="50%" valign="top"><b>2 · Make failure explicit.</b><br>A partial success should say which part failed. teleHook answers <code>207</code> with a result for every chat instead of a vague "OK".</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><b>3 · Don't do work when nothing has changed.</b><br>Watch the log instead of polling, cache what is expensive, emit only on change.</td>
    <td width="50%" valign="top"><b>4 · Write down why.</b><br>Code says what; a <a href="https://github.com/JustCLE4R/teleHook/blob/main/docs/decisions.md">decision log</a> says why, and what was rejected.</td>
  </tr>
</table>

### `(04)` What I work with

| | |
| --- | --- |
| **Backend** | <img src="assets/stack/backend.svg" height="40" alt="PHP, Laravel, TypeScript, NestJS, Node.js, Express, Fastify"><br><sub>+ REST API design</sub> |
| **Data** | <img src="assets/stack/data.svg" height="40" alt="MySQL, PostgreSQL, Prisma, Sequelize, Redis"><br><sub>+ BullMQ job queues · query tuning (N+1 removal, caching)</sub> |
| **Real-time** | <img src="assets/stack/realtime.svg" height="40" alt="Socket.IO, Telegram Bot API"><br><sub>+ RCON · file watching (chokidar)</sub> |
| **Frontend** | <img src="assets/stack/frontend.svg" height="40" alt="Vue, Vuetify, React, Tailwind CSS, Bootstrap, jQuery"> |
| **Infra & ops** | <img src="assets/stack/infra.svg" height="40" alt="Debian, Docker, Nginx, Cloudflare, Tailscale, Grafana, Kafka, Rancher, Git"><br><sub>+ systemd</sub> |
| **Devices & models** | <img src="assets/stack/devices.svg" height="40" alt="ESP32, Arduino, Python, TensorFlow"><br><sub>+ LSTM forecasting</sub> |

---

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-streak-stats.herokuapp.com?user=JustCLE4R&hide_border=true&date_format=j%20M%5B%20Y%5D&background=0f110f&stroke=2b2f2a&ring=ff6a2e&fire=ff6a2e&currStreakNum=ecede7&sideNums=ecede7&currStreakLabel=ff8e5e&sideLabels=9a9e94&dates=9a9e94">
    <img src="https://github-readme-streak-stats.herokuapp.com?user=JustCLE4R&hide_border=true&date_format=j%20M%5B%20Y%5D&background=efefea&stroke=cfd2c8&ring=ee5112&fire=ee5112&currStreakNum=121411&sideNums=121411&currStreakLabel=b83e0c&sideLabels=5d6159&dates=5d6159" alt="GitHub contribution streak" width="560">
  </picture>
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=JustCLE4R&style=flat-square&color=ee5112&label=profile+views" alt="Profile views">
</p>

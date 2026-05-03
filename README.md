# SysCLI — System Management CLI + Dashboard

A full-stack terminal-based system management tool with a modern React dashboard UI.
Built entirely with Node.js (backend CLI) and React + Vite + Tailwind CSS (frontend).

---

## What is this project?

SysCLI is two things in one:

1. **A real CLI tool** (`syscli`) — runs in your terminal, manages your system
2. **A web dashboard** — a React UI that connects to the CLI via a local API server and shows live system metrics

You can use the CLI directly in your terminal, or open the browser dashboard to run commands and monitor your system visually.

---

## Tech Stack

| Layer | Technology |
|---|---|
| CLI Backend | Node.js (no external dependencies) |
| API Server | Express.js + CORS |
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Build Tool | Vite |

---

## Project Structure

```
root/
├── Moderncliapplicationui/        # Frontend (React + Vite)
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.tsx            # Main app — connects to API
│   │   │   └── components/
│   │   │       ├── StatusBar.tsx      # Top bar with live CPU/memory
│   │   │       ├── Sidebar.tsx        # Quick command sidebar
│   │   │       ├── TerminalOutput.tsx # Terminal log display
│   │   │       ├── CommandInput.tsx   # Input with autocomplete + history
│   │   │       ├── CommandHints.tsx   # Keyboard shortcut hints
│   │   │       ├── ViewToggle.tsx     # Switch CLI ↔ Dashboard
│   │   │       ├── DashboardView.tsx  # Visual dashboard with cards
│   │   │       └── MiniTerminal.tsx   # Embedded terminal in dashboard
│   │   └── styles/
│   ├── package.json
│   └── vite.config.ts
│
└── syscli/                        # CLI tool + API server
    ├── bin/
    │   └── syscli.js              # CLI entry point
    ├── src/
    │   ├── index.js               # Argument router
    │   ├── commands/
    │   │   ├── index.js           # Command registry
    │   │   ├── help.js            # syscli help
    │   │   ├── info.js            # syscli info
    │   │   ├── status.js          # syscli status
    │   │   ├── config.js          # syscli config
    │   │   ├── scan.js            # syscli scan
    │   │   └── automate.js        # syscli automate
    │   └── utils/
    │       ├── colors.js          # ANSI color codes
    │       ├── logger.js          # Colored terminal output
    │       ├── render.js          # Tables, progress bars, banners
    │       ├── parser.js          # argv parser
    │       ├── monitor.js         # Live CPU / memory / disk metrics
    │       ├── store.js           # Config file read/write
    │       ├── scheduler.js       # Task scheduling engine
    │       ├── runner.js          # Task execution engine
    │       ├── scanner.js         # File system threat scanner
    │       └── report.js          # Scan report writer
    ├── server.js                  # Express API server (bridges CLI ↔ frontend)
    └── package.json
```

---

## Features

### CLI Features
- **System Info** — platform, CPU model, cores, RAM, hostname, Node.js version
- **Live Monitoring** — real CPU usage (sampled), memory, disk with color-coded progress bars
- **Config Manager** — persistent key/value store saved to `~/.syscli/config.json`
- **File Scanner** — detects dangerous extensions, suspicious filenames, malware patterns, oversized files
- **Scan Reports** — JSON reports auto-saved to `~/.syscli/reports/`
- **Task Automation** — schedule backup tasks (hourly / daily / weekly), no daemon needed
- **Professional UI** — bordered tables, animated progress bars, colored badges, section banners

### Dashboard Features
- **Live CPU & Memory cards** — real data from your machine, updates every 3 seconds
- **Disk usage** — real C: drive stats
- **Terminal emulator** — type any syscli command, see real output in the browser
- **Command autocomplete** — Tab to complete, ↑↓ for history
- **Quick action buttons** — one-click scan, backup, config, optimize
- **Automation toggles** — enable/disable monitor and auto-backup visually
- **CLI ↔ Dashboard toggle** — switch views without losing terminal history

---

## Requirements

- Node.js >= 16.0.0
- npm

---

## Installation

```bash
# Clone the repo
git clone https://github.com/saurav688/TERMINAL-BASED-COMMAND-LINE-INTERFACE
cd syscli

# Install CLI dependencies
cd syscli
npm install

# Install frontend dependencies
cd ../Moderncliapplicationui
npm install
```

---

## Running the Project

You need two terminals.

**Terminal 1 — Start the API server:**
```bash
cd syscli
node server.js
# API running at http://localhost:3001
```

**Terminal 2 — Start the frontend:**
```bash
cd Moderncliapplicationui
npm run dev
# Frontend at http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## Using the CLI Directly

Install globally:
```bash
cd syscli
npm link
```

Then use from anywhere:
```bash
syscli help
syscli info
syscli status
syscli config set theme dark
syscli config get theme
syscli config list
syscli scan system
syscli scan system --path ./myproject --depth 3
syscli automate backup daily
syscli automate backup hourly --source ./data --dest ./backups
syscli automate list
syscli automate run
syscli automate remove backup
```

---

## API Endpoints

The Express server (`server.js`) exposes two endpoints:

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/run` | Run any syscli command, returns output |
| `GET` | `/api/status` | Returns live CPU, memory, disk metrics |

**POST /api/run — example:**
```json
// Request
{ "command": "syscli status" }

// Response
{ "output": "...", "error": "", "code": 0 }
```

**GET /api/status — example response:**
```json
{
  "cpu": 21.6,
  "mem": { "totalGB": 15.4, "usedGB": 10.89, "freeGB": 4.51, "usedPercent": 70.7 },
  "disk": { "mount": "C:\\", "totalGB": 202.15, "usedGB": 177.42, "freeGB": 24.73, "usedPercent": 87.8 },
  "cpuInfo": { "model": "AMD Ryzen 5 5600H", "cores": 12, "speedMHz": 3294 }
}
```

---

## How Task Scheduling Works

SysCLI uses a **check-on-run** model — no background daemon needed.

```
syscli automate backup daily
  → writes { nextRun: now + 24h } to ~/.syscli/schedules.json

syscli automate run
  → reads schedules.json
  → if nextRun <= now  →  execute task  →  update nextRun + lastRun
  → if nextRun > now   →  skip
```

To automate fully, hook into your OS scheduler:

**Windows Task Scheduler:**
```
Action:  node C:\path\to\syscli\bin\syscli.js automate run
Trigger: Every 1 hour
```

**Linux crontab** (`crontab -e`):
```
0 * * * * syscli automate run
```

---

## Data Files

All persistent data lives in `~/.syscli/`:

| Path | Purpose |
|---|---|
| `~/.syscli/config.json` | Key/value config store |
| `~/.syscli/schedules.json` | Scheduled task registry |
| `~/.syscli/reports/scan-*.json` | Scan reports (one per scan) |

---

## Global CLI Flags

| Flag | Description |
|---|---|
| `--help`, `-h` | Show help |
| `--version`, `-v` | Show version |
| `--debug` | Show full error stack traces |

---

## Cross-Platform Support

| Feature | Windows | Linux | macOS |
|---|---|---|---|
| CPU monitoring | ✅ | ✅ | ✅ |
| Memory monitoring | ✅ | ✅ | ✅ |
| Disk monitoring | ✅ (PowerShell/wmic) | ✅ (df) | ✅ (df) |
| File scanner | ✅ | ✅ | ✅ |
| Colored output | ✅ (Windows Terminal) | ✅ | ✅ |
| Task scheduling | ✅ (Task Scheduler) | ✅ (cron) | ✅ (cron) |

---

## Use Cases

### 1. Developer Workstation Monitor
Keep an eye on your machine while running heavy builds or dev servers.
```bash
syscli status          # check CPU/memory before starting a build
syscli scan system     # make sure no rogue processes left suspicious files
```
Open the dashboard in a browser tab — live CPU and memory update every 3 seconds while you work.

---

### 2. Automated Daily Backups
Set up a backup schedule for your project folders and forget about it.
```bash
syscli automate backup daily --source C:\projects --dest D:\backups
syscli automate list       # confirm it's scheduled
```
Add `syscli automate run` to Windows Task Scheduler or Linux cron — backups run automatically every day.

---

### 3. System Health Check Before Deployment
Run a quick health check before pushing to production.
```bash
syscli status              # verify CPU and memory are not maxed out
syscli scan system --path ./dist --depth 2   # scan build output for suspicious files
syscli config get env      # confirm environment is set correctly
```

---

### 4. Config Management Across Environments
Store and retrieve environment-specific settings without editing files manually.
```bash
syscli config set env production
syscli config set api_url https://api.example.com
syscli config set log_level verbose
syscli config list         # review all settings at once
```

---

### 5. Security Audit on a Directory
Scan a downloads folder or external drive for potentially dangerous files.
```bash
syscli scan system --path D:\Downloads --depth 3
# Flags .exe, .bat, .vbs, ransomware artifacts, suspicious filenames
# Saves a full JSON report to ~/.syscli/reports/
```

---

### 6. Team Onboarding Tool
New team member sets up their environment using the CLI.
```bash
syscli info                          # verify system meets requirements
syscli config set project myapp
syscli config set node_env development
syscli automate backup daily --source ./src
```

---

### 7. Browser-Based Remote Dashboard
Run the API server on a machine and open the dashboard from any browser on the same network.
```bash
# On the target machine
node server.js
# Open http://<machine-ip>:3001 from another device
```
View live CPU, memory, disk and run commands remotely through the browser UI.

---

### 8. Scheduled Maintenance Automation
Automate routine maintenance tasks on a schedule.
```bash
syscli automate backup weekly --source ./logs --dest ./archive
```
Combined with cron or Task Scheduler, this runs every week without any manual intervention.

---

## License

MIT

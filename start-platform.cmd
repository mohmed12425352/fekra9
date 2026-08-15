@echo off
cd /d "%~dp0"
set NODE_OPTIONS=--max-old-space-size=2048
npm run dev -- --host 127.0.0.1 --port 8080 > vite-run.out.log 2> vite-run.err.log


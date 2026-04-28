const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || 'v1';

app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url} — pod: ${os.hostname()}`);
  next();
});

app.get('/', (req, res) => {
  const uptime = process.uptime();
  const html = `
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>K8s Diagnostic Tool</title>
  <style>
    body {
      background-color: #ffffff;
      color: #000000;
      font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
      padding: 40px;
      display: flex;
      justify-content: center;
    }
    .container {
      width: 100%;
      max-width: 600px;
      border: 2px solid #000;
      padding: 30px;
    }
    .header {
      border-bottom: 2px solid #000;
      padding-bottom: 20px;
      margin-bottom: 25px;
    }
    h1 {
      font-size: 20px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 10px;
    }
    .description {
      font-size: 13px;
      line-height: 1.4;
      color: #333;
    }
    .stats-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }
    .stats-row {
      border-bottom: 1px solid #eee;
    }
    .stats-row:last-child {
      border-bottom: none;
    }
    .label {
      padding: 12px 0;
      font-weight: bold;
      font-size: 13px;
    }
    .value {
      padding: 12px 0;
      text-align: right;
      font-size: 13px;
    }
    .status-ok {
      background: #000;
      color: #fff;
      padding: 2px 6px;
      font-size: 11px;
      font-weight: bold;
    }
    .footer {
      margin-top: 40px;
      font-size: 11px;
      color: #666;
      border-top: 1px solid #000;
      padding-top: 15px;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Minikube Demo App</h1>
      <p class="description">
        Проект для изучения оркестрации контейнеров с помощью Kubernetes. 
        Приложение — Node.js/Express-сервер. При нескольких репликах 
        <b>hostname</b> меняется — так видна балансировка нагрузки.
      </p>
    </div>
    
    <table class="stats-table">
      <tr class="stats-row">
        <td class="label">System Status</td>
        <td class="value"><span class="status-ok">READY</span></td>
      </tr>
      <tr class="stats-row">
        <td class="label">Pod Hostname</td>
        <td class="value">${os.hostname()}</td>
      </tr>
      <tr class="stats-row">
        <td class="label">App Version</td>
        <td class="value">${VERSION}</td>
      </tr>
      <tr class="stats-row">
        <td class="label">Uptime</td>
        <td class="value">${Math.floor(uptime)}s</td>
      </tr>
      <tr class="stats-row">
        <td class="label">Platform</td>
        <td class="value">${os.platform()} / ${os.arch()}</td>
      </tr>
    </table>

    <div class="footer">
      [INFO] Запрос обслужен Kubernetes-подом.<br>
      [INFO] Обновите страницу, чтобы проверить распределение трафика.<br>
      [INFO] Node.js Runtime: ${process.version}
    </div>
  </div>
</body>
</html>`;
  res.send(html);
});

app.get('/api', (req, res) => {
  res.json({
    pod: os.hostname(),
    version: VERSION,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    node: process.version,
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', pod: os.hostname() });
});

app.get('/ready', (req, res) => {
  res.json({ ready: true });
});

app.listen(PORT, () => {
  console.log(`Server v${VERSION} started on port ${PORT}`);
  console.log(`Pod: ${os.hostname()}`);
});
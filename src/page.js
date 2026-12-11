// Genera el HTML de la pagina principal.
// `commit` es el SHA del commit desplegado (lo inyecta GitHub Actions al construir la imagen).
function renderHomePage(commit) {
  const shortCommit = (commit || 'local').slice(0, 7);

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo | Practica Final DevOps</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🚀</text></svg>">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      font-family: "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;
      color: #e2e8f0;
      background: #0f172a;
      background-image:
        radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.35), transparent 40%),
        radial-gradient(circle at 85% 80%, rgba(236, 72, 153, 0.30), transparent 40%),
        radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.15), transparent 60%);
    }

    .card {
      width: 100%;
      max-width: 640px;
      padding: 48px 40px 32px;
      text-align: center;
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 24px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(12px);
      animation: aparecer 0.7s ease-out;
    }

    .status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      margin-bottom: 28px;
      font-size: 0.85rem;
      font-weight: 600;
      color: #4ade80;
      background: rgba(74, 222, 128, 0.1);
      border: 1px solid rgba(74, 222, 128, 0.3);
      border-radius: 999px;
    }

    .status .dot {
      width: 8px;
      height: 8px;
      background: #4ade80;
      border-radius: 50%;
      animation: pulso 1.6s infinite;
    }

    h1 {
      font-size: clamp(2.5rem, 8vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
    }

    .grad {
      background: linear-gradient(90deg, #818cf8, #e879f9, #38bdf8);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .wave {
      display: inline-block;
      transform-origin: 70% 70%;
      animation: saludar 2.2s ease-in-out infinite;
    }

    .subtitle {
      margin-top: 14px;
      font-size: 1.1rem;
      color: #94a3b8;
    }

    .pipeline {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      margin: 36px 0 32px;
    }

    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      width: 120px;
      padding: 16px 8px;
      background: rgba(30, 41, 59, 0.8);
      border: 1px solid rgba(148, 163, 184, 0.15);
      border-radius: 16px;
      transition: transform 0.2s, border-color 0.2s;
    }

    .step:hover {
      transform: translateY(-4px);
      border-color: rgba(129, 140, 248, 0.6);
    }

    .step .icon { font-size: 1.8rem; }
    .step .name { font-size: 0.85rem; font-weight: 600; color: #e2e8f0; }
    .step .desc { font-size: 0.72rem; color: #94a3b8; }

    .arrow { color: #64748b; font-size: 1.2rem; }

    footer {
      padding-top: 20px;
      font-size: 0.8rem;
      color: #64748b;
      border-top: 1px solid rgba(148, 163, 184, 0.15);
    }

    footer code {
      padding: 2px 8px;
      color: #c4b5fd;
      background: rgba(139, 92, 246, 0.15);
      border-radius: 6px;
      font-family: Consolas, "Courier New", monospace;
    }

    @keyframes aparecer {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @keyframes pulso {
      0%, 100% { opacity: 1; }
      50%      { opacity: 0.3; }
    }

    @keyframes saludar {
      0%, 60%, 100% { transform: rotate(0deg); }
      10%, 30%      { transform: rotate(14deg); }
      20%           { transform: rotate(-8deg); }
      40%           { transform: rotate(-4deg); }
      50%           { transform: rotate(10deg); }
    }

    @media (max-width: 560px) {
      .card { padding: 36px 20px 24px; }
      .arrow { display: none; }
    }
  </style>
</head>
<body>
  <main class="card">
    <span class="status"><span class="dot"></span>En línea</span>

    <h1><span class="grad">¡Hola Mundo!</span> <span class="wave">👋</span></h1>
    <p class="subtitle">Práctica Final DevOps — CI/CD con GitHub Actions</p>

    <section class="pipeline" aria-label="Pipeline de CI/CD">
      <div class="step">
        <span class="icon">🧪</span>
        <span class="name">Pruebas</span>
        <span class="desc">Jest + Supertest</span>
      </div>
      <span class="arrow">→</span>
      <div class="step">
        <span class="icon">🐳</span>
        <span class="name">Docker Hub</span>
        <span class="desc">Imagen publicada</span>
      </div>
      <span class="arrow">→</span>
      <div class="step">
        <span class="icon">🚀</span>
        <span class="name">Render</span>
        <span class="desc">En producción</span>
      </div>
    </section>

    <footer>
      Node.js + Express · Commit desplegado <code>${shortCommit}</code>
    </footer>
  </main>
</body>
</html>`;
}

module.exports = { renderHomePage };

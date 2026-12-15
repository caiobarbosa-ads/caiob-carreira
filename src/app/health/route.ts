// Rota de saúde para o healthcheck do container e o monitor do UptimeRobot.
// Route Handlers não são cacheados por padrão: responde a cada requisição.
export function GET() {
  return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
}

import { kvExists } from "@/lib/kv"

export const dynamic = "force-dynamic"

const headers = { "Cache-Control": "no-store" }

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401, headers })
  }

  try {
    if (!(await kvExists("promises"))) {
      console.error("Redis keepalive: live promises key is missing")
      return Response.json({ ok: false, error: "Promises key missing" }, { status: 503, headers })
    }
    return Response.json({ ok: true }, { headers })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    console.error("Redis keepalive failed:", message)
    return Response.json({ ok: false, error: "Redis check failed" }, { status: 503, headers })
  }
}

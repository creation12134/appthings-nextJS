import { fetchApps } from "@/server/actions/actions"

export async function GET(request) {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit')
    const start_from = searchParams.get('start_from')
    const res = await fetchApps();
    const data = res.data
   
    return Response.json({ limit, start_from, data })
  }
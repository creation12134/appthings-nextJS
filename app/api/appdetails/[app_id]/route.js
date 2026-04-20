import { fetchAppDetails } from "@/server/actions/actions";

export async function GET(request, { params }) {
  const app_id = params.app_id;
  const res = await fetchAppDetails(app_id);
  const data = res;
  return Response.json(data);
}
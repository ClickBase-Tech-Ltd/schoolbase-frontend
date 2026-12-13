import { getStaffSession } from "@/lib/auth";

import { buildApiUrl } from "@/lib/api-client";

async function forwardAssessmentAction(
  req: Request,
  { params }: { params: Promise<{ id: string; action: string }> },
  method: "POST" | "PATCH",
) {
  try {
    const session = await getStaffSession();
    if (!session?.schoolId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, action } = await params;

    const response = await fetch(
      buildApiUrl(`/admin/assessments/${id}/${action}`),
      {
        method,
        headers: {
          "x-school-id": session.schoolId,
          ...(method === "PATCH" ? { "Content-Type": "application/json" } : {}),
          cookie: req.headers.get('cookie') || '',
        },
        ...(method === "PATCH" ? { body: await req.text() } : {}),
      }
    );

    const responseText = await response.text();
    let data: unknown = {};
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { error: "The assessment service returned an invalid response" };
    }

    if (!response.ok) {
      const error = typeof data === "object" && data !== null ? data : { error: String(data) };
      return Response.json(error, { status: response.status });
    }

    return Response.json(data);
  } catch (error) {
    console.error("Error performing assessment action:", error);
    return Response.json({ error: "Action failed" }, { status: 500 });
  }
}

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string; action: string }> }
) {
  return forwardAssessmentAction(req, context, "POST");
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string; action: string }> }
) {
  return forwardAssessmentAction(req, context, "PATCH");
}

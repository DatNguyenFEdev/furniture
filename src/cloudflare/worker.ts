import { handleConsultation } from "../lib/consultation-handler";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  LEADS: {
    prepare(query: string): {
      bind(...values: string[]): {
        run(): Promise<{ success: boolean }>;
      };
    };
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/tu-van" || pathname === "/api/tu-van/") {
      if (request.method !== "POST") {
        return Response.json({ message: "Phương thức không được hỗ trợ." }, {
          status: 405,
          headers: { Allow: "POST" },
        });
      }

      return handleConsultation(request, async (requestId, lead) => {
        const result = await env.LEADS.prepare(
          `INSERT INTO consultations (request_id, name, phone, email, building_type, budget, message, consent, received_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
           ON CONFLICT (request_id) DO NOTHING`,
        )
          .bind(requestId, lead.name, lead.phone, lead.email, lead.type, lead.budget, lead.message, lead.receivedAt)
          .run();
        if (!result.success) throw new Error("D1 insert failed");
      });
    }

    if (pathname.startsWith("/api/")) {
      return Response.json({ message: "Không tìm thấy đường dẫn." }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};

import type { z } from "zod";
import { consultationSchema } from "./consultation";

const limit = 16_384;

type Consultation = z.output<typeof consultationSchema>;
type Lead = Omit<Consultation, "requestId" | "website"> & { receivedAt: string };
type SaveLead = (requestId: string, lead: Lead) => Promise<void>;

export async function handleConsultation(request: Request, saveLead: SaveLead, siteUrl?: string) {
  const origin = request.headers.get("origin");
  const configuredOrigin = siteUrl?.trim().replace(/\/+$/, "");
  if (origin && ![new URL(request.url).origin, configuredOrigin].includes(origin)) {
    return Response.json({ message: "Nguồn gửi yêu cầu không hợp lệ." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json") || !request.body) {
    return Response.json({ message: "Định dạng yêu cầu không hợp lệ." }, { status: 415 });
  }

  let payload: unknown;
  const reader = request.body.getReader();
  try {
    const decoder = new TextDecoder();
    let input = "";
    let bytes = 0;
    for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
      bytes += chunk.value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return Response.json({ message: "Nội dung gửi quá dài." }, { status: 413 });
      }
      input += decoder.decode(chunk.value, { stream: true });
    }
    payload = JSON.parse(input + decoder.decode());
  } catch {
    return Response.json({ message: "Không đọc được nội dung gửi." }, { status: 400 });
  }

  const parsed = consultationSchema.safeParse(payload);
  if (!parsed.success) {
    return Response.json({ message: "Vui lòng kiểm tra thông tin đã nhập.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  const { website: _website, requestId, ...consultation } = parsed.data;
  try {
    await saveLead(requestId, { ...consultation, receivedAt: new Date().toISOString() });
    return Response.json({ message: "Yêu cầu tư vấn đã được tiếp nhận." }, { status: 201 });
  } catch (error) {
    // Never log the request, bound SQL parameters, or contact information.
    const type = error instanceof Error ? error.name : "UnknownError";
    console.error("Consultation storage failed", type);
    return Response.json({ message: "Chưa thể lưu yêu cầu. Vui lòng thử lại." }, { status: 503 });
  }
}

import { link, mkdir, unlink, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { handleConsultation } from "@/lib/consultation-handler";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleConsultation(request, async (requestId, lead) => {
    const directory = path.resolve(process.env.LEADS_DIR || ".data/consultations");
    const target = path.join(directory, `${requestId}.json`);
    const temporary = path.join(directory, `.${randomUUID()}.tmp`);
    try {
      await mkdir(directory, { recursive: true, mode: 0o700 });
      await writeFile(temporary, JSON.stringify(lead) + "\n", { flag: "wx", mode: 0o600 });
      try {
        await link(temporary, target);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      }
    } finally {
      await unlink(temporary).catch(() => undefined);
    }
  }, process.env.SITE_URL);
}

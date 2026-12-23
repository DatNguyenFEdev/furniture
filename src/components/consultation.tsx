"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { budgets, buildingTypes, consultationSchema, type ConsultationKey } from "@/lib/consultation";

type FieldErrors = Partial<Record<ConsultationKey, string[]>>;
const contacts = [
  { key: "name", title: "Họ và tên", type: "text", autocomplete: "name", maximum: 100 },
  { key: "phone", title: "Số điện thoại", type: "tel", autocomplete: "tel", maximum: 22 },
  { key: "email", title: "Email (không bắt buộc)", type: "email", autocomplete: "email", maximum: 180 },
] as const;

export function Consultation() {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const request = useRef<{ id: string; fields: string } | null>(null);
  const busy = useRef(false);
  const notice = useRef<HTMLDivElement>(null);

  function showErrors(fields: FieldErrors, form: HTMLFormElement) {
    setErrors(fields);
    const first = Object.keys(fields)[0];
    requestAnimationFrame(() => {
      const field = first && form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      else notice.current?.focus();
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = { ...Object.fromEntries(data), consent: data.has("consent") };
    const snapshot = JSON.stringify(fields);
    if (request.current?.fields !== snapshot) request.current = { id: crypto.randomUUID(), fields: snapshot };

    const parsed = consultationSchema.safeParse({ ...fields, requestId: request.current.id });
    if (!parsed.success) {
      setStatus("error");
      setMessage("Vui lòng kiểm tra các mục được đánh dấu.");
      showErrors(parsed.error.flatten().fieldErrors, form);
      return;
    }

    busy.current = true;
    setErrors({});
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/tu-van", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json() as { message: string; fields?: FieldErrors };
      setMessage(result.message);
      setStatus(response.ok ? "success" : "error");
      if (response.ok) {
        form.reset();
        request.current = null;
      }
      showErrors(result.fields ?? {}, form);
    } catch {
      setStatus("error");
      setMessage("Chưa thể xác nhận yêu cầu. Vui lòng thử lại.");
      requestAnimationFrame(() => notice.current?.focus());
    } finally {
      busy.current = false;
    }
  }

  const fieldProps = (key: ConsultationKey) => ({
    id: `consult-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `error-${key}` : undefined,
  });
  const error = (key: ConsultationKey) => errors[key] && <span className="field-error" id={`error-${key}`}>{errors[key]?.[0]}</span>;

  return <form className="consultation-form" onSubmit={submit} noValidate aria-label="Đăng ký tư vấn" aria-busy={status === "sending"}>
    <fieldset disabled={status === "sending"}>
      <legend className="sr-only">Thông tin công trình và cách liên hệ</legend>
      <div className="fields">
        {contacts.map(({ key, title, type, autocomplete, maximum }) => <div className="field" key={key}>
          <label htmlFor={`consult-${key}`}>{title}</label>
          <input {...fieldProps(key)} type={type} autoComplete={autocomplete} maxLength={maximum} required={key !== "email"} />
          {error(key)}
        </div>)}
        <div className="field">
          <label htmlFor="consult-type">Loại công trình</label>
          <select {...fieldProps("type")} defaultValue="" required><option value="" disabled>Chọn loại công trình</option>{buildingTypes.map((item) => <option key={item}>{item}</option>)}</select>
          {error("type")}
        </div>
        <div className="field field-wide">
          <label htmlFor="consult-budget">Ngân sách dự kiến</label>
          <select {...fieldProps("budget")} defaultValue="" required><option value="" disabled>Chọn khoảng ngân sách</option>{budgets.map((item) => <option key={item}>{item}</option>)}</select>
          {error("budget")}
        </div>
        <div className="field field-wide">
          <label htmlFor="consult-message">Nhu cầu thiết kế và thi công</label>
          <textarea {...fieldProps("message")} rows={3} maxLength={2500} required placeholder="Địa điểm, diện tích và những gì bạn mong muốn…" />
          {error("message")}
        </div>
      </div>
      <div className="sr-only" aria-hidden="true"><label htmlFor="consult-website">Website</label><input type="text" id="consult-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="consent">
        <div><input {...fieldProps("consent")} type="checkbox" required /><label htmlFor="consult-consent">Tôi đồng ý với <Link href="/chinh-sach-bao-mat">chính sách bảo mật</Link>.</label></div>
        {error("consent")}
      </div>
      <button type="submit" className="action action-solid ts-button">
        {status === "sending" ? "Đang gửi yêu cầu…" : "Gửi yêu cầu tư vấn"}<ArrowUpRight size={18} aria-hidden="true" />
      </button>
    </fieldset>
    <div className={`form-status ${status}`} ref={notice} role="status" tabIndex={-1}>
      {status === "success" && <Check size={18} aria-hidden="true" />}
      {message}
    </div>
  </form>;
}

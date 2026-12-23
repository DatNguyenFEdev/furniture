import { z } from "zod";
import { categories } from "./content";

export const buildingTypes = [...categories, "Khác"] as const;
export const budgets = [
  "Chưa xác định", "Dưới 300 triệu", "300–700 triệu", "700 triệu–1,5 tỷ", "Trên 1,5 tỷ",
] as const;

export const consultationSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ và tên.").max(100, "Họ và tên tối đa 100 ký tự."),
  phone: z.string().trim().max(22, "Vui lòng kiểm tra số điện thoại.").refine((phone) => /^\+?[\d ().-]+$/.test(phone) && /^(?:0|84|\+84)?\d{9,12}$/.test(phone.replace(/[ ().-]/g, "")), "Vui lòng nhập số điện thoại hợp lệ."),
  email: z.string().trim().max(180, "Email tối đa 180 ký tự.").refine((email) => !email || z.string().email().safeParse(email).success, "Vui lòng kiểm tra địa chỉ email."),
  type: z.enum(buildingTypes, { errorMap: () => ({ message: "Vui lòng chọn loại công trình." }) }),
  budget: z.enum(budgets, { errorMap: () => ({ message: "Vui lòng chọn ngân sách dự kiến." }) }),
  message: z.string().trim().min(10, "Vui lòng mô tả nhu cầu từ 10 ký tự.").max(2500, "Nội dung tối đa 2.500 ký tự."),
  consent: z.literal(true, { errorMap: () => ({ message: "Vui lòng xác nhận đồng ý với chính sách bảo mật." }) }),
  website: z.string().max(0).optional(),
  requestId: z.string().uuid(),
});

export type ConsultationKey = "name" | "phone" | "email" | "type" | "budget" | "message" | "consent";

# Nếp — website kiến trúc và nội thất

Website tiếng Việt giới thiệu dịch vụ tư vấn thiết kế, sản xuất và thi công nội thất. Dự án dùng Next.js App Router, React, TypeScript và Tailwind CSS. Bản public chạy trên Cloudflare Workers, với Cloudflare D1 lưu yêu cầu tư vấn.

**[Xem website đang chạy trên Cloudflare](https://nep-noi-that.duydat10122001.workers.dev/)**

![Ảnh hero minh họa phòng khách biệt thự với vách gỗ óc chó và cửa kính nhìn ra vườn](public/images/hero.webp)

## Tính năng

- Giới thiệu dịch vụ, quy trình làm việc và các bài viết về nội thất.
- Portfolio có bộ lọc theo loại công trình, trang chi tiết và thư viện ảnh toàn màn hình.
- Biểu mẫu tư vấn có kiểm tra dữ liệu, trạng thái gửi và idempotency khi gửi lại.
- Giao diện responsive, điều hướng bàn phím và tùy chọn giảm chuyển động.
- Metadata, Open Graph, sitemap và dữ liệu có cấu trúc khi cấu hình tên miền chính thức.

Các hồ sơ dự án và ảnh hiện tại được ghi chú là minh họa.

## Chạy tại máy

Yêu cầu Node.js 22.19.0 trở lên.

```bash
git clone https://github.com/DatNguyenFEdev/furniture.git
cd furniture
npm ci
npm run dev
```

Mở URL ở dòng `Local` trong terminal sau khi thấy `Ready`. Máy chủ phát triển ưu tiên cổng 3000 và tự thử cổng kế tiếp nếu cổng đang bận. Nếu terminal đã đặt biến `PORT`, dùng `env -u PORT npm run dev` để bật lại chế độ chọn cổng tự động.

Để kiểm tra và chạy bản production:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Nội dung và cấu hình

- `src/lib/site.ts` chứa tên thương hiệu, tên pháp nhân, hotline, email, liên kết Zalo, showroom, mạng xã hội, số liệu và đánh giá. Các mục chưa có dữ liệu được ẩn trên giao diện.
- `src/lib/content.ts` chứa dịch vụ, phương án thiết kế, loại công trình, quy trình và bài viết. Thêm `location` và `area` khi có dữ liệu công trình. Chuyển `sample` thành `false` sau khi thay bằng hồ sơ dự án được phép công bố.
- `src/app/tokens.css` định nghĩa màu sắc, kiểu chữ, khoảng cách và chuyển động. Cormorant Garamond dùng cho tiêu đề và logo, Be Vietnam Pro dùng cho nội dung và các thành phần giao diện. Hai font được tải từ Google Fonts khi mở trang. Yrsa và Lato hỗ trợ tiếng Việt, được lưu cùng giấy phép OFL để dùng khi nguồn font trực tuyến không truy cập được.
- `public/images/` chứa ảnh minh họa do ImageGen tạo từ mô tả nội thất, ánh sáng và vật liệu. Thay ảnh và văn bản thay thế cùng lúc khi đưa hình ảnh thật lên trang.

Bộ ảnh ImageGen được dựng theo ngôn ngữ nhiếp ảnh kiến trúc với góc máy thẳng, ánh sáng tự nhiên và tông gỗ nâu, đá sáng, vải ngà. `hero.webp` là phòng khách biệt thự nhìn ra vườn, với mảng tường tối ở trái dành cho tiêu đề. `villa.webp` và `villa-detail.webp` dùng góc toàn cảnh và góc cận. `apartment.webp`, `townhouse.webp`, `office.webp` và `showroom.webp` lần lượt minh họa phòng ngủ căn hộ, bếp nhà phố, phòng họp và khu trưng bày. `studio.webp` minh họa bàn làm việc với bản vẽ và mẫu hoàn thiện. `material.webp` là cận cảnh gỗ óc chó, đá travertine, gốm và linen.

## Triển khai lên Cloudflare Workers

Next.js xuất giao diện tĩnh vào `out/`. Cloudflare Workers Static Assets phục vụ các trang, font và ảnh WebP. Worker xử lý `POST /api/tu-van` và lưu yêu cầu vào D1. `request_id` là khóa chính để việc gửi lại chỉ tạo một bản ghi. Cách chạy local bằng `npm run dev` tiếp tục dùng hệ thống tệp.

Với bản clone mới, tạo cấu hình triển khai riêng:

```bash
cp wrangler.example.jsonc wrangler.jsonc
```

`wrangler.jsonc` được Git bỏ qua vì chứa ID tài nguyên của tài khoản triển khai. Dùng file đang có nếu đã cấu hình Cloudflare cho dự án.

Sau khi chạy `npm ci`, đăng nhập và kiểm tra database đang có:

```bash
npm run cf -- login
npm run cf -- d1 list
```

Nếu chưa có `nep-noi-that-leads`, tạo database bằng lệnh sau:

```bash
npm run cf -- d1 create nep-noi-that-leads
```

Wrangler được cài theo `package-lock.json`. Điền UUID của database vào `database_id` trong `wrangler.jsonc`, rồi triển khai:

```bash
npm run deploy:cloudflare
```

Lệnh tạo bản xuất, áp dụng migration cho D1 và triển khai Worker. Mở URL `workers.dev` mà Wrangler in ra. Đặt `SITE_URL` thành URL đó hoặc tên miền chính thức trong `.env.local`, rồi chạy lại lệnh deploy để xuất canonical, Open Graph và sitemap theo tên miền thực.

`npm run preview:cloudflare` tạo bản xem trước bằng Wrangler và áp dụng migration vào D1 local. Sau khi triển khai, dùng thử biểu mẫu bằng dữ liệu kiểm thử và kiểm tra bản ghi trong **Storage & databases → D1 → nep-noi-that-leads** trên Cloudflare Dashboard. Cấu hình hiện tại lưu yêu cầu trong D1 để người có quyền trên Cloudflare tiếp nhận.

Tài liệu: [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) và [lệnh D1](https://developers.cloudflare.com/d1/cli-commands/).

## Triển khai bằng máy chủ Node.js

Sao chép `.env.example` thành `.env.local` cho máy phát triển hoặc đặt biến môi trường trên máy chủ. Đặt `SITE_URL` thành URL chính thức trước khi build để bật canonical, Open Graph với URL tuyệt đối, JSON-LD và sitemap. Hồ sơ dự án minh họa vẫn dùng noindex. Bản xem trước để trống `SITE_URL`.

Biểu mẫu gửi đến `POST /api/tu-van`. Máy chủ kiểm tra dữ liệu và ghi mỗi yêu cầu thành một tệp JSON riêng. Gửi lại cùng mã yêu cầu chỉ tạo một bản ghi. Mặc định, dữ liệu nằm tại `.data/consultations`. Khi triển khai, đặt `LEADS_DIR` ngoài thư mục công khai, trên volume bền vững hỗ trợ hard link, với quyền truy cập giới hạn cho người phụ trách tiếp nhận. Bản hiện tại lưu yêu cầu tại máy chủ. Đơn vị vận hành cần theo dõi thư mục này hoặc tích hợp vào hệ thống tiếp nhận nội bộ.

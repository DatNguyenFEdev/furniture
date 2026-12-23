export const photos = {
  studio: { src: "/images/studio.webp", alt: "Bàn làm việc với bản vẽ và mẫu vật liệu trong studio kiến trúc" },
  villa: { src: "/images/villa.webp", alt: "Phòng khách với cầu thang gỗ và ghế vải màu ngà" },
  apartment: { src: "/images/apartment.webp", alt: "Phòng ngủ màu kem với vách gỗ sồi và rèm vải mỏng" },
  townhouse: { src: "/images/townhouse.webp", alt: "Bếp nhà phố với đảo đá sáng màu và hệ tủ gỗ óc chó" },
  office: { src: "/images/office.webp", alt: "Phòng họp với bàn gỗ dài và ghế màu kem" },
  showroom: { src: "/images/showroom.webp", alt: "Showroom với ghế bọc vải và vách gỗ cong" },
  material: { src: "/images/material.webp", alt: "Cận cảnh gỗ óc chó, đá travertine và vải thô" },
  villaDetail: { src: "/images/villa-detail.webp", alt: "Chi tiết phòng khách với rèm mỏng, bàn gỗ và gốm thủ công" },
};

export type Photo = (typeof photos)[keyof typeof photos];
export const categories = ["Biệt thự", "Căn hộ", "Nhà phố", "Văn phòng", "Showroom"] as const;
export type Category = (typeof categories)[number];
type Project = {
  slug: string; name: string; category: Category; style: string; images: Photo[]; concept: string;
  materials: string; solution: string; sample: boolean; location?: string; area?: string;
};

export const projects: Project[] = [
  {
    slug: "biet-thu-tan-cay", name: "Biệt thự Tán Cây", category: "Biệt thự", style: "Hiện đại ấm áp",
    images: [photos.villa, photos.villaDetail, photos.material], sample: true,
    concept: "Không gian sinh hoạt chung lấy khu vườn làm điểm nhìn. Vách gỗ chạy xuyên suốt phòng khách để nối các khu chức năng và làm nền cho ánh sáng thay đổi trong ngày.",
    materials: "Gỗ óc chó, đá travertine, vải dệt và gốm thủ công tạo nên bảng màu trầm ấm.",
    solution: "Hạ thấp đồ nội thất gần cửa kính để giữ tầm nhìn ra vườn. Các khoảng lưu thông nằm phía sau cụm ghế, giúp phòng khách kết nối với cầu thang mà vẫn giữ được một góc ngồi yên tĩnh.",
  },
  {
    slug: "can-ho-khoang-lang", name: "Căn hộ Khoảng Lặng", category: "Căn hộ", style: "Tối giản đương đại",
    images: [photos.apartment, photos.material], sample: true,
    concept: "Phòng ngủ được tổ chức quanh một bảng màu dịu. Ánh sáng đi qua hai lớp rèm để gia chủ điều chỉnh độ sáng từ sáng sớm đến cuối ngày.",
    materials: "Gỗ sồi tông ấm, vải linen và các điểm nhấn bằng kim loại xước.",
    solution: "Vách đầu giường kéo dài làm nền cho hai bàn bên. Tủ cao sát trần đưa đồ dùng vào một mặt phẳng liền mạch, giảm số lượng đồ rời trong phòng.",
  },
  {
    slug: "nha-pho-hien-nang", name: "Nhà phố Hiên Nắng", category: "Nhà phố", style: "Hiện đại tự nhiên",
    images: [photos.townhouse, photos.material], sample: true,
    concept: "Gian bếp mở về phía sân trong để đưa ánh sáng và cây xanh vào giữa nhà.",
    materials: "Đảo bếp ốp đá sáng, tủ gỗ óc chó và sàn màu đất nhạt giữ sự liền mạch với khoảng sân.",
    solution: "Hệ tủ cao gom thiết bị vào một phía, chừa mặt đảo cho cả việc chuẩn bị bữa ăn và trò chuyện. Ánh sáng dưới tủ bổ sung cho khu sơ chế khi trời tối.",
  },
  {
    slug: "van-phong-van-go", name: "Văn phòng Vân Gỗ", category: "Văn phòng", style: "Đương đại",
    images: [photos.office, photos.studio], sample: true,
    concept: "Phòng họp dùng chung cho trao đổi nhanh, trình bày bản vẽ và làm việc với mẫu vật liệu.",
    materials: "Mặt bàn gỗ tông trầm, vải bọc màu ngà và tường thạch cao hiệu ứng mịn.",
    solution: "Một bàn họp dài tạo điểm tập trung. Mảng tường bên cạnh cửa sổ dành cho mẫu vật liệu để có thể đối chiếu dưới ánh sáng tự nhiên.",
  },
  {
    slug: "showroom-dang-moc", name: "Showroom Dáng Mộc", category: "Showroom", style: "Tối giản điêu khắc",
    images: [photos.showroom, photos.material], sample: true,
    concept: "Không gian trưng bày giữ phông nền tiết chế để từng món đồ hiện rõ dáng, tỷ lệ và bề mặt.",
    materials: "Vách gỗ uốn, sàn đá mài, vải dệt nổi và kim loại sẫm.",
    solution: "Vách cong định hướng lối tham quan. Đèn điểm làm rõ vật liệu, trong khi ánh sáng gián tiếp giữ nền sáng vừa đủ để quan sát tổng thể.",
  },
];

export const services = [
  { slug: "thiet-ke-noi-that", name: "Thiết kế nội thất", photo: photos.apartment, description: "Bố trí mặt bằng, phát triển phong cách và lựa chọn vật liệu theo cách bạn sử dụng không gian.", detail: "Hồ sơ có thể gồm mặt bằng bố trí, phối cảnh 3D, bản vẽ kỹ thuật, phương án chiếu sáng và danh mục hoàn thiện theo phạm vi thống nhất.", items: ["Mặt bằng và công năng", "Phối cảnh và bảng vật liệu", "Hồ sơ kỹ thuật nội thất"] },
  { slug: "thi-cong-tron-goi", name: "Thi công nội thất trọn gói", photo: photos.townhouse, description: "Điều phối hạng mục hoàn thiện, lắp đặt và nghiệm thu theo phương án thiết kế đã thống nhất.", detail: "Khối lượng, vật liệu, các mốc bàn giao và cách xử lý phát sinh được trao đổi trước khi triển khai. Từng hạng mục được kiểm tra theo hồ sơ đã duyệt.", items: ["Khối lượng và kế hoạch thi công", "Hoàn thiện và lắp đặt", "Kiểm tra, nghiệm thu và bàn giao"] },
  { slug: "san-xuat-theo-yeu-cau", name: "Sản xuất nội thất theo yêu cầu", photo: photos.material, description: "Phát triển đồ nội thất theo kích thước thực tế, từ bố trí ngăn tủ đến hoàn thiện bề mặt.", detail: "Bản vẽ sản xuất làm rõ kích thước, phụ kiện và cách lắp ghép. Mẫu vật liệu được đối chiếu trước khi gia công để thống nhất màu và cảm giác hoàn thiện.", items: ["Đo đạc và bản vẽ sản xuất", "Duyệt mẫu vật liệu và phụ kiện", "Gia công và lắp đặt"] },
  { slug: "thiet-ke-kien-truc", name: "Thiết kế kiến trúc", photo: photos.villa, description: "Tổ chức hình khối, ánh sáng và luồng di chuyển từ tổng thể công trình đến từng căn phòng.", detail: "Phương án bắt đầu từ hiện trạng khu đất, hướng nắng và nhu cầu sử dụng. Mặt bằng, mặt đứng và các điểm kết nối với nội thất được phát triển cùng nhau.", items: ["Khảo sát và phân tích hiện trạng", "Phương án mặt bằng, mặt đứng", "Hồ sơ theo phạm vi thiết kế"] },
  { slug: "cai-tao-hoan-thien", name: "Cải tạo và hoàn thiện không gian", photo: photos.showroom, description: "Đánh giá những phần có thể giữ lại và tập trung ngân sách vào hạng mục cần thay đổi.", detail: "Hiện trạng được ghi nhận trước khi đề xuất phương án. Phạm vi cải tạo phân biệt phần giữ lại, phần sửa chữa và phần làm mới để việc thi công dễ kiểm soát hơn.", items: ["Đánh giá hiện trạng", "Phương án giữ lại và thay mới", "Kế hoạch hoàn thiện theo hạng mục"] },
];

export const processSteps = [
  ["Tiếp nhận nhu cầu", "Trao đổi về cách sử dụng, phạm vi công việc và ngân sách dự kiến."],
  ["Khảo sát hiện trạng", "Đo đạc và ghi nhận ánh sáng, kết cấu, vị trí kỹ thuật hiện có."],
  ["Tư vấn và lên ý tưởng", "Thống nhất bố trí, cảm hứng thiết kế và hướng lựa chọn vật liệu."],
  ["Thiết kế 3D và thống nhất phương án", "Duyệt phối cảnh, vật liệu và hồ sơ triển khai theo phạm vi công việc."],
  ["Sản xuất và thi công", "Gia công, lắp đặt và kiểm tra theo từng mốc công việc."],
  ["Nghiệm thu và bảo hành", "Đối chiếu hạng mục hoàn thiện và bàn giao hướng dẫn sử dụng, bảo hành."],
];

export const capabilities = [
  ["Thiết kế", "Đặt công năng, ánh sáng và thói quen sinh hoạt vào cùng một phương án."],
  ["Sản xuất", "Đối chiếu kích thước và mẫu hoàn thiện trước khi gia công."],
  ["Phối hợp chuyên môn", "Kết nối bản vẽ thiết kế, sản xuất và lắp đặt."],
  ["Chất lượng vật liệu", "Chọn bề mặt và phụ kiện theo điều kiện sử dụng thực tế."],
  ["Kiểm soát tiến độ", "Theo dõi mốc duyệt, cung ứng và thi công theo từng hạng mục."],
  ["Bảo hành", "Thống nhất phạm vi và điều kiện bảo hành trong hồ sơ bàn giao."],
];

export const articles = [
  { slug: "go-va-da-trong-noi-that", category: "Vật liệu", title: "Gỗ và đá trong cùng một không gian", photo: photos.material,
    summary: "Chọn sắc độ, bề mặt và vị trí sử dụng để hai chất liệu có thể đi cùng nhau lâu dài.",
    sections: [
      ["Bắt đầu từ một bề mặt chủ đạo", "Nếu vân gỗ rõ, hãy thử đặt cạnh đá có nền đều màu. Khi mặt đá có vân lớn, tủ gỗ phẳng và ít chi tiết giúp gian bếp dễ nhìn hơn. Đặt mẫu cạnh nhau ở công trình vào buổi sáng và buổi chiều trước khi chốt màu."],
      ["Chọn hoàn thiện theo cách sử dụng", "Khu bếp cần bề mặt thuận tiện vệ sinh. Với đá tự nhiên, hãy hỏi nhà cung cấp về độ hút nước, quy cách chống thấm và cách xử lý vết bẩn. Với gỗ, kiểm tra cả mặt tấm và các cạnh tiếp xúc với nước."],
      ["Thử một góc nối trước khi thi công", "Mẫu góc nối cho thấy mép đá, khe giữa hai vật liệu và sự thay đổi màu theo ánh sáng. Một chi tiết nhỏ được duyệt sớm giúp tổ lắp đặt có căn cứ rõ ràng khi hoàn thiện."],
    ] },
  { slug: "anh-sang-tu-nhien-cho-nha-o", category: "Kinh nghiệm thiết kế", title: "Đưa ánh sáng tự nhiên vào nhà", photo: photos.villaDetail,
    summary: "Tổ chức mặt bằng và dùng vật liệu để ánh sáng đi sâu hơn vào các phòng.",
    sections: [
      ["Quan sát nhà vào nhiều thời điểm", "Ghi nhận phòng nào sáng vào buổi sáng, phòng nào bị chói vào chiều và khu nào luôn cần đèn. Từ đó, bố trí các hoạt động như làm việc, đọc sách và nấu nướng theo điều kiện sáng phù hợp."],
      ["Giữ đường đi của ánh sáng", "Tủ thấp, vách thoáng, ô kính trong và rèm voan giúp đưa ánh sáng qua khu vực kế bên. Với phòng cần riêng tư, thử kính mờ hoặc rèm hai lớp để điều chỉnh trong ngày."],
      ["Bố trí thêm ánh sáng cho buổi tối", "Đèn đọc sách và đèn chiếu mặt bếp phục vụ những vị trí cần tập trung. Đèn nền hắt tường có thể tạo cảm giác dễ chịu khi phòng chuyển từ ánh sáng tự nhiên sang ánh sáng nhân tạo."],
    ] },
  { slug: "noi-that-am-ap-tiet-che", category: "Xu hướng & cảm hứng", title: "Một căn nhà ấm áp với ít đồ hơn", photo: photos.apartment,
    summary: "Để đường nét, chất liệu và khoảng trống làm rõ điều quan trọng trong mỗi căn phòng.",
    sections: [
      ["Bắt đầu từ các thói quen", "Liệt kê những việc căn phòng cần phục vụ mỗi ngày. Mỗi món đồ nên có vị trí thuận tiện và kích thước đủ dùng. Khoảng trống dành cho di chuyển cũng cần được tính ngay trên mặt bằng."],
      ["Tạo chiều sâu bằng chất liệu", "Màu tường, rèm và ghế có thể gần nhau về sắc độ nếu bề mặt khác nhau. Thử kết hợp vải thô, gỗ và thạch cao mịn trong cùng một góc để thấy chúng thay đổi dưới ánh sáng."],
      ["Chừa chỗ cho những vật dụng có ý nghĩa", "Chọn một vài món gốm, tranh hoặc sách thường dùng để bày. Tủ kín cho các đồ dùng còn lại giúp căn phòng dễ dọn và giữ được sự thư thái khi sinh hoạt."],
    ] },
];

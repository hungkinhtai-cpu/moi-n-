const reviews = [
  {
    name: 'Anh Minh Tuấn',
    car: 'Toyota Fortuner 2020',
    rating: 5,
    title: 'Nhanh, chuyên nghiệp, đúng hẹn',
    content: 'Xe Fortuner bị vỡ kính lái, gọi Kính Tài 8h sáng, 10h đã có kỹ thuật viên đến tận nhà thay xong. Keo dán chắc, không hở gió, kính Veltrio rất sáng và rõ. Rất hài lòng!',
    initial: 'MT',
    color: 'bg-brand-orange',
  },
  {
    name: 'Chị Lan Anh',
    car: 'Honda CR-V 2022',
    rating: 5,
    title: 'Đội ngũ tận tâm, giá hợp lý',
    content: 'Đã thay kính lái và 2 kính hông xe CR-V. Kỹ thuật viên che chắn nội thất rất kỹ, không để dây bẩn lên ghế da. Giá cả minh bạch, không phát sinh phí ngoài. Rất ổn!',
    initial: 'LA',
    color: 'bg-red-500',
  },
  {
    name: 'Anh Quốc Hưng',
    car: 'Mercedes-Benz C300 2021',
    rating: 5,
    title: 'Xứng đáng với xe sang',
    content: 'Rất lo khi xe Mercedes bị nứt kính lái, sợ thợ dở làm hỏng xe. May gặp Kính Tài, kỹ thuật viên rất cẩn thận, dùng keo Sika chính hãng, lắp xong căn chỉnh hoàn hảo như kính gốc.',
    initial: 'QH',
    color: 'bg-amber-600',
  },
  {
    name: 'Chị Thu Hương',
    car: 'Hyundai Tucson 2019',
    rating: 5,
    title: 'Bảo hành thực tế, uy tín',
    content: 'Thay kính xong 3 tháng, phát hiện tiếng rít nhỏ khi chạy tốc độ cao. Gọi lại Kính Tài, nhân viên đến kiểm tra miễn phí ngay ngày hôm sau và xử lý hoàn toàn. Đúng cam kết bảo hành!',
    initial: 'TH',
    color: 'bg-emerald-600',
  },
  {
    name: 'Anh Phước Lộc',
    car: 'Kia Seltos 2023',
    rating: 5,
    title: 'Dịch vụ tận nhà tiện lợi',
    content: 'Bận không đưa xe đến xưởng được, gọi dịch vụ tận nhà của Kính Tài. Đội đến đúng giờ, thi công ngay trước nhà, kính Veltrio chính hãng có hóa đơn rõ ràng. Sẽ giới thiệu bạn bè!',
    initial: 'PL',
    color: 'bg-purple-600',
  },
  {
    name: 'Anh Văn Đức',
    car: 'Ford Ranger 2020',
    rating: 5,
    title: 'Kỹ thuật chuẩn, kỹ lưỡng',
    content: 'Bán tải Ford Ranger kính lái to, lo không có thợ làm được. Kính Tài có kinh nghiệm xe bán tải, dùng kính đúng mã và keo Dow Corning OEM. Nghe tiếng gõ kính rất chắc, yên tâm 100%.',
    initial: 'VĐ',
    color: 'bg-orange-700',
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="w-4 h-4 flex items-center justify-center">
        <i className="ri-star-fill text-amber-400 text-sm" />
      </div>
    ))}
  </div>
);

const Testimonials = () => {
  return (
    <section className="bg-brand-beige py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Khách Hàng Nói Gì
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-dark mt-2">
            Hơn 10.000 Chiếc Xe<br className="hidden md:block" /> Đã Tin Dùng Kính Tài
          </h2>
          <p className="text-gray-500 mt-4 text-base max-w-lg mx-auto">
            Đánh giá thực tế từ chủ xe trên toàn TP.HCM – Quận 5, Bình Tân và các quận lân cận
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 md:p-7 flex flex-col border border-orange-50 hover:-translate-y-1 transition-transform duration-300"
            >
              <Stars count={review.rating} />
              <h3 className="font-semibold text-brand-dark mt-4 mb-2 text-base">
                {review.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed flex-1">
                "{review.content}"
              </p>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 flex items-center justify-center rounded-full ${review.color} text-white text-xs font-bold shrink-0`}>
                  {review.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-dark">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.car}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="https://www.facebook.com/share/1K54efbgaz/"
            target="_blank"
            rel="nofollow noreferrer"
            className="inline-flex items-center gap-2 border border-brand-orange text-brand-orange px-6 py-3 rounded-full text-sm font-medium hover:bg-brand-orange hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-facebook-circle-fill text-sm" />
            </div>
            Xem thêm đánh giá trên Facebook
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

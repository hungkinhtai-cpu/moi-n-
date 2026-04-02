const commitments = [
  {
    icon: 'ri-shield-check-fill',
    title: 'KHÔNG Dùng Kính Kém Chất Lượng',
    desc: 'Chỉ sử dụng kính Veltrio và hàng chính hãng có tem chống giả, được nhập khẩu đạt chuẩn quốc tế.',
    color: 'text-brand-orange',
    bg: 'bg-orange-50',
  },
  {
    icon: 'ri-drop-fill',
    title: 'KHÔNG Rò Rỉ Nước / Gió',
    desc: 'Cam kết kính không bị hở, không bong keo sau lắp đặt. Bảo hành vơi rỡ 12 tháng trong mọi điều kiện thời tiết.',
    color: 'text-brand-orange',
    bg: 'bg-orange-50',
  },
  {
    icon: 'ri-car-fill',
    title: 'KHÔNG Gây Trầy Xước Sơn Xe',
    desc: 'Sử dụng dụng cụ chuyên dụng, che chắn nội thất bằng bạt chuyên dụng trước khi thi công để bảo vệ xe tuyệt đối.',
    color: 'text-brand-orange',
    bg: 'bg-orange-50',
  },
  {
    icon: 'ri-timer-flash-fill',
    title: 'KHÔNG Để Khách Hàng Chờ Đợi',
    desc: 'Dịch vụ tận nhà cấp tốc, kỹ thuật viên có mặt trong 2 giờ. Gọi là có ngay, không làm phiền lịch của bạn.',
    color: 'text-brand-orange',
    bg: 'bg-orange-50',
  },
];

const Commitments = () => {
  return (
    <section className="bg-brand-beige py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Cam Kết Của Chúng Tôi
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-dark mt-2">
            Cam Kết 4 "KHÔNG"<br className="hidden md:block" /> Của Kính Tài
          </h2>
          <p className="text-gray-500 mt-4 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Vì sự an toàn tuyệt đối và sự hài lòng của từng chủ xe là trách nhiệm của chúng tôi
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commitments.map((item, idx) => (
            <div
              key={idx}
              className={`${item.bg} rounded-2xl p-7 flex flex-col items-center text-center border border-orange-100 hover:-translate-y-2 transition-transform duration-300 cursor-default`}
            >
              <div className={`w-16 h-16 flex items-center justify-center rounded-full bg-white mb-5`}>
                <i className={`${item.icon} text-3xl ${item.color}`} />
              </div>
              <h3 className="font-heading font-bold text-brand-dark text-lg leading-snug mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom Slogan */}
        <div className="mt-14 text-center">
          <p className="font-heading text-2xl md:text-3xl text-brand-dark italic">
            "Kính vỡ đừng lo – <span className="text-brand-orange font-bold not-italic">Có Kính Tài lo!"</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Commitments;

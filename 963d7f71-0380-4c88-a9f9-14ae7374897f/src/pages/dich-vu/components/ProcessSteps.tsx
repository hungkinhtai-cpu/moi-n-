const steps = [
  {
    num: '01',
    icon: 'ri-search-eye-line',
    title: 'Tiếp Nhận & Kiểm Tra',
    desc: 'Kỹ thuật viên xác định đời xe, tra mã kính phù hợp theo VIN số. Tư vấn rõ ràng về loại kính, chi phí và thời gian thi công trước khi bắt đầu.',
    duration: '5–10 phút',
  },
  {
    num: '02',
    icon: 'ri-shield-line',
    title: 'Chuẩn Bị & Che Chắn',
    desc: 'Che toàn bộ nội thất bằng bạt chuyên dụng, đặc biệt bảo vệ ghế da, taplo và sàn xe. Không để bụi kính hoặc keo dính vào nội thất trong suốt quá trình thi công.',
    duration: '10 phút',
  },
  {
    num: '03',
    icon: 'ri-tools-line',
    title: 'Tháo Dỡ Chuyên Nghiệp',
    desc: 'Sử dụng dụng cụ chuyên dụng để tháo ron cao su và keo cũ – tuyệt đối không dùng dao hay kéo thủ công gây xước khung. Vệ sinh sạch toàn bộ bề mặt khung kính.',
    duration: '20–30 phút',
  },
  {
    num: '04',
    icon: 'ri-drop-line',
    title: 'Vệ Sinh & Tra Keo OEM',
    desc: 'Làm sạch khung kính bằng dung môi chuyên dụng. Sử dụng keo dán kính đạt chuẩn OEM như Sika Acoustics hoặc Dow Corning 591 – đảm bảo độ bám và chống thấm tuyệt đối.',
    duration: '15 phút',
  },
  {
    num: '05',
    icon: 'ri-focus-3-line',
    title: 'Lắp Đặt & Căn Chỉnh',
    desc: 'Đưa kính Veltrio vào vị trí, căn chỉnh chính xác từng milimet bằng thiết bị đo chuyên dụng. Ép keo đều toàn bộ chu vi, đảm bảo không còn điểm hở nào.',
    duration: '20–30 phút',
  },
  {
    num: '06',
    icon: 'ri-water-percent-line',
    title: 'Kiểm Tra & Bàn Giao',
    desc: 'Test áp lực nước để kiểm tra độ kín tuyệt đối. Hướng dẫn khách hàng: giữ xe trong 24h đầu, tránh rửa xe áp lực cao trong 48h để keo đóng rắn hoàn toàn.',
    duration: '15 phút',
  },
];

const ProcessSteps = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Quy Trình Thi Công
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-dark mt-2">
            6 Bước Thay Kính<br className="hidden md:block" /> Chuẩn Kỹ Thuật
          </h2>
          <p className="text-gray-500 mt-4 text-base max-w-lg mx-auto">
            Mỗi bước đều được thực hiện theo đúng tiêu chuẩn kỹ thuật, không cắt xén, không rút gọn vì sự an toàn của xe bạn.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-brand-beige rounded-2xl p-7 border border-orange-100 hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Step Number */}
              <div className="flex items-start justify-between mb-4">
                <span className="font-heading text-5xl font-bold text-brand-orange/20 leading-none">{step.num}</span>
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-brand-orange shrink-0">
                  <i className={`${step.icon} text-xl text-white`} />
                </div>
              </div>

              <h3 className="font-heading font-bold text-brand-dark text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{step.desc}</p>

              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-time-line text-brand-orange text-xs" />
                </div>
                <span className="text-xs font-medium text-brand-orange">Thời gian: {step.duration}</span>
              </div>

              {/* Connector line for non-last items */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-brand-orange/30 z-10" />
              )}
            </div>
          ))}
        </div>

        {/* Total Time Banner */}
        <div className="mt-10 bg-brand-dark rounded-2xl p-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <p className="text-orange-200 text-sm font-medium mb-1">Tổng thời gian thi công tận nơi</p>
            <p className="font-heading text-white text-3xl md:text-4xl font-bold">
              90 – 120 Phút
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Bao gồm cả thời gian di chuyển đến địa điểm của bạn. Chúng tôi tôn trọng thời gian của khách hàng.
            </p>
          </div>
          <a
            href="tel:0913019397"
            className="inline-flex items-center gap-2 bg-brand-orange text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill text-xs" />
            </div>
            Đặt Lịch Ngay
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;

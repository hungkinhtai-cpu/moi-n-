import { Link } from 'react-router-dom';

const steps = [
  { num: '01', label: 'Tiếp nhận & Xác định đời xe' },
  { num: '02', label: 'Che chắn nội thất chuyên dụng' },
  { num: '03', label: 'Tháo dỡ bằng dụng cụ chuyên nghiệp' },
  { num: '04', label: 'Lắp kính Veltrio & kiểm tra kín nước' },
];

const ServiceCTA = () => {
  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=professional%20mobile%20auto%20glass%20service%20technician%20team%20wearing%20orange%20uniforms%20working%20on%20car%20windshield%20replacement%20at%20residential%20customer%20driveway%20in%20Vietnam%20Ho%20Chi%20Minh%20City%20service%20van%20parked%20nearby%20professional%20equipment%20golden%20afternoon%20natural%20light%20photorealistic%20wide%20angle&width=1440&height=700&seq=kinh-tai-service-bg-01&orientation=landscape"
          alt="Dịch vụ thay kính tận nhà Kính Tài"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-5">
            <span className="w-6 h-px bg-brand-orange" />
            Dịch Vụ Tiêu Chuẩn
          </span>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Thay Kính<br />
            <span className="text-brand-orange">Tận Nhà</span><br />
            Tiện Lợi Tối Đa
          </h2>

          <p className="text-white/80 text-lg leading-relaxed mb-10">
            Kỹ thuật viên mang theo đầy đủ thiết bị chuyên nghiệp đến tận nơi của bạn – xưởng hay nhà ở đều được. <strong className="text-white">Thay kính tận nhà – Chất lượng như tại gara.</strong>
          </p>

          {/* Steps */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {steps.map((step) => (
              <div key={step.num} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
                <span className="text-brand-orange font-heading font-bold text-lg leading-none">{step.num}</span>
                <span className="text-white text-xs font-medium leading-snug">{step.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/dich-vu"
              className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-7 py-4 rounded-full text-base font-semibold hover:bg-orange-600 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Đặt Lịch Ngay
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-calendar-check-fill text-base" />
              </div>
            </Link>
            <a
              href="tel:0915105314"
              className="inline-flex items-center justify-center gap-2 bg-white/15 border border-white/40 text-white px-7 py-4 rounded-full text-base font-medium hover:bg-white/25 transition-colors duration-200 cursor-pointer whitespace-nowrap backdrop-blur-sm"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-phone-fill text-base" />
              </div>
              0915 105 314
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCTA;

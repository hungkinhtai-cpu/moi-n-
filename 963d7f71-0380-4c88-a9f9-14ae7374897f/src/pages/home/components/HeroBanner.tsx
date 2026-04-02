import { Link } from 'react-router-dom';

const HeroBanner = () => {
  return (
    <section className="relative w-full h-screen min-h-[600px] max-h-[900px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=professional%20Vietnamese%20auto%20glass%20technician%20wearing%20orange%20safety%20uniform%20carefully%20installing%20windshield%20on%20white%20luxury%20SUV%20car%20in%20modern%20clean%20bright%20automotive%20service%20workshop%20with%20professional%20LED%20lighting%20specialized%20glass%20installation%20tools%20organized%20workspace%20high%20quality%20photorealistic%20wide%20angle%20photography%20warm%20studio%20lighting&width=1440&height=900&seq=kinh-tai-hero-main-01&orientation=landscape"
          alt="Kỹ thuật viên Kính Tài lắp kính chuyên nghiệp"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/40 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <div className="w-2 h-2 flex items-center justify-center">
              <i className="ri-star-fill text-xs" />
            </div>
            Được tin tưởng bởi hơn 10.000 chủ xe tại TP.HCM
          </div>

          {/* Title */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5 animate-fade-in-up">
            Kính Ô Tô Kính Tài<br />
            <span className="text-brand-orange">15 Năm Uy Tín</span><br />
            Tận Tâm
          </h1>

          {/* Tagline */}
          <p className="text-white/85 text-lg md:text-xl font-light leading-relaxed mb-8 max-w-xl">
            Veltrio – Lá chắn thép cho xế cưng của bạn. Bảo hành <strong className="text-brand-orange font-semibold">vơi rỡ 12 tháng</strong>, dịch vụ tận nhà trong <strong className="text-white font-semibold">2 giờ</strong>.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:0913019397"
              className="inline-flex items-center justify-center gap-3 bg-brand-orange text-white px-7 py-4 rounded-full text-base font-semibold hover:bg-orange-600 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-phone-fill text-base" />
              </div>
              Gọi Ngay: 0913 019 397
            </a>
            <Link
              to="/dich-vu"
              className="inline-flex items-center justify-center gap-2 bg-white/15 border border-white/40 text-white px-7 py-4 rounded-full text-base font-medium hover:bg-white/25 transition-all duration-200 cursor-pointer whitespace-nowrap backdrop-blur-sm"
            >
              Đặt Lịch Tận Nhà
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-arrow-right-line text-base" />
              </div>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-12">
            {[
              { value: '15+', label: 'Năm kinh nghiệm' },
              { value: '10.000+', label: 'Xe đã thay kính' },
              { value: '12 tháng', label: 'Bảo hành vơi rỡ' },
              { value: '2 giờ', label: 'Dịch vụ tận nhà' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-brand-orange font-heading">{stat.value}</div>
                <div className="text-xs text-white/70 mt-1 whitespace-nowrap">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float-up">
        <div className="w-5 h-5 flex items-center justify-center text-white/50">
          <i className="ri-arrow-down-line text-lg" />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;

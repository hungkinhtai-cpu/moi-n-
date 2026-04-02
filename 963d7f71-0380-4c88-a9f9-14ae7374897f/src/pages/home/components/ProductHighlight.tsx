import { Link } from 'react-router-dom';

const features = [
  {
    icon: 'ri-shield-fill',
    title: 'Cấu Trúc Laminated 3 Lớp',
    desc: '2 lớp kính kẹp phim PVB ở giữa. Khi vỡ, mảnh kính dính chặt vào phim, không văng vào người lái.',
  },
  {
    icon: 'ri-sun-fill',
    title: 'Độ Xuyên Sáng 70–75%',
    desc: 'Tầm nhìn rõ nét kể cả ban đêm và trời mưa. Đạt chuẩn quy định an toàn kính lái quốc tế.',
  },
  {
    icon: 'ri-volume-mute-fill',
    title: 'Công Nghệ Cách Âm Vượt Trội',
    desc: 'Giảm thiểu tiếng ồn từ gió và động cơ, mang lại không gian cabin yên tĩnh, thoải mái.',
  },
];

const ProductHighlight = () => {
  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://readdy.ai/api/search-image?query=premium%20Veltrio%20automotive%20windshield%20glass%20cross%20section%20view%20showing%20laminated%20three%20layer%20construction%20with%20PVB%20interlayer%20film%20crystal%20clear%20transparency%20professional%20product%20display%20on%20clean%20light%20background%20orange%20accent%20lighting%20high%20quality%20automotive%20safety%20glass&width=700&height=520&seq=kinh-tai-veltrio-highlight-01&orientation=landscape"
                alt="Kính Veltrio Laminated cấu trúc 3 lớp"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 bg-brand-orange text-white rounded-2xl px-5 py-4 text-center">
              <div className="text-2xl font-heading font-bold">12 Tháng</div>
              <div className="text-xs mt-0.5 font-medium opacity-90">Bảo hành vơi rỡ</div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-6 h-px bg-brand-orange" />
              Sản Phẩm Chủ Lực
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-tight mb-5">
              Kính Veltrio –<br />
              <span className="text-brand-orange">Chuẩn Mực An Toàn</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Không phải kính nào cũng như nhau. Veltrio là dòng kính chính hãng với công nghệ Laminated tiên tiến, đáp ứng tiêu chuẩn OEM của các hãng xe hàng đầu thế giới.
            </p>

            {/* Features */}
            <div className="space-y-5 mb-8">
              {features.map((f, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-orange-50 shrink-0">
                    <i className={`${f.icon} text-xl text-brand-orange`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-dark text-sm mb-1">{f.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/san-pham"
              className="inline-flex items-center gap-2 bg-brand-dark text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-brand-orange transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Xem Toàn Bộ Sản Phẩm
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-sm" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHighlight;

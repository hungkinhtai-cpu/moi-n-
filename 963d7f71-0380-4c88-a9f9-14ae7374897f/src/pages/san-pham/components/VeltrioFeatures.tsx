const specs = [
  {
    icon: 'ri-stack-fill',
    title: 'Cấu Trúc Laminated 3 Lớp',
    detail: 'Gồm 2 lớp kính kẹp một lớp phim PVB (Polyvinyl Butyral) ở giữa. Khi va đập mạnh, các mảnh kính dính chặt vào lớp phim, không văng vào người lái và hành khách – đạt chuẩn an toàn ECE R43 quốc tế.',
    tag: 'An Toàn Tuyệt Đối',
  },
  {
    icon: 'ri-sun-line',
    title: 'Độ Xuyên Sáng ≥ 70–75%',
    detail: 'Đạt trên 70% độ xuyên sáng cho kính lái – đảm bảo tầm nhìn rõ nét kể cả ban đêm, trời mưa hoặc điều kiện sương mù. Đáp ứng và vượt quy chuẩn kỹ thuật QCVN 35:2010/BGTVT của Việt Nam.',
    tag: 'Tầm Nhìn Rõ Nét',
  },
  {
    icon: 'ri-volume-mute-line',
    title: 'Công Nghệ Cách Âm Tiên Tiến',
    detail: 'Lớp phim PVB đặc biệt hấp thụ rung động và triệt tiêu tiếng ồn từ gió, động cơ và đường xá. Giảm đến 3–5 dB so với kính thường, mang lại cabin yên tĩnh và thoải mái hơn khi di chuyển đường dài.',
    tag: 'Cách Âm Vượt Trội',
  },
  {
    icon: 'ri-temp-cold-line',
    title: 'Chống Tia UV & Nhiệt',
    detail: 'Lọc trên 99% tia UV có hại, bảo vệ da và nội thất xe khỏi phai màu. Đồng thời giảm bức xạ nhiệt vào cabin, giúp tiết kiệm điện điều hòa và tăng tuổi thọ nội thất xe.',
    tag: 'Bảo Vệ Sức Khỏe',
  },
];

const VeltrioFeatures = () => {
  return (
    <section className="bg-brand-beige py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-6 h-px bg-brand-orange" />
              Thông Số Kỹ Thuật
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-tight">
              Veltrio – Chuẩn Mực<br />
              <span className="text-brand-orange">An Toàn Quốc Tế</span>
            </h2>
            <p className="text-gray-500 mt-5 text-base leading-relaxed">
              Không phải tự nhiên mà hàng nghìn chủ xe uy tín chọn Veltrio. Đây là những con số và tiêu chuẩn kỹ thuật thực sự đứng sau chất lượng.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="https://readdy.ai/api/search-image?query=premium%20automotive%20windshield%20glass%20cross%20section%20technical%20close%20up%20view%20showing%20laminated%20glass%20layers%20with%20PVB%20interlayer%20film%20visible%20edge%20detail%20crystal%20clarity%20professional%20product%20photography%20warm%20neutral%20background%20high%20quality%20glass%20manufacturing&width=700&height=520&seq=kinh-tai-veltrio-tech-01&orientation=landscape"
              alt="Cấu trúc kỹ thuật kính Veltrio 3 lớp"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute top-4 left-4 bg-brand-orange text-white text-xs font-bold px-4 py-1.5 rounded-full">
              VELTRIO CHÍNH HÃNG
            </div>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {specs.map((spec, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 flex gap-5 border border-orange-100 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-50 shrink-0">
                <i className={`${spec.icon} text-2xl text-brand-orange`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center flex-wrap gap-2 mb-2">
                  <h3 className="font-semibold text-brand-dark text-base">{spec.title}</h3>
                  <span className="text-xs font-medium text-brand-orange bg-orange-50 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    {spec.tag}
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{spec.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VeltrioFeatures;

import { Link } from 'react-router-dom';

const products = [
  {
    name: 'Kính Lái (Windshield)',
    type: 'Laminated – Veltrio',
    badge: 'BÁN CHẠY NHẤT',
    badgeColor: 'bg-brand-orange',
    desc: 'Kính ghép 3 lớp tiêu chuẩn OEM. Không vỡ thành mảnh nguy hiểm, đảm bảo an toàn tối đa cho người lái.',
    warranty: '12 tháng bảo hành vơi rỡ',
    img: 'https://readdy.ai/api/search-image?query=premium%20automotive%20front%20windshield%20glass%20panel%20curved%20transparent%20crystal%20clear%20professional%20product%20photography%20on%20clean%20minimal%20white%20background%20subtle%20light%20reflection%20showing%20glass%20quality%20orange%20accent%20glow%20edge%20detail&width=500&height=380&seq=kinh-tai-product-windshield-01&orientation=landscape',
    features: ['Laminated 3 lớp PVB', 'Xuyên sáng ≥ 75%', 'Cách âm & chống UV'],
  },
  {
    name: 'Kính Cửa Hông',
    type: 'Tempered – Kính Cường Lực',
    badge: 'PHỔ BIẾN',
    badgeColor: 'bg-amber-500',
    desc: 'Kính cường lực chịu lực tốt, khi vỡ vụn thành hạt nhỏ tròn, không gây thương tích. Phù hợp tất cả cửa hông.',
    warranty: '12 tháng bảo hành',
    img: 'https://readdy.ai/api/search-image?query=automotive%20tempered%20side%20door%20window%20glass%20panel%20professional%20display%20on%20clean%20white%20minimal%20studio%20background%20crystal%20clear%20transparency%20car%20window%20glass%20product%20photography%20elegant%20modern&width=500&height=380&seq=kinh-tai-product-side-01&orientation=landscape',
    features: ['Tempered cường lực', 'Chịu lực gấp 5 lần', 'Vỡ an toàn'],
  },
  {
    name: 'Kính Lưng (Rear)',
    type: 'Tempered + sưởi điện',
    badge: 'CÔNG NGHỆ CAO',
    badgeColor: 'bg-emerald-600',
    desc: 'Kính đuôi xe tích hợp dây sưởi điện và cảnh báo lùi. Tương thích cả hệ thống camera lùi và ăng-ten radio.',
    warranty: '12 tháng bảo hành',
    img: 'https://readdy.ai/api/search-image?query=automotive%20rear%20windshield%20glass%20panel%20with%20defroster%20heating%20grid%20lines%20visible%20professional%20product%20photography%20clean%20white%20studio%20background%20crystal%20clarity%20premium%20car%20back%20window%20glass&width=500&height=380&seq=kinh-tai-product-rear-01&orientation=landscape',
    features: ['Dây sưởi tích hợp', 'Chống đọng sương', 'Tương thích camera'],
  },
  {
    name: 'Kính Tam Giác',
    type: 'Tempered – Nhiều hình dạng',
    badge: 'ĐẶT THEO ĐỜI XE',
    badgeColor: 'bg-gray-600',
    desc: 'Kính góc nhỏ phía trước và sau xe. Được cắt chính xác theo đúng khuôn của từng đời xe, lắp khít tuyệt đối.',
    warranty: '12 tháng bảo hành',
    img: 'https://readdy.ai/api/search-image?query=small%20automotive%20quarter%20window%20glass%20triangular%20shaped%20car%20glass%20panel%20professional%20product%20photography%20clean%20white%20background%20tempered%20glass%20transparent%20clear%20car%20window%20piece&width=500&height=380&seq=kinh-tai-product-quarter-01&orientation=landscape',
    features: ['Cắt chính xác theo mã xe', 'Tempered cường lực', 'Nhiều hình dạng'],
  },
  {
    name: 'Kính Nóc Panorama',
    type: 'Laminated – Cửa trời',
    badge: 'XE CAO CẤP',
    badgeColor: 'bg-red-600',
    desc: 'Cửa trời toàn cảnh panoramic glass cho xe sang. Lọc UV cao cấp, giảm nhiệt, tạo không gian mở cao cấp.',
    warranty: '12 tháng bảo hành',
    img: 'https://readdy.ai/api/search-image?query=panoramic%20sunroof%20glass%20panel%20automotive%20large%20curved%20tinted%20transparent%20glass%20roof%20panel%20professional%20product%20display%20white%20background%20luxury%20car%20glass%20UV%20protection%20premium%20quality&width=500&height=380&seq=kinh-tai-product-sunroof-01&orientation=landscape',
    features: ['Laminated chống UV', 'Giảm nhiệt hiệu quả', 'Cho xe sang cao cấp'],
  },
  {
    name: 'Kính Gương Chiếu Hậu',
    type: 'Tempered – Kính gương',
    badge: 'PHỤ KIỆN',
    badgeColor: 'bg-orange-700',
    desc: 'Kính gương chiếu hậu trong và ngoài xe. Chống chói, tự động điều chỉnh độ phản chiếu. Đủ loại xe phổ thông và cao cấp.',
    warranty: '6 tháng bảo hành',
    img: 'https://readdy.ai/api/search-image?query=automotive%20side%20mirror%20glass%20replacement%20pieces%20professional%20product%20photography%20clean%20white%20background%20car%20rearview%20mirror%20glass%20reflective%20surface%20various%20sizes%20auto%20parts&width=500&height=380&seq=kinh-tai-product-mirror-01&orientation=landscape',
    features: ['Chống chói thông minh', 'Nhiều loại xe', 'Lắp đặt nhanh'],
  },
];

const ProductGrid = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
              <span className="w-6 h-px bg-brand-orange" />
              Danh Mục Sản Phẩm
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark">
              Kính Chính Hãng<br />Cho Mọi Dòng Xe
            </h2>
          </div>
          <p className="text-gray-500 text-sm max-w-sm md:text-right leading-relaxed">
            Tất cả sản phẩm đều có tem chống giả, hóa đơn VAT, bảo hành chính sách rõ ràng.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-product-shop>
          {products.map((product, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-orange-100 overflow-hidden bg-white hover:-translate-y-2 transition-transform duration-300 cursor-default"
            >
              {/* Image */}
              <div className="relative aspect-[5/4] overflow-hidden bg-gray-50">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover object-top"
                />
                <span className={`absolute top-4 right-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {product.badge}
                </span>
              </div>

              {/* Info */}
              <div className="p-6">
                <p className="text-xs text-brand-orange font-semibold uppercase tracking-wider mb-1">{product.type}</p>
                <h3 className="font-heading font-bold text-brand-dark text-xl mb-2">{product.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{product.desc}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.features.map((f) => (
                    <span key={f} className="text-xs bg-orange-50 text-brand-orange px-2.5 py-1 rounded-full font-medium whitespace-nowrap">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-shield-check-fill text-brand-orange text-xs" />
                    </div>
                    <span className="text-xs text-gray-500">{product.warranty}</span>
                  </div>
                  <a
                    href="tel:0913019397"
                    className="text-xs font-semibold text-brand-orange border border-brand-orange px-3 py-1.5 rounded-full hover:bg-brand-orange hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    Báo Giá
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-10 bg-brand-beige rounded-2xl p-6 flex gap-4 items-start border border-orange-100">
          <div className="w-10 h-10 flex items-center justify-center bg-brand-orange rounded-xl shrink-0">
            <i className="ri-information-line text-white text-lg" />
          </div>
          <div>
            <h4 className="font-semibold text-brand-dark mb-1 text-sm">Không thấy đời xe của bạn?</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              Kính Tài có kho hàng cho <strong className="text-brand-dark">Toyota, Honda, Ford, Mazda, Mercedes, BMW, Hyundai, Kia, Mitsubishi, Suzuki, Chevrolet</strong> và hơn 50 dòng xe khác. Gọi <strong className="text-brand-orange">0913 019 397</strong> để kiểm tra mã kính phù hợp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;

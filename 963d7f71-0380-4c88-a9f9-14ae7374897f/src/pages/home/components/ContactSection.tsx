const locations = [
  {
    label: 'Trụ Sở Chính',
    badge: 'Quận 5',
    address: '374 An Dương Vương, P.4, Quận 5, TP.HCM',
    desc: 'Khu vực trung tâm phụ tùng ô tô sầm uất nhất Sài Gòn',
    phone1: '0913 019 397',
    phone2: '0915 105 314',
    mapSrc: 'https://maps.google.com/maps?q=374+An+Duong+Vuong+Quan+5+Ho+Chi+Minh+City+Vietnam&output=embed',
    hours: '07:30 – 18:00, Tất cả các ngày trong tuần',
  },
  {
    label: 'Chi Nhánh 2',
    badge: 'Bình Tân',
    address: '117 Đường số 1, KDC Nam Hùng Vương, P. An Lạc, Q. Bình Tân, TP.HCM',
    desc: 'Thuận tiện cho khách khu vực phía Tây thành phố',
    phone1: '0913 019 397',
    phone2: '0915 105 314',
    mapSrc: 'https://maps.google.com/maps?q=An+Lac+Binh+Tan+Ho+Chi+Minh+City+Vietnam&output=embed',
    hours: '07:30 – 18:00, Tất cả các ngày trong tuần',
  },
];

const ContactSection = () => {
  return (
    <section id="lien-he" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Địa Chỉ & Liên Hệ
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-dark mt-2">
            Ghé Thăm Chúng Tôi
          </h2>
          <p className="text-gray-500 mt-4 text-base max-w-md mx-auto">
            2 cơ sở tại TP.HCM phục vụ khu vực Quận 5, Bình Tân và toàn thành phố
          </p>
        </div>

        {/* Locations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {locations.map((loc, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden border border-orange-100">
              {/* Map */}
              <div className="w-full h-52 md:h-64">
                <iframe
                  src={loc.mapSrc}
                  title={`Bản đồ ${loc.label}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Info */}
              <div className="p-6 bg-brand-beige">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-xs font-semibold text-brand-orange uppercase tracking-wider">{loc.label}</span>
                    <h3 className="font-heading font-bold text-brand-dark text-xl mt-0.5">{loc.badge}</h3>
                  </div>
                  <span className="bg-brand-orange text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap shrink-0">
                    Đang Mở Cửa
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div className="w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                      <i className="ri-map-pin-2-fill text-brand-orange text-sm" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-dark">{loc.address}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{loc.desc}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      <i className="ri-time-fill text-brand-orange text-sm" />
                    </div>
                    <p className="text-sm text-gray-600">{loc.hours}</p>
                  </div>
                  <div className="flex gap-4 pt-1">
                    <a href={`tel:${loc.phone1.replace(/\s/g, '')}`} className="flex items-center gap-1.5 text-sm font-semibold text-brand-orange hover:text-orange-700 cursor-pointer">
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-phone-fill text-xs" />
                      </div>
                      {loc.phone1}
                    </a>
                    <a href={`tel:${loc.phone2.replace(/\s/g, '')}`} className="flex items-center gap-1.5 text-sm font-semibold text-brand-orange hover:text-orange-700 cursor-pointer">
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-phone-fill text-xs" />
                      </div>
                      {loc.phone2}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Facebook CTA */}
        <div className="mt-12 rounded-2xl bg-brand-beige border border-orange-100 p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-heading font-bold text-brand-dark text-xl mb-1">
              Theo dõi hoạt động thay kính mỗi ngày
            </h3>
            <p className="text-gray-500 text-sm">
              Xem hình ảnh thực tế, đánh giá khách hàng và khuyến mãi mới nhất trên Facebook Kính Tài.
            </p>
          </div>
          <a
            href="https://www.facebook.com/share/1K54efbgaz/"
            target="_blank"
            rel="nofollow noreferrer"
            className="inline-flex items-center gap-2 bg-brand-dark text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-brand-orange transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-facebook-circle-fill text-sm" />
            </div>
            Xem Facebook Kính Tài
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

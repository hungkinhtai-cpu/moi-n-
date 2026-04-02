import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="https://static.readdy.ai/image/b1ad6fa34ac3339b29fb73e78a054758/6dc889cf950b89a34a525c1d934957f6.jpeg"
              alt="Kính Ô Tô Kính Tài"
              className="h-14 w-auto object-contain rounded-md mb-4"
            />
            <p className="text-sm text-orange-200 leading-relaxed mb-5">
              15 năm uy tín tận tâm phục vụ hàng ngàn chủ xe tại TP.HCM. Chuyên kính Veltrio chính hãng.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/1K54efbgaz/"
                target="_blank"
                rel="nofollow noreferrer"
                aria-label="Facebook Kính Tài"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-facebook-fill text-base" />
              </a>
              <a
                href="https://zalo.me/0913019397"
                target="_blank"
                rel="nofollow noreferrer"
                aria-label="Zalo Kính Tài"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-chat-1-fill text-base" />
              </a>
            </div>
          </div>

          {/* Dịch Vụ */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-5">
              <a href="#dichvu">Dịch Vụ</a>
            </h4>
            <ul className="space-y-3">
              {['Thay Kính Lái', 'Thay Kính Hông', 'Thay Kính Lưng', 'Dịch Vụ Tận Nhà', 'Kiểm Tra Miễn Phí'].map((item) => (
                <li key={item}>
                  <Link to="/dich-vu" className="text-sm text-orange-100/70 hover:text-brand-orange transition-colors duration-200 cursor-pointer">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sản Phẩm */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-5">
              <a href="#sanpham">Sản Phẩm</a>
            </h4>
            <ul className="space-y-3">
              {['Kính Veltrio Laminated', 'Kính Toyota', 'Kính Honda', 'Kính Mercedes', 'Kính BMW'].map((item) => (
                <li key={item}>
                  <Link to="/san-pham" className="text-sm text-orange-100/70 hover:text-brand-orange transition-colors duration-200 cursor-pointer">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liên Hệ */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-5">
              <a href="#lien-he">Liên Hệ</a>
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-2 text-sm text-orange-100/80">
                <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                  <i className="ri-map-pin-fill text-brand-orange text-xs" />
                </div>
                <span>374 An Dương Vương, P.4, Q.5, TP.HCM</span>
              </li>
              <li className="flex gap-2 text-sm text-orange-100/80">
                <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                  <i className="ri-map-pin-fill text-brand-orange text-xs" />
                </div>
                <span>117 Đường số 1, KDC Nam Hùng Vương, Q. Bình Tân</span>
              </li>
              <li>
                <a href="tel:0913019397" className="flex gap-2 text-sm text-orange-100/80 hover:text-brand-orange cursor-pointer">
                  <div className="w-4 h-4 flex items-center justify-center shrink-0">
                    <i className="ri-phone-fill text-brand-orange text-xs" />
                  </div>
                  0913 019 397
                </a>
              </li>
              <li>
                <a href="tel:0915105314" className="flex gap-2 text-sm text-orange-100/80 hover:text-brand-orange cursor-pointer">
                  <div className="w-4 h-4 flex items-center justify-center shrink-0">
                    <i className="ri-phone-fill text-brand-orange text-xs" />
                  </div>
                  0915 105 314
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-orange-100/50 text-center sm:text-left">
            © 2026 Kính Ô Tô Kính Tài. Bảo lưu mọi quyền.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
            <p className="text-xs text-orange-100/50 italic font-heading text-center sm:text-right">
              "15 năm một chữ Tín – Hàng vạn chiếc xe an tâm lăn bánh."
            </p>
            <Link
              to="/tai-code"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-brand-orange text-white/60 hover:text-white text-xs px-3 py-1.5 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <div className="w-3 h-3 flex items-center justify-center">
                <i className="ri-download-2-line text-xs" />
              </div>
              Tải Code
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

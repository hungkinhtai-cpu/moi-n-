import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingButtons from '@/components/feature/FloatingButtons';
import ProcessSteps from './components/ProcessSteps';
import BookingForm from './components/BookingForm';
import WarrantySection from './components/WarrantySection';

const DichVuPage = () => {
  return (
    <main className="font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full pt-20 overflow-hidden">
        <div className="absolute inset-0 h-full">
          <img
            src="https://readdy.ai/api/search-image?query=professional%20Vietnamese%20auto%20glass%20technician%20team%20in%20orange%20uniforms%20at%20customer%20home%20replacing%20car%20windshield%20service%20equipment%20spread%20out%20professionally%20residential%20street%20Saigon%20Ho%20Chi%20Minh%20City%20warm%20afternoon%20light%20photorealistic%20wide&width=1440&height=600&seq=kinh-tai-service-hero-01&orientation=landscape"
            alt="Dịch vụ thay kính tận nhà Kính Tài TP.HCM"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 md:py-32">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-6 h-px bg-brand-orange" />
              Dịch Vụ
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Thay Kính Tận Nhà –<br />
              <span className="text-brand-orange">Tiện Lợi Tối Đa</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Kỹ thuật viên mang đầy đủ thiết bị đến tận nơi của bạn. Quy trình 6 bước chuẩn kỹ thuật, keo OEM, bảo hành vơi rỡ 12 tháng.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a
                href="#dat-lich"
                className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-calendar-check-fill text-xs" />
                </div>
                Đặt Lịch Ngay
              </a>
              <a
                href="tel:0915105314"
                className="inline-flex items-center gap-2 bg-white/15 border border-white/40 text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-fill text-xs" />
                </div>
                0915 105 314
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-brand-dark py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '15+', label: 'Năm kinh nghiệm' },
              { value: '2 giờ', label: 'Có mặt tận nơi' },
              { value: '12 tháng', label: 'Bảo hành vơi rỡ' },
              { value: '2 cơ sở', label: 'Quận 5 & Bình Tân' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-2xl md:text-3xl font-bold text-brand-orange">{stat.value}</div>
                <div className="text-xs text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      {/* Booking Anchor */}
      <div id="dat-lich" />
      <BookingForm />
      <WarrantySection />

      {/* Related Products CTA */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand-dark mb-3">
            Tìm hiểu về kính Veltrio chúng tôi sử dụng
          </h2>
          <p className="text-gray-500 text-base mb-6 max-w-md mx-auto">
            Tìm hiểu thêm về chất lượng kính chúng tôi lắp đặt để an tâm hơn khi tin tưởng Kính Tài.
          </p>
          <Link
            to="/san-pham"
            className="inline-flex items-center gap-2 bg-brand-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-brand-orange transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Xem Sản Phẩm Veltrio
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line text-sm" />
            </div>
          </Link>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
};

export default DichVuPage;

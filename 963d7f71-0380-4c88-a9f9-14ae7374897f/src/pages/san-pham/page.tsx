import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingButtons from '@/components/feature/FloatingButtons';
import VeltrioFeatures from './components/VeltrioFeatures';
import ProductGrid from './components/ProductGrid';
import MessengerInquiry from './components/MessengerInquiry';

const carBrands = [
  'Toyota', 'Honda', 'Ford', 'Mazda', 'Mercedes-Benz', 'BMW', 'Audi',
  'Hyundai', 'Kia', 'Mitsubishi', 'Suzuki', 'Nissan', 'Chevrolet', 'VinFast',
];

const SanPhamPage = () => {
  return (
    <main className="font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full pt-20 pb-0 overflow-hidden">
        <div className="absolute inset-0 h-full">
          <img
            src="https://readdy.ai/api/search-image?query=automotive%20glass%20warehouse%20showroom%20interior%20with%20multiple%20windshields%20and%20car%20windows%20displayed%20professionally%20organized%20on%20racks%20bright%20lighting%20clean%20modern%20space%20orange%20branded%20elements%20Vietnamese%20auto%20glass%20shop&width=1440&height=600&seq=kinh-tai-product-hero-01&orientation=landscape"
            alt="Kho kính ô tô Kính Tài"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 md:py-32">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-6 h-px bg-brand-orange" />
              Sản Phẩm
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Kính Veltrio –<br />
              <span className="text-brand-orange">Chuẩn Mực An Toàn</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Kính chính hãng cho mọi dòng xe, được lắp đặt bởi kỹ thuật viên 15 năm kinh nghiệm với bảo hành vơi rỡ 12 tháng.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a
                href="tel:0913019397"
                className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-fill text-xs" />
                </div>
                Báo Giá Kính
              </a>
              <Link
                to="/dich-vu"
                className="inline-flex items-center gap-2 bg-white/15 border border-white/40 text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
              >
                Đặt Lịch Thay Kính
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line text-xs" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VeltrioFeatures />
      <ProductGrid />
      <MessengerInquiry />

      {/* Car Brands */}
      <section className="bg-brand-beige py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
              <span className="w-6 h-px bg-brand-orange" />
              Dòng Xe Tương Thích
              <span className="w-6 h-px bg-brand-orange" />
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark">
              Kính Cho Mọi Thương Hiệu Xe
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {carBrands.map((brand) => (
              <span
                key={brand}
                className="bg-white border border-orange-100 text-brand-dark px-5 py-2.5 rounded-full text-sm font-medium hover:border-brand-orange hover:text-brand-orange transition-colors duration-200 cursor-default whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
            <span className="bg-brand-orange text-white px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap cursor-default">
              + 50 Dòng Xe Khác
            </span>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
};

export default SanPhamPage;

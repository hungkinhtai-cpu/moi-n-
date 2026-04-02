import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingButtons from '@/components/feature/FloatingButtons';
import PhotoGallery from './components/PhotoGallery';
import ReviewCards from './components/ReviewCards';

const PhanHoiPage = () => (
  <main className="font-sans">
    <Navbar />

    {/* Hero */}
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=professional%20automotive%20technician%20team%20standing%20together%20in%20uniform%20in%20front%20of%20auto%20glass%20shop%20Vietnam%20smiling%20proud%20team%20photo%20warm%20lighting%20clean%20workshop%20background&width=1440&height=560&seq=kinhtai-feedback-hero-01&orientation=landscape"
          alt="Đội ngũ Kính Tài"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-36 pb-24 md:pb-32">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-6 h-px bg-brand-orange" />
            Phản Hồi Thực Tế
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Khách Hàng Nói Gì<br />
            <span className="text-brand-orange">Về Kính Tài?</span>
          </h1>
          <p className="text-white/80 text-lg leading-relaxed mb-8">
            Hơn 5.000 xe đã được thay kính tại Kính Tài trong 15 năm qua. Đây là những hình ảnh và đánh giá hoàn toàn thật từ khách hàng thực tế — không photoshop, không dàn dựng.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:0913019397"
              className="inline-flex items-center gap-2 bg-brand-orange text-white px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-fill text-xs" />
              </div>
              Đặt Lịch Ngay
            </a>
            <Link
              to="/dich-vu"
              className="inline-flex items-center gap-2 bg-white/15 border border-white/40 text-white px-6 py-3.5 rounded-full text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap backdrop-blur-sm"
            >
              Xem Quy Trình
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-xs" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Trust Stats Bar */}
    <section className="bg-brand-orange py-5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: '5.000+', label: 'Xe đã thay kính' },
            { value: '15 Năm', label: 'Kinh nghiệm' },
            { value: '12 Tháng', label: 'Bảo hành vơi rỡ' },
            { value: '2 Cơ Sở', label: 'Q.5 & Bình Tân' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-heading text-2xl md:text-3xl font-bold text-white">{s.value}</div>
              <div className="text-orange-100 text-xs mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <PhotoGallery />
    <ReviewCards />

    {/* CTA Section */}
    <section className="py-16 bg-brand-dark">
      <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
          Kính vỡ đừng lo — Có Kính Tài lo!
        </h2>
        <p className="text-white/60 text-base mb-8">
          Gọi ngay để được tư vấn miễn phí và đặt lịch thay kính tận nơi trong ngày.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="tel:0913019397"
            className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-orange-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-phone-fill" />
            </div>
            0913 019 397
          </a>
          <a
            href="https://zalo.me/0913019397"
            target="_blank"
            rel="nofollow noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-green-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-chat-1-fill" />
            </div>
            Nhắn Zalo
          </a>
        </div>
      </div>
    </section>

    <Footer />
    <FloatingButtons />
  </main>
);

export default PhanHoiPage;

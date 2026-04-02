const warrantyItems = [
  {
    icon: 'ri-drop-line',
    title: 'Chống Thấm Nước',
    desc: 'Cam kết kính không bị hở nước dù lái xe trong mưa to hay qua vũng nước. Bao vơi rỡ – kính không bị hở dù trong điều kiện thời tiết khắc nghiệt nhất.',
  },
  {
    icon: 'ri-tornado-line',
    title: 'Chống Tiếng Rít Gió',
    desc: 'Keo dán đạt chuẩn OEM đảm bảo không có tiếng rít hay tiếng ồn bất thường từ kính khi xe chạy tốc độ cao trên đường cao tốc.',
  },
  {
    icon: 'ri-eye-line',
    title: 'Không Ố Vàng, Không Rạn Nứt',
    desc: 'Kính Veltrio chính hãng được bảo hành về chất lượng: không bị ố vàng theo thời gian, không tự rạn nứt do lỗi sản xuất trong suốt thời gian bảo hành.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Hỗ Trợ Kiểm Tra Miễn Phí',
    desc: 'Trong thời gian bảo hành, nếu khách hàng cảm thấy có bất kỳ vấn đề gì sau khi lắp kính, đội kỹ thuật sẽ đến kiểm tra hoàn toàn miễn phí, không phát sinh phí.',
  },
];

const WarrantySection = () => {
  return (
    <section className="bg-brand-beige py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-6 h-px bg-brand-orange" />
              Chính Sách Bảo Hành
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark leading-tight mb-5">
              Bảo Hành<br />
              <span className="text-brand-orange">Vơi Rỡ 12 Tháng</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              <strong className="text-brand-dark">"Bao vơi rỡ"</strong> là cam kết mạnh mẽ nhất của Kính Tài: kính không bị hở nước, không bị bong keo, không phát sinh tiếng ồn – dù trong bất kỳ điều kiện thời tiết nào trong suốt 12 tháng sau khi lắp đặt.
            </p>

            <div className="space-y-5">
              {warrantyItems.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-brand-orange shrink-0">
                    <i className={`${item.icon} text-xl text-white`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-dark text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Card */}
          <div className="relative">
            <div className="bg-brand-dark rounded-3xl p-8 md:p-10 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-brand-orange">
                  <i className="ri-shield-check-fill text-3xl text-white" />
                </div>
                <div>
                  <p className="text-orange-200 text-xs font-medium uppercase tracking-wider">Cam Kết Kính Tài</p>
                  <p className="font-heading text-2xl font-bold text-white">Bảo Hành Vơi Rỡ</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  'Kỹ thuật lắp đặt: 12 tháng',
                  'Chống thấm nước: 12 tháng',
                  'Chống tiếng rít gió: 12 tháng',
                  'Không ố vàng, không rạn: Theo NSX',
                  'Kiểm tra miễn phí: Toàn thời hạn',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center rounded-full bg-brand-orange shrink-0">
                      <i className="ri-check-line text-white text-xs" />
                    </div>
                    <span className="text-sm text-white/90">{item}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-orange-200 text-sm italic font-heading">
                  "15 năm một chữ Tín – Hàng vạn chiếc xe an tâm lăn bánh."
                </p>
              </div>
            </div>

            {/* Badge */}
            <div className="absolute -top-4 -right-4 bg-brand-orange text-white rounded-full w-20 h-20 flex flex-col items-center justify-center text-center">
              <span className="font-bold text-lg leading-none">12</span>
              <span className="text-xs leading-tight">Tháng<br />BH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WarrantySection;

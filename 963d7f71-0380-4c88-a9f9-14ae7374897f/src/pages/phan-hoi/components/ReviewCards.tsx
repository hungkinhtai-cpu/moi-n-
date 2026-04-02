const REVIEWS = [
  {
    id: 1,
    name: 'Anh Minh Tuấn',
    car: 'Toyota Fortuner 2022',
    rating: 5,
    date: '18/03/2025',
    avatar: 'MT',
    color: 'bg-orange-500',
    text: 'Thợ đến đúng giờ, bảo vệ nội thất xe cẩn thận lắm. Kính lắp xong không có tiếng rít gió, khớp hoàn toàn. Mình đã lo kính Veltrio không đúng đời xe nhưng anh kỹ thuật viên kiểm tra mã xe rồi mới lấy kính. Chuyên nghiệp thật sự!',
  },
  {
    id: 2,
    name: 'Chị Lan Phương',
    car: 'Honda CR-V 2021',
    rating: 5,
    date: '02/03/2025',
    avatar: 'LP',
    color: 'bg-rose-500',
    text: 'Kính vỡ lúc 8 giờ tối, gọi Kính Tài thì họ sắp xếp thợ đến ngay sáng hôm sau tận nhà. Làm nhanh, gọn, sạch sẽ. Giá cả hợp lý hơn mình tưởng. Bảo hành 12 tháng nên cũng yên tâm. Highly recommend!',
  },
  {
    id: 3,
    name: 'Anh Dũng Nguyễn',
    car: 'Ford Ranger 2023',
    rating: 5,
    date: '25/02/2025',
    avatar: 'DN',
    color: 'bg-blue-500',
    text: 'Mình chạy xe tải nặng, kính hay bị đá bắn. Đây là lần thứ 3 mình quay lại Kính Tài. Lần nào cũng thấy chất lượng ổn định, không bao giờ lo bị ẩu. Đặc biệt là không để lại keo dính trên khung xe — cái này hiếm lắm!',
  },
  {
    id: 4,
    name: 'Chị Thu Hà',
    car: 'Hyundai Tucson 2022',
    rating: 5,
    date: '10/02/2025',
    avatar: 'TH',
    color: 'bg-teal-500',
    text: 'Ban đầu hơi lo vì chưa biết chỗ này, nhưng thấy nhiều review tốt nên thử. Kỹ thuật viên giải thích rõ từng bước, còn cho mình xem kính Veltrio trước khi lắp. Sau 2 tháng mưa lớn vẫn không rò nước — đúng như cam kết!',
  },
  {
    id: 5,
    name: 'Anh Hoàng Bình',
    car: 'Kia Seltos 2023',
    rating: 5,
    date: '28/01/2025',
    avatar: 'HB',
    color: 'bg-purple-500',
    text: 'Dịch vụ tận nhà quá tiện. Mình chỉ cần đặt lịch, thợ đến đúng giờ, làm xong trong 2 tiếng là mình lấy xe đi làm được luôn. Kính trong, cách âm tốt hơn kính cũ rõ rệt. Sẽ giới thiệu cho bạn bè!',
  },
  {
    id: 6,
    name: 'Anh Quốc Hùng',
    car: 'Mercedes-Benz GLC 2021',
    rating: 5,
    date: '15/01/2025',
    avatar: 'QH',
    color: 'bg-amber-600',
    text: 'Với xe sang mình rất cẩn thận khi chọn chỗ thay kính. Kính Tài cho xem hàng trước, dùng keo Sika đúng chuẩn OEM, không dùng keo rẻ tiền. Kết quả hoàn hảo, không phân biệt được với kính gốc từ hãng. Rất hài lòng!',
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="w-4 h-4 flex items-center justify-center">
        <i className={`ri-star-fill text-sm ${i < rating ? 'text-amber-400' : 'text-gray-200'}`} />
      </div>
    ))}
  </div>
);

const ReviewCards = () => (
  <section className="py-16 md:py-20 bg-[#fafaf9]">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
          <span className="w-6 h-px bg-brand-orange" />
          Đánh Giá Khách Hàng
          <span className="w-6 h-px bg-brand-orange" />
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-3">
          Hàng Nghìn Xe — Một Chữ Tín
        </h2>
        <div className="flex items-center justify-center gap-6 mt-5">
          <div className="text-center">
            <div className="font-heading text-4xl font-bold text-brand-orange">5.0</div>
            <StarRating rating={5} />
            <p className="text-xs text-gray-400 mt-1">Điểm trung bình</p>
          </div>
          <div className="w-px h-14 bg-gray-200" />
          <div className="text-center">
            <div className="font-heading text-4xl font-bold text-brand-dark">1.200+</div>
            <p className="text-xs text-gray-400 mt-1">Lượt đánh giá</p>
          </div>
          <div className="w-px h-14 bg-gray-200" />
          <div className="text-center">
            <div className="font-heading text-4xl font-bold text-brand-dark">98%</div>
            <p className="text-xs text-gray-400 mt-1">Khách quay lại</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col gap-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {review.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-dark leading-tight">{review.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{review.car}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full">
                <div className="w-3 h-3 flex items-center justify-center">
                  <i className="ri-star-fill text-xs text-amber-400" />
                </div>
                <span className="text-xs font-bold text-amber-600">{review.rating}.0</span>
              </div>
            </div>

            {/* Stars */}
            <StarRating rating={review.rating} />

            {/* Text */}
            <p className="text-sm text-gray-600 leading-relaxed flex-1">&ldquo;{review.text}&rdquo;</p>

            {/* Footer */}
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-checkbox-circle-fill text-sm text-green-500" />
              </div>
              <span className="text-xs text-gray-400">Đã xác minh · {review.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewCards;

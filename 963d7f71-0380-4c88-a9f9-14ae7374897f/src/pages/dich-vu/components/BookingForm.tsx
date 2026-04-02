import { useState, FormEvent } from 'react';

const BookingForm = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const textarea = form.querySelector('textarea');
    if (textarea && textarea.value.length > 500) {
      alert('Nội dung ghi chú không được vượt quá 500 ký tự.');
      return;
    }
    setStatus('loading');
    try {
      const formData = new URLSearchParams();
      const data = new FormData(form);
      data.forEach((value, key) => {
        // For checkboxes, only include selected ones
        if (typeof value === 'string') {
          formData.append(key, value);
        }
      });
      const res = await fetch('https://readdy.ai/api/form/d76f37l4hjod66j2epc0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Đặt Lịch Tận Nhà
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mt-2">
            Đặt Lịch Thay Kính
          </h2>
          <p className="text-gray-500 mt-3 text-base max-w-md mx-auto">
            Điền thông tin bên dưới, Kính Tài sẽ liên hệ xác nhận trong vòng 30 phút
          </p>
        </div>

        {/* Success Message */}
        {status === 'success' && (
          <div className="mb-8 bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 mx-auto mb-3">
              <i className="ri-check-double-line text-green-600 text-2xl" />
            </div>
            <p className="font-semibold text-green-800 text-lg mb-1">Đặt lịch thành công!</p>
            <p className="text-green-700 text-sm">
              Kỹ thuật viên Kính Tài sẽ gọi lại xác nhận lịch hẹn trong vòng 30 phút. Hotline: <strong>0913 019 397</strong>
            </p>
          </div>
        )}

        {/* Error Message */}
        {status === 'error' && (
          <div className="mb-8 bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
            <p className="text-red-700 text-sm">Có lỗi xảy ra, vui lòng thử lại hoặc gọi trực tiếp <strong>0913 019 397</strong></p>
          </div>
        )}

        {/* Form */}
        <form
          data-readdy-form
          id="booking-form"
          onSubmit={handleSubmit}
          className="bg-brand-beige rounded-3xl p-7 md:p-10 border border-orange-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium text-brand-dark">
                Họ và tên <span className="text-brand-orange">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Nguyễn Văn A"
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-sm font-medium text-brand-dark">
                Số điện thoại <span className="text-brand-orange">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="0913 019 397"
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-brand-dark">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="example@gmail.com"
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
              />
            </div>

            {/* Car Type */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="car" className="text-sm font-medium text-brand-dark">
                Dòng xe <span className="text-brand-orange">*</span>
              </label>
              <input
                id="car"
                name="car"
                type="text"
                required
                placeholder="Toyota Camry 2020, Honda CR-V..."
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
              />
            </div>

            {/* Service Type */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="service" className="text-sm font-medium text-brand-dark">
                Loại kính cần thay <span className="text-brand-orange">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark focus:outline-none focus:border-brand-orange transition-colors cursor-pointer"
              >
                <option value="">-- Chọn loại kính --</option>
                <option value="Kính lái (Windshield)">Kính lái (Windshield)</option>
                <option value="Kính cửa hông">Kính cửa hông</option>
                <option value="Kính lưng (Rear)">Kính lưng (Rear)</option>
                <option value="Kính tam giác">Kính tam giác</option>
                <option value="Kính nóc Panorama">Kính nóc Panorama</option>
                <option value="Kính gương chiếu hậu">Kính gương chiếu hậu</option>
                <option value="Nhiều loại kính">Nhiều loại kính</option>
              </select>
            </div>

            {/* Preferred Time */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="time" className="text-sm font-medium text-brand-dark">
                Thời gian mong muốn
              </label>
              <select
                id="time"
                name="time"
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark focus:outline-none focus:border-brand-orange transition-colors cursor-pointer"
              >
                <option value="Sáng (7:30 - 12:00)">Sáng (7:30 – 12:00)</option>
                <option value="Chiều (13:00 - 18:00)">Chiều (13:00 – 18:00)</option>
                <option value="Linh hoạt theo Kính Tài">Linh hoạt theo Kính Tài</option>
              </select>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="address" className="text-sm font-medium text-brand-dark">
                Địa chỉ thay kính tận nhà <span className="text-brand-orange">*</span>
              </label>
              <input
                id="address"
                name="address"
                type="text"
                required
                placeholder="Số nhà, tên đường, phường, quận, TP.HCM"
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
              />
            </div>

            {/* Note */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="note" className="text-sm font-medium text-brand-dark">
                Ghi chú thêm
                <span className="text-xs text-gray-400 ml-1">(tối đa 500 ký tự)</span>
              </label>
              <textarea
                id="note"
                name="note"
                rows={3}
                maxLength={500}
                placeholder="Mô tả tình trạng kính, yêu cầu đặc biệt..."
                className="w-full bg-white border border-orange-200 rounded-xl px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors resize-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="mt-7 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-10 py-4 rounded-full text-base font-semibold hover:bg-orange-600 disabled:opacity-60 transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              {status === 'loading' ? (
                <>
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-loader-4-line text-base animate-spin" />
                  </div>
                  Đang gửi...
                </>
              ) : (
                <>
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-calendar-check-fill text-base" />
                  </div>
                  Đặt Lịch Thay Kính
                </>
              )}
            </button>
            <p className="text-xs text-gray-400 text-center sm:text-left">
              Hoặc gọi thẳng: <a href="tel:0913019397" className="text-brand-orange font-semibold cursor-pointer">0913 019 397</a> — Kỹ thuật viên trả lời ngay
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;

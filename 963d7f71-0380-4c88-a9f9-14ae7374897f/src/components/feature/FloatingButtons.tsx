const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-3">
      {/* Facebook Button */}
      <a
        href="https://www.facebook.com/share/1K54efbgaz/?mibextid=wwXIfr"
        target="_blank"
        rel="nofollow noreferrer"
        aria-label="Fanpage Facebook Kính Tài"
        className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1877F2] text-white cursor-pointer hover:scale-110 transition-transform duration-200"
      >
        <div className="w-6 h-6 flex items-center justify-center">
          <i className="ri-facebook-fill text-xl" />
        </div>
      </a>

      {/* Zalo Button */}
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse-ring" />
        <a
          href="https://zalo.me/0913019397"
          target="_blank"
          rel="nofollow noreferrer"
          aria-label="Chat Zalo với Kính Tài"
          className="relative w-14 h-14 flex items-center justify-center rounded-full bg-green-500 text-white cursor-pointer hover:scale-110 transition-transform duration-200"
        >
          <span className="text-xs font-bold leading-none text-center">
            ZALO
          </span>
        </a>
      </div>

      {/* Call Button */}
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-brand-orange animate-pulse-ring" style={{ animationDelay: '0.5s' }} />
        <a
          href="tel:0913019397"
          aria-label="Gọi điện Kính Tài"
          className="relative w-14 h-14 flex items-center justify-center rounded-full bg-brand-orange text-white cursor-pointer hover:scale-110 transition-transform duration-200 animate-float-up"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-phone-fill text-xl" />
          </div>
        </a>
      </div>
    </div>
  );
};

export default FloatingButtons;

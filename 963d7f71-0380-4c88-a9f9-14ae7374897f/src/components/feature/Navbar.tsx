import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/', label: 'Trang Chủ' },
  { path: '/san-pham', label: 'Sản Phẩm' },
  { path: '/dich-vu', label: 'Dịch Vụ' },
  { path: '/phan-hoi', label: 'Phản Hồi' },
  { path: '/#lien-he', label: 'Liên Hệ' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path.split('#')[0]) && path.split('#')[0] !== '/';
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-white' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <img
            src="https://static.readdy.ai/image/b1ad6fa34ac3339b29fb73e78a054758/6dc889cf950b89a34a525c1d934957f6.jpeg"
            alt="Kính Ô Tô Kính Tài Logo"
            className="h-14 md:h-16 w-auto object-contain rounded-md"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                scrolled
                  ? isActive(link.path)
                    ? 'text-brand-orange'
                    : 'text-brand-dark hover:text-brand-orange'
                  : isActive(link.path)
                  ? 'text-brand-orange'
                  : 'text-white hover:text-brand-orange'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Facebook Fanpage */}
          <a
            href="https://www.facebook.com/share/1K54efbgaz/?mibextid=wwXIfr"
            target="_blank"
            rel="nofollow noreferrer"
            aria-label="Fanpage Facebook Kính Tài"
            className={`w-9 h-9 flex items-center justify-center rounded-full border-2 transition-all duration-200 cursor-pointer ${
              scrolled
                ? 'border-[#1877F2] text-[#1877F2] hover:bg-[#1877F2] hover:text-white'
                : 'border-white text-white hover:bg-white hover:text-[#1877F2]'
            }`}
          >
            <i className="ri-facebook-fill text-base" />
          </a>

          {/* Phone CTA */}
          <a
            href="tel:0913019397"
            className="flex items-center gap-2 bg-brand-orange text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill text-xs" />
            </div>
            0913 019 397
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className={`md:hidden w-8 h-8 flex items-center justify-center cursor-pointer ${scrolled ? 'text-brand-dark' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`${menuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white px-4 pb-6 pt-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block py-3 text-base font-medium border-b border-gray-100 cursor-pointer ${
                isActive(link.path) ? 'text-brand-orange' : 'text-brand-dark'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:0913019397"
            className="mt-4 flex items-center justify-center gap-2 bg-brand-orange text-white px-5 py-3 rounded-full text-sm font-semibold cursor-pointer"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill text-sm" />
            </div>
            Gọi Ngay: 0913 019 397
          </a>
          <a
            href="https://www.facebook.com/share/1K54efbgaz/?mibextid=wwXIfr"
            target="_blank"
            rel="nofollow noreferrer"
            className="mt-3 flex items-center justify-center gap-2 bg-[#1877F2] text-white px-5 py-3 rounded-full text-sm font-semibold cursor-pointer"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-facebook-fill text-sm" />
            </div>
            Xem Fanpage Facebook
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

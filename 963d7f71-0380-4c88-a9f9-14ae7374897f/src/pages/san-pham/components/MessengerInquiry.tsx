import { useState, useMemo } from 'react';

const CAR_BRANDS = [
  'Toyota', 'Honda', 'Ford', 'Mazda', 'Hyundai', 'Kia',
  'Mercedes-Benz', 'BMW', 'Audi', 'Mitsubishi', 'Suzuki',
  'Nissan', 'Chevrolet', 'VinFast', 'Peugeot', 'Isuzu',
];

const CAR_MODELS: Record<string, string[]> = {
  Toyota: ['Fortuner', 'Camry', 'Vios', 'Innova', 'Hilux', 'Land Cruiser', 'Rush', 'Yaris', 'Veloz', 'Avanza'],
  Honda: ['CR-V', 'City', 'Civic', 'HR-V', 'Accord', 'Jazz', 'Brio', 'BR-V', 'WR-V'],
  Ford: ['Ranger', 'Everest', 'Territory', 'EcoSport', 'Explorer', 'Transit'],
  Mazda: ['CX-5', 'Mazda3', 'CX-8', 'CX-30', 'Mazda6', 'BT-50', 'CX-3'],
  Hyundai: ['Tucson', 'Santa Fe', 'Accent', 'i10', 'Creta', 'Stargazer', 'Elantra'],
  Kia: ['Seltos', 'Sportage', 'Carnival', 'Morning', 'Cerato', 'Sorento', 'Stinger'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'GLC', 'GLE', 'A-Class', 'S-Class', 'CLA'],
  BMW: ['3 Series', '5 Series', 'X3', 'X5', 'X1', '7 Series', 'X7'],
  Audi: ['A4', 'A6', 'Q5', 'Q7', 'Q3', 'A3', 'Q8'],
  Mitsubishi: ['Outlander', 'Xpander', 'Pajero Sport', 'Attrage', 'Eclipse Cross'],
  Suzuki: ['Ertiga', 'XL7', 'Swift', 'Ciaz', 'Jimny'],
  Nissan: ['Terra', 'Navara', 'X-Trail', 'Almera', 'Kicks'],
  Chevrolet: ['Colorado', 'Trailblazer', 'Spark', 'Orlando'],
  VinFast: ['VF 5', 'VF 6', 'VF 7', 'VF 8', 'VF 9', 'VF 3', 'Lux A2.0', 'Lux SA2.0'],
  Peugeot: ['2008', '3008', '5008', '208', '508'],
  Isuzu: ['D-Max', 'mu-X'],
};

const GLASS_POSITIONS = [
  { id: 'front', label: 'Kính Lái Trước', icon: 'ri-car-line', desc: 'Kính chắn gió trước' },
  { id: 'rear', label: 'Kính Lưng Sau', icon: 'ri-arrow-go-back-line', desc: 'Kính sau xe' },
  { id: 'left-front', label: 'Kính Hông Trái Trước', icon: 'ri-layout-left-line', desc: 'Cửa lái' },
  { id: 'right-front', label: 'Kính Hông Phải Trước', icon: 'ri-layout-right-line', desc: 'Cửa phụ' },
  { id: 'left-rear', label: 'Kính Hông Trái Sau', icon: 'ri-layout-left-2-line', desc: 'Cửa sau trái' },
  { id: 'right-rear', label: 'Kính Hông Phải Sau', icon: 'ri-layout-right-2-line', desc: 'Cửa sau phải' },
  { id: 'triangle', label: 'Kính Tam Giác', icon: 'ri-triangle-line', desc: 'Kính góc tam giác' },
  { id: 'panorama', label: 'Kính Nóc Panorama', icon: 'ri-sun-line', desc: 'Cửa sổ trời' },
];

const MessengerInquiry = () => {
  const [brand, setBrand] = useState('');
  const [modelSearch, setModelSearch] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [glassPos, setGlassPos] = useState('');
  const [copied, setCopied] = useState(false);
  const [brandSearch, setBrandSearch] = useState('');
  const [showBrandDropdown, setShowBrandDropdown] = useState(false);
  const [showModelDropdown, setShowModelDropdown] = useState(false);

  const filteredBrands = useMemo(
    () => CAR_BRANDS.filter((b) => b.toLowerCase().includes(brandSearch.toLowerCase())),
    [brandSearch]
  );

  const availableModels = useMemo(() => {
    const list = CAR_MODELS[brand] ?? [];
    return list.filter((m) => m.toLowerCase().includes(modelSearch.toLowerCase()));
  }, [brand, modelSearch]);

  const selectedGlass = GLASS_POSITIONS.find((g) => g.id === glassPos);

  const generatedMessage = useMemo(() => {
    if (!brand && !selectedModel && !glassPos) return '';
    const carPart = [brand, selectedModel || modelSearch].filter(Boolean).join(' ');
    const glassPart = selectedGlass?.label ?? '';
    return `Xin chào Kính Tài! 👋\nTôi cần tư vấn thay kính xe${carPart ? ` ${carPart}` : ''}${glassPart ? `, vị trí: ${glassPart}` : ''}.\nAnh/chị báo giá và thời gian thay giúp tôi nhé. Xin cảm ơn!`;
  }, [brand, selectedModel, modelSearch, glassPos, selectedGlass]);

  const isReady = (brand || modelSearch) && glassPos;

  const handleSelectBrand = (b: string) => {
    setBrand(b);
    setBrandSearch(b);
    setSelectedModel('');
    setModelSearch('');
    setShowBrandDropdown(false);
  };

  const handleSelectModel = (m: string) => {
    setSelectedModel(m);
    setModelSearch(m);
    setShowModelDropdown(false);
  };

  const handleSendZalo = () => {
    const encoded = encodeURIComponent(generatedMessage);
    window.open(`https://zalo.me/0913019397?text=${encoded}`, '_blank');
  };

  const handleMessenger = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // fallback
    }
    window.open('https://www.facebook.com/share/1K54efbgaz/?mibextid=wwXIfr', '_blank');
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Báo Giá Nhanh
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-3">
            Chọn Xe & Vị Trí Kính
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Điền thông tin bên dưới — tin nhắn tư vấn sẽ được tạo sẵn, gửi thẳng cho Kính Tài qua Zalo hoặc Messenger chỉ 1 chạm.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          {/* LEFT: Form */}
          <div className="space-y-5">
            {/* Brand */}
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-2">
                <span className="inline-flex w-6 h-6 rounded-full bg-brand-orange text-white text-xs items-center justify-center mr-2 font-bold">1</span>
                Hãng xe
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm hãng xe... (Toyota, Honda...)"
                  value={brandSearch}
                  onChange={(e) => { setBrandSearch(e.target.value); setBrand(''); setShowBrandDropdown(true); }}
                  onFocus={() => setShowBrandDropdown(true)}
                  onBlur={() => setTimeout(() => setShowBrandDropdown(false), 150)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-gray-400">
                  <i className="ri-search-line text-sm" />
                </div>
                {showBrandDropdown && filteredBrands.length > 0 && (
                  <ul className="absolute z-20 w-full bg-white border border-gray-200 rounded-lg mt-1 max-h-48 overflow-y-auto">
                    {filteredBrands.map((b) => (
                      <li
                        key={b}
                        onMouseDown={() => handleSelectBrand(b)}
                        className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-orange-50 hover:text-brand-orange transition-colors ${brand === b ? 'bg-orange-50 text-brand-orange font-medium' : 'text-brand-dark'}`}
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-2">
                <span className="inline-flex w-6 h-6 rounded-full bg-brand-orange text-white text-xs items-center justify-center mr-2 font-bold">2</span>
                Dòng xe / Đời xe
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={brand ? `Tìm dòng ${brand}...` : 'Nhập dòng xe (Fortuner, Civic...)'}
                  value={modelSearch}
                  onChange={(e) => { setModelSearch(e.target.value); setSelectedModel(''); setShowModelDropdown(true); }}
                  onFocus={() => setShowModelDropdown(true)}
                  onBlur={() => setTimeout(() => setShowModelDropdown(false), 150)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-brand-dark placeholder-gray-400 focus:outline-none focus:border-brand-orange transition-colors"
                />
                {showModelDropdown && availableModels.length > 0 && (
                  <ul className="absolute z-20 w-full bg-white border border-gray-200 rounded-lg mt-1 max-h-48 overflow-y-auto">
                    {availableModels.map((m) => (
                      <li
                        key={m}
                        onMouseDown={() => handleSelectModel(m)}
                        className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-orange-50 hover:text-brand-orange transition-colors ${selectedModel === m ? 'bg-orange-50 text-brand-orange font-medium' : 'text-brand-dark'}`}
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Glass Position */}
            <div>
              <label className="block text-sm font-semibold text-brand-dark mb-2">
                <span className="inline-flex w-6 h-6 rounded-full bg-brand-orange text-white text-xs items-center justify-center mr-2 font-bold">3</span>
                Vị trí kính cần thay
              </label>
              <div className="grid grid-cols-2 gap-2">
                {GLASS_POSITIONS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGlassPos(g.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      glassPos === g.id
                        ? 'border-brand-orange bg-orange-50 text-brand-orange'
                        : 'border-gray-200 bg-white text-brand-dark hover:border-orange-300'
                    }`}
                  >
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      <i className={`${g.icon} text-sm`} />
                    </div>
                    <span className="text-xs font-medium leading-tight">{g.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Preview + Send */}
          <div className="flex flex-col gap-4">
            {/* Message Preview */}
            <div className="rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-message-3-line text-sm text-gray-500" />
                </div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Tin nhắn tự động</span>
              </div>
              <div className="p-4 min-h-[120px]">
                {generatedMessage ? (
                  <p className="text-sm text-brand-dark leading-relaxed whitespace-pre-line">{generatedMessage}</p>
                ) : (
                  <p className="text-sm text-gray-400 italic">Điền thông tin xe và vị trí kính để xem tin nhắn tự động...</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <button
                type="button"
                disabled={!isReady}
                onClick={handleSendZalo}
                className={`w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isReady
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-chat-1-fill text-base" />
                </div>
                Gửi qua Zalo
              </button>

              <button
                type="button"
                disabled={!isReady}
                onClick={handleMessenger}
                className={`w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isReady
                    ? 'bg-[#1877F2] text-white hover:bg-[#1565D8]'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-messenger-fill text-base" />
                </div>
                {copied ? 'Đã copy! Mở Messenger dán vào...' : 'Nhắn qua Messenger'}
              </button>

              {copied && (
                <div className="flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
                  <div className="w-4 h-4 flex items-center justify-center shrink-0 mt-0.5">
                    <i className="ri-information-line text-sm text-[#1877F2]" />
                  </div>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Tin nhắn đã được copy vào clipboard. Fanpage vừa mở — dán vào ô chat là xong!
                  </p>
                </div>
              )}
            </div>

            {/* Or call */}
            <div className="flex items-center gap-3 mt-1">
              <span className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">hoặc</span>
              <span className="flex-1 h-px bg-gray-200" />
            </div>
            <a
              href="tel:0913019397"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-brand-orange text-brand-orange text-sm font-semibold hover:bg-orange-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-fill text-sm" />
              </div>
              Gọi Trực Tiếp: 0913 019 397
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessengerInquiry;

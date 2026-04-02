import { useState } from 'react';

const PHOTOS = [
  {
    id: 1,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/43e4ab4a-8e6f-467d-924a-7d2a375fbb7a_z7680776791127_3cee89383c96d48b45a17235e4a8f118.jpg?v=c2f6dfa790a5dc1879b98ff877de95be',
    caption: 'Thay kính lái - Toyota Fortuner',
  },
  {
    id: 2,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/7492cb4f-3934-4ccf-8089-32c3194dcb7e_z7680776798285_86c60c50a5912b3c3e59f731e4644de3.jpg?v=acc94563c7d581409159574aba0bbc3b',
    caption: 'Lắp kính Veltrio chính hãng',
  },
  {
    id: 3,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/36d47cfa-7f4b-49f5-8eff-0cdc3872e7ae_z7680776802700_f16322ecb11242baf30b199e6e6b7594.jpg?v=85d1326a46a33238ec42f3dc9cd22a7d',
    caption: 'Kỹ thuật viên thi công tận nơi',
  },
  {
    id: 4,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/ef900685-54bc-40e3-988e-62332ce84c1e_z7680776813430_dd86f561628e29e3332151d5b9700dd6.jpg?v=f49b91c7ebb9681e5fc7a49ac7535a53',
    caption: 'Thay kính hông - Honda CR-V',
  },
  {
    id: 5,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/620f166c-3779-4114-95b6-cf4c6a88b33e_z7680776821155_f6eba2384466962685f6147f89f437c3.jpg?v=7a689083dfe33c29e8d28806922d3527',
    caption: 'Kính sau xe - Ford Ranger',
  },
  {
    id: 6,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/1b0394f1-dae5-4fd5-b51f-3433bb0ed4d1_z7680776885205_99b0a05c88e8c482c2ed5e7b679d13a4.jpg?v=dfc17e6b480ae69461bdde93cf137ec7',
    caption: 'Hoàn thiện - Kính sáng bóng, khít hoàn hảo',
  },
  {
    id: 7,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/0fb798ff-f642-49bf-97b4-66955186d757_z7680776879492_3df9ee7213fcdcbbf3260a548782b971.jpg?v=4b2d4e69978afe64f7460ec47fddfd99',
    caption: 'Thay kính lái - Hyundai Tucson',
  },
  {
    id: 8,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/7226fef6-e5d2-4310-97fa-9d0e9f67c3bf_z7680776853602_6d53eba875bcdb8f420191ddf23e473d.jpg?v=2dc2cc3f4865ad5dd5eeed8dcb93acaf',
    caption: 'Che chắn nội thất trước khi thi công',
  },
  {
    id: 9,
    src: 'https://storage.readdy-site.link/project_files/d64beae9-3923-449c-8155-9a06cc900dfd/6446362e-c374-4ad3-903d-13c261768268_z7680776814765_28af7d0b7e34f45254260bd0e138dbeb.jpg?v=f5454d57360ce68abffe2e0ec51e5ba7',
    caption: 'Kính Veltrio chuẩn OEM - Kia Seltos',
  },
];

const PhotoGallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const current = lightbox !== null ? PHOTOS[lightbox] : null;

  const goPrev = () => {
    if (lightbox === null) return;
    setLightbox((lightbox - 1 + PHOTOS.length) % PHOTOS.length);
  };

  const goNext = () => {
    if (lightbox === null) return;
    setLightbox((lightbox + 1) % PHOTOS.length);
  };

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-brand-orange text-xs font-semibold uppercase tracking-widest mb-3">
            <span className="w-6 h-px bg-brand-orange" />
            Hình Ảnh Thực Tế
            <span className="w-6 h-px bg-brand-orange" />
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-dark mb-3">
            Công Trình Của Kính Tài
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Tất cả hình ảnh đều là công trình thực tế — không chỉnh sửa, không lấy ảnh mạng. Bấm vào ảnh để xem chi tiết.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {PHOTOS.map((photo, idx) => (
            <div
              key={photo.id}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
              onClick={() => setLightbox(idx)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <div className="w-full px-3 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-medium leading-snug">{photo.caption}</p>
                </div>
              </div>
              <div className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <i className="ri-zoom-in-line text-sm text-brand-dark" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && current && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors cursor-pointer"
            onClick={() => setLightbox(null)}
          >
            <i className="ri-close-line text-xl" />
          </button>

          <button
            type="button"
            className="absolute left-3 md:left-6 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors cursor-pointer z-10"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
          >
            <i className="ri-arrow-left-s-line text-2xl" />
          </button>

          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.caption}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
            <p className="text-white/80 text-sm text-center mt-3">
              {current.caption} &nbsp;—&nbsp; <span className="text-white/50">{lightbox + 1} / {PHOTOS.length}</span>
            </p>
          </div>

          <button
            type="button"
            className="absolute right-3 md:right-6 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors cursor-pointer z-10"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
          >
            <i className="ri-arrow-right-s-line text-2xl" />
          </button>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;

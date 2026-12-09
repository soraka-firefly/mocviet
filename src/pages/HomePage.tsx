import { ShieldCheck, FlaskConical, Trees, Globe, ArrowRight, Leaf } from 'lucide-react';
import { IMAGES } from '../data/images';
import { PRODUCTS, formatUsdPrecise, formatVnd } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export function HomePage() {
  const { navigate } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featuredOnHome);

  return (
    <div className="flex flex-col">
      {/* Section 1: Full-Width Background Hero */}
      <section className="relative w-full min-h-[460px] md:min-h-[620px] flex items-end md:items-center overflow-hidden">
        <SmartImage
          src={IMAGES.heroForest}
          alt="Rừng quế hữu cơ Yên Bái trong sương sớm"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackLabel="Rừng quế hữu cơ Yên Bái"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-scrim/85 via-scrim/55 to-scrim/15" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 w-full">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 self-start text-secondary-container text-xs md:text-sm font-medium tracking-wide">
              <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chứng nhận USDA & EU Organic · Thu hoạch vụ 2026</span>
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl md:text-[56px] md:leading-[64px] font-semibold tracking-tight text-inverse-on-surface text-balance">
              Tinh Hoa Gia Vị Rừng Già Việt Nam
            </h1>

            <p className="font-body text-sm sm:text-base md:text-lg text-inverse-on-surface/90 leading-relaxed max-w-prose">
              Từ những cánh rừng quế đại ngàn Yên Bái đến vùng hồi Lạng Sơn và hồ tiêu Phú Quốc, Mộc Quế Việt kết nối nông sản hữu cơ nguyên bản trực tiếp tới đối tác xuất khẩu toàn cầu và gian bếp Việt.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate('products')}
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-tertiary cursor-pointer"
              >
                Khám phá sản phẩm
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center justify-center rounded-full border border-inverse-on-surface/50 bg-scrim/40 text-inverse-on-surface px-7 py-3.5 font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-scrim/70 cursor-pointer"
              >
                Đặt mẫu thử xuất khẩu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Certification Bar */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-body text-sm sm:text-base font-medium text-on-surface">
                USDA & EU Organic
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                100% không hóa chất
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FlaskConical className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-body text-sm sm:text-base font-medium text-on-surface tabular-nums">
                Tinh dầu 4.5% – 5.5%
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                Kiểm định ISO 6571 từng lô
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Trees className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-body text-sm sm:text-base font-medium text-on-surface tabular-nums">
                420+ Hộ nông dân
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                Liên kết bền vững
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-body text-sm sm:text-base font-medium text-on-surface tabular-nums">
                28 Quốc gia
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                Xuất khẩu FOB & CIF
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Vertical Storytelling Origin Chapter with Arch Photo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-t-arch rounded-b-2xl border border-outline-variant bg-surface-container aspect-[3/4]">
              <SmartImage
                src={IMAGES.originFarmers}
                alt="Nông dân bản địa phân loại quế hữu cơ tại Văn Yên"
                className="w-full h-full object-cover"
                fallbackLabel="Thu hoạch quế Văn Yên"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-xs font-medium tracking-wider text-secondary">
              Câu chuyện vùng nguyên liệu
            </span>
            <h2 className="font-headline text-3xl md:text-[44px] md:leading-[52px] font-semibold text-on-surface text-balance">
              Mười lăm năm ủ hương dưới tán rừng Văn Yên
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed max-w-prose">
              Mỗi thanh quế Mộc Quế Việt được bóc vỏ thủ công vào hai mùa mưa nắng giao thoa — tháng Ba và tháng Tám âm lịch, khi nhựa cây dồi dào nhất. Vỏ quế được phơi trên giàn tre cao để giữ trọn sắc nâu đỏ ấm và vị cay ngọt thanh tao.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-1">
                <span className="font-mono text-sm font-medium text-primary tabular-nums">
                  600 – 1.000m
                </span>
                <span className="font-body text-base font-medium text-on-surface">
                  Độ cao vùng trồng
                </span>
                <span className="font-body text-sm text-on-surface-variant">
                  Đất feralit đỏ vàng giàu khoáng chất tự nhiên
                </span>
              </div>

              <div className="rounded-2xl bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-1">
                <span className="font-mono text-sm font-medium text-secondary tabular-nums">
                  100% Truy xuất
                </span>
                <span className="font-body text-base font-medium text-on-surface">
                  Mã lô điện tử COA
                </span>
                <span className="font-body text-sm text-on-surface-variant">
                  Theo dõi từ vườn hộ nông dân tới cảng xuất khẩu
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 font-label text-sm font-medium text-primary hover:text-tertiary transition-colors duration-150 cursor-pointer"
              >
                <span>Đọc hành trình vùng nguyên liệu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Featured Organic Spices */}
      <section className="w-full bg-surface-container-low border-y border-outline-variant py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 md:gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="font-label text-xs font-medium tracking-wider text-primary">
                Danh mục chủ lực
              </span>
              <h2 className="font-headline text-2xl md:text-4xl font-medium text-on-surface text-balance">
                Nông Sản Gia Vị Tuyển Chọn
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('products')}
              className="inline-flex items-center gap-2 self-start md:self-auto font-label text-sm font-medium text-primary hover:text-tertiary transition-colors cursor-pointer"
            >
              <span>Xem tất cả sản phẩm</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="rounded-3xl bg-surface-container-lowest border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('product-detail', { productId: product.id })}
                    className="block w-full overflow-hidden rounded-t-arch rounded-b-md h-52 bg-surface-container cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      fallbackLabel={product.shortName}
                    />
                  </button>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-label font-medium text-secondary">
                      {product.origin}
                    </span>
                    <span className="font-mono font-medium text-primary tabular-nums">
                      {product.keyMetric}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-xl font-medium text-on-surface">
                      {product.shortName}
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant">
                      {product.shortSpec}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-3 border-t border-outline-variant">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-body text-base font-medium text-on-surface tabular-nums">
                      {formatVnd(product.b2cPriceVnd)} / {product.b2cUnit}
                    </span>
                    <span className="font-label text-xs text-on-surface-variant tabular-nums">
                      FOB: {formatUsdPrecise(product.b2bPriceUsdPerKg)}/kg
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('product-detail', { productId: product.id })}
                    className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-4 py-2.5 font-label text-sm font-medium whitespace-nowrap hover:bg-tertiary transition-colors duration-150 cursor-pointer"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Visual Essential Oil & Moisture Spec Comparison */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 w-full flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-xs font-medium tracking-wider text-secondary">
              Minh bạch phòng kiểm nghiệm
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-medium text-on-surface text-balance">
              Thông Số Tinh Dầu & Độ Ẩm Chuẩn Xuất Khẩu
            </h2>
          </div>
          <span className="font-mono text-xs sm:text-sm text-on-surface-variant">
            Chuẩn kiểm nghiệm ISO 6571 & ISO 939
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Visual Progress Bars */}
          <div className="lg:col-span-5 rounded-3xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-6">
            <h3 className="font-headline text-xl font-medium text-on-surface">
              So sánh hàm lượng tinh dầu (%)
            </h3>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm sm:text-base font-medium text-on-surface">
                    Quế Thanh Văn Yên (Loại A)
                  </span>
                  <span className="font-mono text-sm font-medium text-primary tabular-nums">
                    4.8%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-4/5" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm sm:text-base font-medium text-on-surface">
                    Hoa Hồi Lạng Sơn
                  </span>
                  <span className="font-mono text-sm font-medium text-primary tabular-nums">
                    5.2%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-11/12" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm sm:text-base font-medium text-on-surface">
                    Tiêu Đen Phú Quốc
                  </span>
                  <span className="font-mono text-sm font-medium text-secondary tabular-nums">
                    3.4%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden">
                  <div className="h-full bg-secondary rounded-full w-3/5" />
                </div>
              </div>
            </div>
          </div>

          {/* Spec Table */}
          <div className="lg:col-span-7">
            <div className="w-full overflow-x-auto rounded-2xl border border-outline-variant bg-surface-container-lowest">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                      Sản phẩm
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                      Tinh dầu
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                      Độ ẩm
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                      MOQ Xuất khẩu
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="px-5 py-4 font-body text-sm sm:text-base font-medium text-on-surface">
                      Quế Thanh Hữu Cơ
                    </td>
                    <td className="px-5 py-4 font-mono text-xs sm:text-sm text-primary tabular-nums">
                      4.5% – 5.0%
                    </td>
                    <td className="px-5 py-4 font-mono text-xs sm:text-sm text-secondary tabular-nums">
                      ≤ 12.5%
                    </td>
                    <td className="px-5 py-4 font-body text-sm text-on-surface-variant tabular-nums">
                      500 kg / 1 Pallet
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="px-5 py-4 font-body text-sm sm:text-base font-medium text-on-surface">
                      Hoa Hồi Cánh Đều
                    </td>
                    <td className="px-5 py-4 font-mono text-xs sm:text-sm text-primary tabular-nums">
                      5.0% – 5.5%
                    </td>
                    <td className="px-5 py-4 font-mono text-xs sm:text-sm text-secondary tabular-nums">
                      ≤ 12.0%
                    </td>
                    <td className="px-5 py-4 font-body text-sm text-on-surface-variant tabular-nums">
                      250 kg / Bao PP
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="px-5 py-4 font-body text-sm sm:text-base font-medium text-on-surface">
                      Tiêu Đen Phú Quốc
                    </td>
                    <td className="px-5 py-4 font-mono text-xs sm:text-sm text-primary tabular-nums">
                      3.2% – 3.8%
                    </td>
                    <td className="px-5 py-4 font-mono text-xs sm:text-sm text-secondary tabular-nums">
                      ≤ 13.0%
                    </td>
                    <td className="px-5 py-4 font-body text-sm text-on-surface-variant tabular-nums">
                      1.000 kg / FOB
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Full-Width Background Drying Yard CTA */}
      <section className="relative w-full min-h-[380px] flex items-center overflow-hidden">
        <SmartImage
          src={IMAGES.dryingYard}
          alt="Sân phơi gia vị hữu cơ giữa núi rừng"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackLabel="Sân phơi gia vị hữu cơ"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-scrim/85 via-scrim/55 to-scrim/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-3">
            <span className="font-label text-xs font-medium tracking-wider text-inverse-on-surface">
              Hợp tác xuất khẩu & Phân phối
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-medium text-inverse-on-surface text-balance">
              Nhận bộ mẫu thử gia vị hữu cơ miễn phí cho doanh nghiệp
            </h2>
            <p className="font-body text-base text-inverse-on-surface/90">
              Gửi kèm đầy đủ chứng nhận COA, chứng thư hữu cơ EU/USDA và bảng giá FOB Hải Phòng cập nhật theo mùa vụ.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate('contact', {
                prefillNote:
                  'Đăng ký nhận bộ mẫu thử gia vị hữu cơ (Quế Thanh, Hoa Hồi, Tiêu Đen) kèm chứng từ COA và bảng giá FOB Hải Phòng.',
              })
            }
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-label text-sm font-medium whitespace-nowrap shrink-0 hover:bg-tertiary transition-colors duration-150 cursor-pointer"
          >
            Đăng ký nhận mẫu thử
          </button>
        </div>
      </section>
    </div>
  );
}

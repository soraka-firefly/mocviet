import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { IMAGES } from '../data/images';
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  ProductCategory,
  formatUsdPrecise,
  formatVnd,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

type PriceMode = 'both' | 'b2c' | 'b2b';

export function ProductsPage() {
  const { navigate, addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [priceMode, setPriceMode] = useState<PriceMode>('both');

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col">
      {/* Full-Width Category Banner */}
      <section className="relative w-full min-h-[260px] md:min-h-[360px] flex items-end md:items-center overflow-hidden">
        <SmartImage
          src={IMAGES.productsBanner}
          alt="Gia vị hữu cơ Việt Nam tuyển chọn trên nền gỗ trầm ấm"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackLabel="Danh mục gia vị hữu cơ"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-scrim/85 via-scrim/50 to-scrim/15" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 w-full flex flex-col gap-3">
          <span className="font-label text-xs font-medium tracking-wider text-inverse-on-surface">
            Danh mục xuất khẩu & Bán lẻ
          </span>
          <h1 className="font-headline text-3xl md:text-[44px] md:leading-[52px] font-semibold text-inverse-on-surface text-balance">
            Gia Vị & Nông Sản Hữu Cơ
          </h1>
          <p className="font-body text-sm md:text-lg text-inverse-on-surface/90 max-w-2xl">
            Đặt mua linh hoạt theo quy cách bán lẻ đặc sản (250g – 1kg) hoặc lô xuất khẩu B2B (Pallet / Container 20ft) kèm đầy đủ chứng nhận COA.
          </p>
        </div>
      </section>

      {/* Filter & Buyer Mode Bar */}
      <section className="w-full bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORY_FILTERS.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Chế độ hiển thị giá"
            className="inline-flex self-start lg:self-auto items-center gap-1 rounded-full bg-surface-container p-1 border border-outline-variant"
          >
            <button
              type="button"
              onClick={() => setPriceMode('both')}
              className={`rounded-full px-3.5 py-1.5 font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                priceMode === 'both'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sỉ B2B + Lẻ B2C
            </button>
            <button
              type="button"
              onClick={() => setPriceMode('b2c')}
              className={`rounded-full px-3.5 py-1.5 font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                priceMode === 'b2c'
                  ? 'bg-surface-container-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Bán lẻ B2C
            </button>
            <button
              type="button"
              onClick={() => setPriceMode('b2b')}
              className={`rounded-full px-3.5 py-1.5 font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                priceMode === 'b2b'
                  ? 'bg-surface-container-lowest text-secondary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Xuất khẩu FOB
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-3xl bg-surface-container-lowest border border-outline-variant p-5 md:p-6 flex flex-col justify-between gap-4 h-full transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => navigate('product-detail', { productId: product.id })}
                  className="block w-full overflow-hidden rounded-t-arch rounded-b-md h-56 md:h-60 bg-surface-container cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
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
                    {product.origin} · {product.certBadge}
                  </span>
                  <span className="font-mono font-medium text-primary tabular-nums shrink-0">
                    {product.keyMetric}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-xl font-medium text-on-surface">
                    {product.name}
                  </h2>
                  <p className="font-body text-sm text-on-surface-variant">
                    {product.shortSpec}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
                <div className="flex items-baseline justify-between gap-2">
                  {priceMode !== 'b2b' && (
                    <span className="font-body text-base font-medium text-on-surface tabular-nums">
                      {formatVnd(product.b2cPriceVnd)} / {product.b2cUnit}
                    </span>
                  )}
                  {priceMode !== 'b2c' && (
                    <span
                      className={`font-label tabular-nums ${
                        priceMode === 'b2b'
                          ? 'text-base font-medium text-secondary'
                          : 'text-xs text-on-surface-variant'
                      }`}
                    >
                      FOB Sỉ: {formatUsdPrecise(product.b2bPriceUsdPerKg)}/kg
                    </span>
                  )}
                  {priceMode === 'b2b' && (
                    <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                      MOQ {product.b2bMoqKg} kg
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('product-detail', { productId: product.id })}
                    className="flex-1 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-4 py-2.5 font-label text-sm font-medium whitespace-nowrap hover:bg-tertiary transition-colors duration-150 cursor-pointer"
                  >
                    Chi tiết & Thông số
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        product.id,
                        priceMode === 'b2b' ? 'b2b' : 'b2c',
                        priceMode === 'b2b' ? product.b2bMoqKg : 1
                      )
                    }
                    aria-label={`Thêm ${product.shortName} vào giỏ`}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

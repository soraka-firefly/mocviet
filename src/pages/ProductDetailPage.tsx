import { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingBag, ShieldCheck, Minus, Plus } from 'lucide-react';
import { formatUsdPrecise, formatVnd } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

export function ProductDetailPage() {
  const { selectedProduct, navigate, addToCart } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<'b2c' | 'b2b'>('b2c');
  const [b2cQty, setB2cQty] = useState(2);
  const [b2bQtyKg, setB2bQtyKg] = useState(selectedProduct.b2bMoqKg);

  useEffect(() => {
    setActiveImageIdx(0);
    setB2cQty(2);
    setB2bQtyKg(selectedProduct.b2bMoqKg);
  }, [selectedProduct.id, selectedProduct.b2bMoqKg]);

  const activePhoto =
    selectedProduct.gallery[activeImageIdx] || selectedProduct.gallery[0];

  const handleAddToCart = () => {
    if (purchaseMode === 'b2c') {
      addToCart(selectedProduct.id, 'b2c', b2cQty);
    } else {
      addToCart(selectedProduct.id, 'b2b', b2bQtyKg);
    }
  };

  const handleRequestCoa = () => {
    navigate('contact', {
      prefillNote: `Yêu cầu bản sao chứng nhận COA & thông số lô ${selectedProduct.batchCode} cho sản phẩm: ${selectedProduct.name} (HS Code: ${selectedProduct.hsCode}).`,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-10 w-full flex flex-col gap-8 md:gap-12">
      {/* Breadcrumb (Desktop) & Back link (Mobile) */}
      <nav aria-label="Đường dẫn" className="hidden md:flex items-center gap-2 font-label text-xs text-on-surface-variant">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Trang chủ
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate('products')}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Sản phẩm
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-on-surface font-medium">{selectedProduct.name}</span>
      </nav>

      <button
        type="button"
        onClick={() => navigate('products')}
        className="md:hidden inline-flex items-center gap-1.5 self-start font-label text-sm font-medium text-on-surface-variant hover:text-primary cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Quay lại sản phẩm</span>
      </button>

      {/* Product Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Arch Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="overflow-hidden rounded-t-arch rounded-b-2xl border border-outline-variant bg-surface-container aspect-[4/3]">
            <SmartImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="w-full h-full object-cover"
              fallbackLabel={selectedProduct.shortName}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {selectedProduct.gallery.map((photo, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={`${selectedProduct.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`Xem ảnh ${idx + 1}: ${photo.alt}`}
                  className={`overflow-hidden rounded-2xl h-20 sm:h-24 bg-surface-container transition-all cursor-pointer ${
                    isSelected
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant opacity-80 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                    fallbackLabel={photo.alt}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Purchase & B2B/B2C Configurator */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-secondary">
            <span>{selectedProduct.certBadge}</span>
            <span aria-hidden="true" className="text-outline">·</span>
            <span className="font-mono text-on-surface-variant">
              HS Code: {selectedProduct.hsCode}
            </span>
            <span aria-hidden="true" className="text-outline">·</span>
            <span className="text-on-surface-variant">{selectedProduct.origin}</span>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-2xl sm:text-3xl md:text-[42px] md:leading-[50px] font-semibold text-on-surface text-balance">
              {selectedProduct.name}
            </h1>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              {selectedProduct.description}
            </p>
          </div>

          {/* Dual Mode Selector: B2C vs B2B */}
          <div className="rounded-3xl bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-4">
            <span className="font-label text-sm font-medium text-on-surface">
              Chọn hình thức đặt hàng
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPurchaseMode('b2c')}
                className={`text-left rounded-2xl bg-surface-container-lowest p-4 flex flex-col gap-1 transition-all cursor-pointer ${
                  purchaseMode === 'b2c'
                    ? 'border-2 border-primary'
                    : 'border border-outline-variant hover:border-outline'
                }`}
              >
                <span className="font-label text-xs font-medium text-primary">
                  Mua lẻ / Đặc sản (B2C)
                </span>
                <span className="font-headline text-2xl font-medium text-on-surface tabular-nums">
                  {formatVnd(selectedProduct.b2cPriceVnd)}
                </span>
                <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                  {selectedProduct.b2cPackageDesc}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPurchaseMode('b2b')}
                className={`text-left rounded-2xl bg-surface-container-lowest p-4 flex flex-col gap-1 transition-all cursor-pointer ${
                  purchaseMode === 'b2b'
                    ? 'border-2 border-secondary'
                    : 'border border-outline-variant hover:border-outline'
                }`}
              >
                <span className="font-label text-xs font-medium text-secondary">
                  Xuất khẩu sỉ (B2B FOB)
                </span>
                <span className="font-headline text-2xl font-medium text-on-surface tabular-nums">
                  {formatUsdPrecise(selectedProduct.b2bPriceUsdPerKg)} / kg
                </span>
                <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                  {selectedProduct.b2bPackageDesc}
                </span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              {purchaseMode === 'b2c' ? (
                <div className="inline-flex items-center justify-between sm:justify-start rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1.5 gap-4">
                  <button
                    type="button"
                    aria-label="Giảm số lượng"
                    onClick={() => setB2cQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-sm font-medium tabular-nums min-w-8 text-center">
                    {b2cQty}
                  </span>
                  <button
                    type="button"
                    aria-label="Tăng số lượng"
                    onClick={() => setB2cQty((q) => q + 1)}
                    className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="inline-flex items-center justify-between sm:justify-start rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1.5 gap-3">
                  <button
                    type="button"
                    aria-label="Giảm khối lượng"
                    onClick={() =>
                      setB2bQtyKg((kg) =>
                        Math.max(selectedProduct.b2bMoqKg, kg - selectedProduct.b2bStepKg)
                      )
                    }
                    className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-sm font-medium tabular-nums min-w-16 text-center">
                    {b2bQtyKg} kg
                  </span>
                  <button
                    type="button"
                    aria-label="Tăng khối lượng"
                    onClick={() => setB2bQtyKg((kg) => kg + selectedProduct.b2bStepKg)}
                    className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-label text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                  purchaseMode === 'b2c'
                    ? 'bg-primary text-on-primary hover:bg-tertiary'
                    : 'bg-secondary text-on-secondary hover:bg-on-secondary-container'
                }`}
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>
                  {purchaseMode === 'b2c'
                    ? `Thêm vào giỏ · ${formatVnd(selectedProduct.b2cPriceVnd * b2cQty)}`
                    : `Thêm lô FOB · ${formatUsdPrecise(selectedProduct.b2bPriceUsdPerKg * b2bQtyKg)}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Essential Oil & Moisture Specification Section */}
      <section className="rounded-3xl bg-surface-container-low border border-outline-variant p-5 sm:p-8 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-medium tracking-wider text-secondary">
              Chỉ tiêu chất lượng lô {selectedProduct.batchCode}
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-medium text-on-surface text-balance">
              Bảng Thông Số Tinh Dầu & Độ Ẩm Trực Quan
            </h2>
          </div>

          <button
            type="button"
            onClick={handleRequestCoa}
            className="inline-flex items-center self-start md:self-auto gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-5 py-2.5 font-label text-sm font-medium text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Yêu cầu bản sao COA</span>
          </button>
        </div>

        {/* Visual Gauges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {selectedProduct.gauges.map((gauge) => (
            <div
              key={gauge.label}
              className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-sm sm:text-base font-medium text-on-surface">
                  {gauge.label}
                </span>
                <span
                  className={`font-headline text-xl font-medium tabular-nums ${
                    gauge.tone === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {gauge.valueText}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    gauge.tone === 'primary' ? 'bg-primary' : 'bg-secondary'
                  }`}
                  style={{ width: `${gauge.percentage}%` }}
                />
              </div>
              <span className="font-label text-xs text-on-surface-variant">
                {gauge.note}
              </span>
            </div>
          ))}
        </div>

        {/* Technical Spec Table */}
        <div className="w-full overflow-x-auto rounded-2xl border border-outline-variant bg-surface-container-lowest">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                  Thông số kỹ thuật
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                  Kết quả đo đạc
                </th>
                <th scope="col" className="px-5 py-3.5 font-label text-xs font-medium text-on-surface-variant">
                  Phương pháp / Ghi chú
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {selectedProduct.techSpecs.map((row) => (
                <tr key={row.parameter}>
                  <td className="px-5 py-4 font-body text-sm sm:text-base font-medium text-on-surface">
                    {row.parameter}
                  </td>
                  <td
                    className={`px-5 py-4 font-mono text-xs sm:text-sm tabular-nums ${
                      row.tone === 'primary'
                        ? 'text-primary'
                        : row.tone === 'secondary'
                          ? 'text-secondary'
                          : 'text-on-surface'
                    }`}
                  >
                    {row.result}
                  </td>
                  <td className="px-5 py-4 font-body text-sm text-on-surface-variant">
                    {row.method}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { Truck, Package, Minus, Plus, Trash2, CheckCircle2, X } from 'lucide-react';
import { PRODUCTS, formatUsdPrecise, formatVnd } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';

interface CartPageProps {
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
}

export function CartPage({ checkoutOpen, setCheckoutOpen }: CartPageProps) {
  const {
    b2bItems,
    b2cItems,
    b2bTotalUsd,
    b2cTotalVnd,
    updateItemQuantity,
    removeItem,
    clearB2cCart,
    navigate,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderCode: string;
    totalVnd: number;
    customerName: string;
    shippingAddress: string;
    paymentMethod: 'cod' | 'bank';
  } | null>(null);

  const handleRequestB2bContract = () => {
    const summaryLines = b2bItems
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return '';
        return `- ${product.name}: ${item.quantity} kg × ${formatUsdPrecise(product.b2bPriceUsdPerKg)}/kg = ${formatUsdPrecise(product.b2bPriceUsdPerKg * item.quantity)}`;
      })
      .filter(Boolean)
      .join('\n');

    navigate('contact', {
      prefillNote: summaryLines
        ? `Yêu cầu lập hợp đồng xuất khẩu FOB Hải Phòng:\n${summaryLines}\nTổng giá trị tạm tính: ${formatUsdPrecise(b2bTotalUsd)}`
        : 'Yêu cầu báo giá hợp đồng xuất khẩu gia vị hữu cơ FOB Hải Phòng.',
    });
  };

  const handleConfirmRetailOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !shippingAddress.trim()) {
      setCheckoutError('Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng.');
      return;
    }
    setCheckoutError('');
    const orderCode = `MQV-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrder({
      orderCode,
      totalVnd: b2cTotalVnd,
      customerName: customerName.trim(),
      shippingAddress: shippingAddress.trim(),
      paymentMethod,
    });
    clearB2cCart();
    setCheckoutOpen(false);
  };

  const isCompletelyEmpty = b2bItems.length === 0 && b2cItems.length === 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10 w-full flex flex-col gap-8 md:gap-10">
      <div className="flex flex-col gap-2">
        <span className="font-label text-xs font-medium tracking-wider text-secondary">
          Đơn hàng kết hợp Sỉ & Lẻ
        </span>
        <h1 className="font-headline text-3xl md:text-[44px] md:leading-[52px] font-semibold text-on-surface">
          Giỏ Hàng & Yêu Cầu Báo Giá Xuất Khẩu
        </h1>
      </div>

      {/* Confirmed Order Banner */}
      {confirmedOrder && (
        <section
          role="status"
          className="rounded-3xl bg-secondary-container border border-secondary/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-xl font-medium text-on-secondary-container">
                Đơn hàng #{confirmedOrder.orderCode} đã xác nhận
              </h2>
              <p className="font-body text-sm text-on-secondary-container/90">
                Người nhận: {confirmedOrder.customerName} · Địa chỉ: {confirmedOrder.shippingAddress} ·{' '}
                {confirmedOrder.paymentMethod === 'cod'
                  ? 'Thanh toán COD khi nhận hàng'
                  : 'Chuyển khoản ngân hàng'}{' '}
                · Tổng cộng: <strong className="tabular-nums">{formatVnd(confirmedOrder.totalVnd)}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmedOrder(null)}
            className="rounded-full bg-secondary text-on-secondary px-4 py-2 font-label text-xs font-medium shrink-0 cursor-pointer"
          >
            Đóng thông báo
          </button>
        </section>
      )}

      {isCompletelyEmpty ? (
        <section className="rounded-3xl bg-surface-container-lowest border border-outline-variant p-10 text-center flex flex-col items-center gap-4">
          <Package className="w-10 h-10 text-on-surface-variant" aria-hidden="true" />
          <h2 className="font-headline text-2xl font-medium text-on-surface">
            Giỏ hàng & danh sách báo giá đang trống
          </h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md">
            Hãy chọn gia vị hữu cơ theo gói bán lẻ B2C hoặc lô xuất khẩu B2B FOB để bắt đầu đặt hàng.
          </p>
          <button
            type="button"
            onClick={() => navigate('products')}
            className="rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-medium hover:bg-tertiary transition-colors cursor-pointer"
          >
            Khám phá sản phẩm
          </button>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Cart Items */}
          <div className="lg:col-span-8 flex flex-col gap-6 md:gap-8">
            {/* B2B Wholesale Section */}
            <section className="rounded-3xl bg-surface-container-lowest border border-outline-variant p-5 sm:p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2 border-b border-outline-variant pb-4">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                  <h2 className="font-headline text-lg sm:text-xl font-medium text-on-surface">
                    Lô hàng Sỉ Xuất Khẩu (B2B FOB)
                  </h2>
                </div>
                <span className="font-label text-xs font-medium text-on-secondary-container">
                  FOB Hải Phòng
                </span>
              </div>

              {b2bItems.length === 0 ? (
                <p className="font-body text-sm text-on-surface-variant py-2">
                  Chưa có lô hàng xuất khẩu B2B nào trong danh sách báo giá.
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-outline-variant">
                  {b2bItems.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const lineTotal = product.b2bPriceUsdPerKg * item.quantity;
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                      >
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => navigate('product-detail', { productId: product.id })}
                            className="shrink-0 cursor-pointer"
                          >
                            <SmartImage
                              src={product.image}
                              alt={product.shortName}
                              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-outline-variant"
                              fallbackLabel={product.shortName}
                            />
                          </button>
                          <div className="flex flex-col gap-1">
                            <button
                              type="button"
                              onClick={() => navigate('product-detail', { productId: product.id })}
                              className="text-left font-body text-base sm:text-lg font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                              {product.keyMetric} · {product.b2bPackageDesc} · Lô {product.batchCode}
                            </span>
                            <span className="font-mono text-xs sm:text-sm text-primary tabular-nums">
                              {formatUsdPrecise(product.b2bPriceUsdPerKg)} / kg
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                          <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 gap-2.5">
                            <button
                              type="button"
                              aria-label={`Giảm khối lượng ${product.shortName}`}
                              onClick={() => updateItemQuantity(item.id, -product.b2bStepKg)}
                              className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="font-mono text-xs sm:text-sm font-medium tabular-nums">
                              {item.quantity} kg
                            </span>
                            <button
                              type="button"
                              aria-label={`Tăng khối lượng ${product.shortName}`}
                              onClick={() => updateItemQuantity(item.id, product.b2bStepKg)}
                              className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="font-body text-base sm:text-lg font-medium text-on-surface tabular-nums">
                            {formatUsdPrecise(lineTotal)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Xóa ${product.shortName}`}
                            className="p-1.5 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* B2C Retail Section */}
            <section className="rounded-3xl bg-surface-container-lowest border border-outline-variant p-5 sm:p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2 border-b border-outline-variant pb-4">
                <div className="flex items-center gap-2.5">
                  <Package className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <h2 className="font-headline text-lg sm:text-xl font-medium text-on-surface">
                    Đơn hàng Lẻ & Mẫu Thử (B2C)
                  </h2>
                </div>
                <span className="font-label text-xs font-medium text-on-primary-container">
                  Giao toàn quốc 2–4 ngày
                </span>
              </div>

              {b2cItems.length === 0 ? (
                <p className="font-body text-sm text-on-surface-variant py-2">
                  Chưa có sản phẩm bán lẻ nào trong giỏ hàng.
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-outline-variant">
                  {b2cItems.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const lineTotal = product.b2cPriceVnd * item.quantity;
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4 first:pt-1 last:pb-1"
                      >
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => navigate('product-detail', { productId: product.id })}
                            className="shrink-0 cursor-pointer"
                          >
                            <SmartImage
                              src={product.image}
                              alt={product.shortName}
                              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-outline-variant"
                              fallbackLabel={product.shortName}
                            />
                          </button>
                          <div className="flex flex-col gap-1">
                            <button
                              type="button"
                              onClick={() => navigate('product-detail', { productId: product.id })}
                              className="text-left font-body text-base sm:text-lg font-medium text-on-surface hover:text-primary transition-colors cursor-pointer"
                            >
                              {product.shortName} ({product.b2cUnit})
                            </button>
                            <span className="font-body text-xs sm:text-sm text-on-surface-variant">
                              {product.keyMetric} · {product.b2cPackageDesc}
                            </span>
                            <span className="font-mono text-xs sm:text-sm text-primary tabular-nums">
                              {formatVnd(product.b2cPriceVnd)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                          <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 gap-2.5">
                            <button
                              type="button"
                              aria-label={`Giảm số lượng ${product.shortName}`}
                              onClick={() => updateItemQuantity(item.id, -1)}
                              className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="font-mono text-xs sm:text-sm font-medium tabular-nums min-w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Tăng số lượng ${product.shortName}`}
                              onClick={() => updateItemQuantity(item.id, 1)}
                              className="w-6 h-6 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="font-body text-base sm:text-lg font-medium text-on-surface tabular-nums">
                            {formatVnd(lineTotal)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Xóa ${product.shortName}`}
                            className="p-1.5 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right: Order & Quote Summary */}
          <aside className="lg:col-span-4 rounded-3xl bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-6">
            <h2 className="font-headline text-xl font-medium text-on-surface">
              Tóm tắt đơn hàng
            </h2>

            <div className="flex flex-col gap-3 border-b border-outline-variant pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-sm text-on-surface-variant">
                  Tạm tính Sỉ (B2B FOB)
                </span>
                <span className="font-body text-base font-medium text-on-surface tabular-nums">
                  {formatUsdPrecise(b2bTotalUsd)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-sm text-on-surface-variant">
                  Tạm tính Lẻ (B2C)
                </span>
                <span className="font-body text-base font-medium text-on-surface tabular-nums">
                  {formatVnd(b2cTotalVnd)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-sm text-on-surface-variant">
                  Chứng từ COA & Phyto
                </span>
                <span className="font-label text-sm font-medium text-secondary">
                  Bao gồm
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                disabled={b2cItems.length === 0}
                onClick={() => setCheckoutOpen(true)}
                className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-sm font-medium hover:bg-tertiary transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Thanh toán đơn lẻ ({formatVnd(b2cTotalVnd)})
              </button>

              <button
                type="button"
                onClick={handleRequestB2bContract}
                className="w-full inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-5 py-3 font-label text-sm font-medium hover:bg-on-secondary-container transition-colors duration-150 cursor-pointer"
              >
                Gửi yêu cầu Hợp đồng B2B
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* B2C Checkout Modal */}
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/60 p-4"
        >
          <div className="w-full max-w-lg rounded-3xl bg-surface-container-lowest border border-outline-variant p-6 sm:p-8 flex flex-col gap-5 shadow-xl">
            <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
              <div>
                <span className="font-label text-xs font-medium text-primary">
                  Đơn hàng đặc sản B2C
                </span>
                <h2
                  id="checkout-dialog-title"
                  className="font-headline text-2xl font-medium text-on-surface"
                >
                  Xác nhận giao hàng
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Đóng hộp thoại thanh toán"
                className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleConfirmRetailOrder} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-medium text-on-surface">
                  Họ và tên người nhận
                </span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nguyễn Thảo Vy"
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-medium text-on-surface">
                  Số điện thoại liên hệ
                </span>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="0912 345 678"
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-medium text-on-surface">
                  Địa chỉ nhận hàng toàn quốc
                </span>
                <input
                  type="text"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="Số 24 Điện Biên Phủ, Quận Ba Đình, Hà Nội"
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-2">
                <span className="font-label text-sm font-medium text-on-surface">
                  Phương thức thanh toán
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`rounded-xl px-4 py-2.5 text-left font-label text-xs sm:text-sm font-medium border cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-2 border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline-variant bg-surface-container-low text-on-surface'
                    }`}
                  >
                    Thanh toán COD khi nhận hàng
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`rounded-xl px-4 py-2.5 text-left font-label text-xs sm:text-sm font-medium border cursor-pointer ${
                      paymentMethod === 'bank'
                        ? 'border-2 border-primary bg-primary-container text-on-primary-container'
                        : 'border-outline-variant bg-surface-container-low text-on-surface'
                    }`}
                  >
                    Chuyển khoản QR Ngân hàng
                  </button>
                </div>
              </div>

              {checkoutError && (
                <p role="alert" className="font-body text-xs text-error">
                  {checkoutError}
                </p>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <span className="font-body text-sm text-on-surface-variant">
                  Tổng thanh toán (Miễn phí ship)
                </span>
                <span className="font-headline text-xl font-semibold text-primary tabular-nums">
                  {formatVnd(b2cTotalVnd)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-primary text-on-primary py-3.5 font-label text-sm font-medium hover:bg-tertiary transition-colors cursor-pointer"
              >
                Xác nhận đặt hàng ({formatVnd(b2cTotalVnd)})
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

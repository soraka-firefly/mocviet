import React, { useState } from 'react';
import { ShoppingBag, Menu, X, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../data/images';
import { PageRoute, useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

interface LayoutProps {
  children: React.ReactNode;
  mobileStickyBar?: React.ReactNode;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Trang chủ' },
  { route: 'products', label: 'Sản phẩm' },
  { route: 'about', label: 'Về chúng tôi' },
  { route: 'contact', label: 'Liên hệ' },
];

export function Layout({ children, mobileStickyBar }: LayoutProps) {
  const { route, cartBadgeCount, navigate, toastMessage, clearToast } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (next: PageRoute) => {
    setMobileMenuOpen(false);
    navigate(next);
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      {/* Shared Top Bar (3-zone contract) */}
      <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full"
          >
            <SmartImage
              src={IMAGES.logo}
              alt="Logo Mộc Quế Việt"
              className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border border-outline-variant shrink-0"
              fallbackLabel="MQV"
            />
            <span className="font-headline text-lg md:text-xl font-semibold text-on-surface tracking-tight whitespace-nowrap shrink-0">
              Mộc Quế Việt
            </span>
          </button>

          {/* Zone 2: Navigation Links */}
          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive =
                route === item.route ||
                (item.route === 'products' && route === 'product-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`font-label text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                    isActive
                      ? 'text-primary border-primary'
                      : 'text-on-surface-variant border-transparent hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Cart & Primary B2B Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('cart')}
              aria-label={`Giỏ hàng (${cartBadgeCount} mục)`}
              className={`relative inline-flex items-center justify-center gap-2 rounded-full border px-3.5 py-2 font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                route === 'cart'
                  ? 'border-2 border-primary bg-surface-container-lowest text-primary'
                  : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-label text-xs font-medium tabular-nums">
                {cartBadgeCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-5 py-2.5 font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-on-secondary-container cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              Báo giá sỉ B2B
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-outline-variant bg-surface-container-low px-4 py-4 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                route === item.route ||
                (item.route === 'products' && route === 'product-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg font-label text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('cart')}
              className={`w-full text-left px-4 py-2.5 rounded-lg font-label text-sm font-medium transition-colors ${
                route === 'cart'
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface hover:bg-surface-container'
              }`}
            >
              Giỏ hàng & Báo giá ({cartBadgeCount})
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col ${mobileStickyBar ? 'pb-20 md:pb-0' : ''}`}>
        {children}
      </main>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 max-w-sm rounded-lg bg-inverse-surface text-inverse-on-surface border border-outline px-4 py-3 shadow-lg flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-inverse-primary shrink-0" aria-hidden="true" />
          <span className="font-body text-sm flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Đóng thông báo"
            className="text-inverse-on-surface/70 hover:text-inverse-on-surface"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Mobile Sticky Bottom Bar (<=15% viewport height combined with top bar) */}
      {mobileStickyBar && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-t border-outline-variant px-4 py-2.5 flex items-center gap-3">
          {mobileStickyBar}
        </div>
      )}

      {/* Shared Footer Shell */}
      <footer className="w-full bg-inverse-surface text-inverse-on-surface border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <SmartImage
                src={IMAGES.logo}
                alt="Logo Mộc Quế Việt"
                className="w-10 h-10 rounded-full object-cover shrink-0"
                fallbackLabel="MQV"
              />
              <div className="flex flex-col">
                <span className="font-headline text-lg font-medium text-inverse-on-surface">
                  Mộc Quế Việt
                </span>
                <span className="font-label text-xs text-inverse-primary">
                  Organic Spice Export
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-inverse-on-surface/80 leading-relaxed">
              Công ty Xuất khẩu Gia vị & Nông sản Hữu cơ Việt Nam. Kết nối tinh hoa bản địa với thị trường quốc tế.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 items-start">
            <span className="font-label text-sm font-medium text-inverse-primary mb-1">
              Sản phẩm
            </span>
            <button
              type="button"
              onClick={() => handleNav('products')}
              className="font-body text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer"
            >
              Quế Thanh & Tinh Dầu
            </button>
            <button
              type="button"
              onClick={() => handleNav('products')}
              className="font-body text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer"
            >
              Hoa Hồi Lạng Sơn
            </button>
            <button
              type="button"
              onClick={() => handleNav('products')}
              className="font-body text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer"
            >
              Hồ Tiêu Phú Quốc
            </button>
          </div>

          <div className="flex flex-col gap-2.5 items-start">
            <span className="font-label text-sm font-medium text-inverse-primary mb-1">
              Doanh nghiệp
            </span>
            <button
              type="button"
              onClick={() => handleNav('about')}
              className="font-body text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer"
            >
              Về chúng tôi
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="font-body text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer"
            >
              Liên hệ xuất khẩu
            </button>
            <button
              type="button"
              onClick={() => handleNav('cart')}
              className="font-body text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface cursor-pointer"
            >
              Giỏ hàng & Báo giá
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-sm font-medium text-inverse-primary mb-1">
              Trụ sở & Nhà máy
            </span>
            <p className="font-body text-sm text-inverse-on-surface/80">
              Văn Yên, Yên Bái & Ba Đình, Hà Nội
            </p>
            <p className="font-mono text-xs text-inverse-on-surface/80">
              export@mocqueviet.vn
            </p>
            <p className="font-mono text-xs text-inverse-on-surface/70">
              +84 (0) 24 3829 6688
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

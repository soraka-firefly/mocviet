import { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { ContactPage } from './pages/ContactPage';

function AppShell() {
  const {
    route,
    selectedProduct,
    cartBadgeCount,
    b2cItems,
    navigate,
    addToCart,
  } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const renderMobileStickyBar = () => {
    if (route === 'contact') return null;

    if (route === 'product-detail') {
      return (
        <>
          <button
            type="button"
            onClick={() =>
              navigate('contact', {
                prefillNote: `Yêu cầu bản sao COA & thông số lô ${selectedProduct.batchCode} cho ${selectedProduct.name}.`,
              })
            }
            className="flex-1 inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary py-2.5 font-label text-sm font-medium whitespace-nowrap"
          >
            Nhận COA
          </button>
          <button
            type="button"
            onClick={() => addToCart(selectedProduct.id, 'b2c', 1)}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-primary text-on-primary py-2.5 font-label text-sm font-medium whitespace-nowrap"
          >
            Thêm vào giỏ
          </button>
        </>
      );
    }

    if (route === 'cart') {
      return (
        <>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary py-2.5 font-label text-sm font-medium whitespace-nowrap"
          >
            Báo giá B2B
          </button>
          <button
            type="button"
            disabled={b2cItems.length === 0}
            onClick={() => setCheckoutOpen(true)}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-primary text-on-primary py-2.5 font-label text-sm font-medium whitespace-nowrap disabled:opacity-40"
          >
            Thanh toán lẻ
          </button>
        </>
      );
    }

    if (route === 'about') {
      return (
        <>
          <button
            type="button"
            onClick={() => navigate('products')}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-primary text-on-primary py-2.5 font-label text-sm font-medium whitespace-nowrap"
          >
            Xem sản phẩm
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary py-2.5 font-label text-sm font-medium whitespace-nowrap"
          >
            Liên hệ B2B
          </button>
        </>
      );
    }

    return (
      <>
        <button
          type="button"
          onClick={() => navigate('contact')}
          className="flex-1 inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary py-2.5 font-label text-sm font-medium whitespace-nowrap"
        >
          Báo giá B2B
        </button>
        <button
          type="button"
          onClick={() => navigate('cart')}
          className="flex-1 inline-flex items-center justify-center rounded-full bg-primary text-on-primary py-2.5 font-label text-sm font-medium whitespace-nowrap tabular-nums"
        >
          Giỏ hàng ({cartBadgeCount})
        </button>
      </>
    );
  };

  return (
    <Layout mobileStickyBar={renderMobileStickyBar()}>
      {route === 'home' && <HomePage />}
      {route === 'products' && <ProductsPage />}
      {route === 'product-detail' && <ProductDetailPage />}
      {route === 'about' && <AboutPage />}
      {route === 'cart' && (
        <CartPage checkoutOpen={checkoutOpen} setCheckoutOpen={setCheckoutOpen} />
      )}
      {route === 'contact' && <ContactPage />}
    </Layout>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

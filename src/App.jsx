import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import ScrollHeroCanvas from './components/ScrollHeroCanvas';
import StorefrontTabs from './components/StorefrontTabs';
import QuickViewModal from './components/QuickViewModal';
import WishlistDrawer from './components/WishlistDrawer';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);

  const [preloadProgress, setPreloadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const [activeTab, setActiveTab] = useState('collection');
  const [shouldFocusSearch, setShouldFocusSearch] = useState(false);

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [wishlistIds, setWishlistIds] = useState(['liquid-obsidian']);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Single Animation Loop: Lenis synced strictly inside ONE gsap.ticker
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  // Lock body scroll while Preloader is active
  useEffect(() => {
    if (!isReady) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [isReady]);

  const handlePreloadProgress = useCallback((p) => {
    setPreloadProgress(p);
  }, []);

  const handleInitialReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const scrollToElement = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectTab = useCallback(
    (tabId, options = {}) => {
      setActiveTab(tabId);
      if (options.focusSearch) {
        setShouldFocusSearch(true);
      }
      const storefrontEl = document.getElementById('storefront');
      if (storefrontEl) {
        // Scroll smoothly to top of light storefront tab bar
        const targetY = storefrontEl.offsetTop + 96;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetY, { duration: 1.15 });
        } else {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }
    },
    []
  );

  const scrollToProgress = useCallback((sectionEl, targetProgress) => {
    if (!sectionEl) return;
    const maxTravel = Math.max(0, sectionEl.offsetHeight - window.innerHeight);
    const targetY = sectionEl.offsetTop + maxTravel * targetProgress;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.35 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback((product, quantity = 1, openDrawer = true) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
    if (openDrawer) setIsCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((id, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleToggleWishlist = useCallback((productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleMoveWishlistToBag = useCallback(
    (product, variant) => {
      handleAddToCart(
        {
          id: `${product.id}-${variant.size}`,
          productId: product.id,
          name: product.name,
          subtitle: product.subtitle,
          size: variant.size,
          volumeDetail: variant.volumeDetail,
          price: variant.price,
          image: product.image,
        },
        1,
        true
      );
    },
    [handleAddToCart]
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#070709] text-[#F5F2EB]">
      <Preloader progress={preloadProgress} isReady={isReady} />

      <Navbar
        cartCount={totalCount}
        wishlistCount={wishlistIds.length}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onScrollToHero={() => scrollToElement('#story')}
      />

      <main>
        {/* Preserved Dark-Studio 550vh Scroll-Scrubbed Hero */}
        <ScrollHeroCanvas
          onPreloadProgress={handlePreloadProgress}
          onInitialReady={handleInitialReady}
          onReserveBottle={(product) => handleAddToCart(product, 1, true)}
          onExploreNotes={() => handleSelectTab('olfactory')}
          scrollToProgress={scrollToProgress}
        />

        {/* Dark-to-Light Transition + Tabbed E-Commerce Storefront */}
        <StorefrontTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onAddToCart={handleAddToCart}
          onQuickView={(product) => setQuickViewProduct(product)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          shouldFocusSearch={shouldFocusSearch}
          onSearchFocused={() => setShouldFocusSearch(false)}
        />
      </main>

      <Footer
        onSelectTab={handleSelectTab}
        onScrollToHero={() => scrollToElement('#story')}
      />

      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToBag={handleMoveWishlistToBag}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  ChevronDown,
  Heart,
  Home as HomeIcon,
  LayoutGrid,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  X,
  BriefcaseBusiness,
Footprints,
Sparkles,
Star,
Tag,
Store,
MessageCircle,
PackageSearch,
 MapPin,
  Phone,
   ExternalLink,
  MoveHorizontal, 

} from "lucide-react";

import { products, categoryLabels } from "@/data/products";
import type { CartLine, Product } from "@/types/product";
import { CartProvider, useCart } from "@/context/CartContext";
import { WishlistProvider, useWishlist } from "@/context/WishlistContext";

const nav = [
  { label: "الرئيسية", href: "/" },
  { label: "تسوقي الآن", href: "/shop" },
  { label: "الشنط", href: "/bags" },
  { label: "الأحذية", href: "/shoes" },
  { label: "وصل حديثاً", href: "/new-arrivals" },
  { label: "الأكثر مبيعاً", href: "/best-sellers" },
  { label: "العروض", href: "/offers" },
];

const money = (value: number) =>
  `${value.toLocaleString("ar-EG")} ج.م`;

const byKey: Record<
  string,
  { title: string; eyebrow: string; description: string }
> = {
  shop: {
    title: "اكتشفي مجموعتنا",
    eyebrow: "تسوقي الآن",
    description: "قطع مختارة بعناية لترافق كل لحظة من يومك.",
  },
  bags: {
    title: "الشنط",
    eyebrow: "اختاري رفيقتك",
    description: "تصاميم تجمع بين التفاصيل الجميلة والاستخدام اليومي.",
  },
  shoes: {
    title: "الأحذية",
    eyebrow: "خطوة بكل أناقة",
    description: "اختيارات أنيقة وراحة ترافقك من الصباح إلى المساء.",
  },
  "new-arrivals": {
    title: "وصل حديثاً",
    eyebrow: "الجديد من MORA",
    description: "اكتشفي أحدث القطع التي وصلت لتوّها إلى مجموعتنا.",
  },
  "best-sellers": {
    title: "الأكثر مبيعاً",
    eyebrow: "اختيارات عميلاتنا",
    description: "قطع أحببتنها، اختيرت لتصبح جزءاً من إطلالتك.",
  },
  offers: {
    title: "اختيارات بسعر أجمل",
    eyebrow: "عروض MORA",
    description: "فرصتك لتقتني القطع المفضلة بأسعار خاصة.",
  },
  wishlist: {
    title: "قائمة أمنياتك",
    eyebrow: "اختياراتك",
    description: "احتفظي بالقطع التي أحببتها لتعودي إليها متى شئت.",
  },
  cart: {
    title: "حقيبة التسوق",
    eyebrow: "خطوة أقرب",
    description: "راجعي اختياراتك قبل إتمام طلبك.",
  },
  about: {
    title: "أناقتك تبدأ من التفاصيل",
    eyebrow: "حكاية MORA",
    description:
      "MORA تجمع بين الأناقة والراحة، وتقدم لك اختيارات من الشنط والأحذية التي تناسب تفاصيل يومك.",
  },
  contact: {
    title: "يسعدنا تواصلك",
    eyebrow: "نحن هنا من أجلك",
    description: "فريق MORA يسعد بمساعدتك والإجابة عن استفساراتك.",
  },
  "track-order": {
    title: "تابعي طلبك",
    eyebrow: "من اختيارك حتى بابك",
    description:
      "أدخلي بيانات طلبك لمعرفة حالته. التتبع المباشر سيتوفر عند ربط المتجر بنظام الطلبات.",
  },
  "order-success": {
    title: "شكراً لاختيارك MORA",
    eyebrow: "وصلنا طلبك التجريبي",
    description:
      "هذه معاينة للواجهة فقط. لم يتم حفظ طلب حقيقي لأن المتجر لا يتصل بقاعدة بيانات بعد.",
  },
};

function useSaved<T>(
  key: string,
  _fallback: T,
): [T, (value: T) => void] {
  const cartState = useCart();
  const wishlistState = useWishlist();

  return key === "mora-cart"
    ? [cartState.cart as T, cartState.setCart as (value: T) => void]
    : [
        wishlistState.wishlist as T,
        wishlistState.setWishlist as (value: T) => void,
      ];
}

/* =========================================
   HEADER
========================================= */

function Header() {
  const [cart] = useSaved<CartLine[]>("mora-cart", []);
  const [wish] = useSaved<string[]>("mora-wishlist", []);
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();

  const count = cart.reduce((n, line) => n + line.quantity, 0);

  return (
    <>
     

      

      
 <header className="sticky top-0 z-50 border-b border-[#eae5df] bg-[#fffdfa]/95 backdrop-blur-xl">
  <div className="mx-auto grid min-h-[48px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-8 lg:min-h-[76px] lg:flex lg:justify-between lg:px-12">
    {/* مساحة فارغة للمحافظة على تمركز اللوجو في الموبايل */}
    <div className="hidden lg:block" />

    {/* Logo */}
   <Link
  href="/"
  aria-label="MORA"
  className="col-span-3 flex items-center justify-center py-1 lg:col-span-1 lg:justify-self-auto"
   >
  <span className="font-serif text-[20px] font-semibold tracking-[6px] text-[#28231f] sm:text-[29px]">
    MORA<span className="ml-1 align-top text-[9px] tracking-normal">®</span>
  </span>
  </Link>

    {/* Desktop Navigation */}
    <nav
      className="hidden items-center gap-5 xl:gap-7 lg:flex"
      aria-label="التنقل الرئيسي"
    >
      {nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`whitespace-nowrap text-[12px] transition-colors duration-200 xl:text-[13px] ${
            pathname === item.href
              ? "font-semibold text-[#9a7967]"
              : "font-normal text-[#514b45] hover:text-[#9a7967]"
          }`}
        >
          {item.label}
        </Link>
      ))}
     </nav>

    {/* Desktop Actions */}
    <div className="hidden items-center gap-4 lg:flex">
      <button
        aria-label="بحث"
        className="flex h-9 w-9 items-center justify-center text-[#292521] transition hover:text-[#9a7967]"
        onClick={() => setSearchOpen(!searchOpen)}
      >
        <Search size={20} />
      </button>

      <Link
        aria-label={`المفضلة ${wish.length}`}
        className="relative flex h-9 w-9 items-center justify-center text-[#292521] transition hover:text-[#9a7967]"
        href="/wishlist"
      >
        <Heart size={20} />
        {wish.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#9a7967] px-1 text-[9px] text-white">
            {wish.length}
          </span>
        )}
      </Link>

      <Link
        aria-label={`حقيبة التسوق ${count}`}
        className="relative flex h-9 w-9 items-center justify-center text-[#292521] transition hover:text-[#9a7967]"
        href="/cart"
      >
        <ShoppingBag size={20} />
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#9a7967] px-1 text-[9px] text-white">
            {count}
          </span>
        )}
      </Link>
    </div>
     </div>

  {/* Mobile Menu - Opens from bottom navigation */}
   {menu && (
    <nav
      className="absolute left-0 right-0 top-full z-50 border-t border-[#eee8e1] bg-[#fffdfa] px-5 py-3 shadow-xl lg:hidden"
      aria-label="التنقل للجوال"
    >
      {nav.map((item) => (
        <Link
          onClick={() => setMenu(false)}
          key={item.href}
          href={item.href}
          className={`flex items-center justify-between border-b border-[#eee8e1] py-4 text-[13px] last:border-0 ${
            pathname === item.href
              ? "font-semibold text-[#9a7967]"
              : "text-[#514b45]"
          }`}
        >
          {item.label}
          <ArrowLeft size={15} />
        </Link>
      ))}
    </nav>
  )}

  {/* Search - Desktop */}
  {searchOpen && (
    <form
      className="absolute left-0 right-0 top-full z-50 hidden items-center gap-3 border-t border-[#eee8e1] bg-[#fffdfa] px-5 py-4 shadow-lg sm:px-10 lg:flex"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = `/shop?q=${encodeURIComponent(query)}`;
      }}
    >
      <Search size={18} className="shrink-0 text-[#9a7967]" />
      <input
        autoFocus
        aria-label="ابحثي عن منتج"
        placeholder="ابحثي عن حقيبة أو حذاء..."
        className="w-full border-0 bg-transparent text-[13px] text-[#292521] outline-none placeholder:text-[#a59b92]"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        aria-label="إغلاق البحث"
        type="button"
        className="flex h-8 w-8 shrink-0 items-center justify-center text-[#514b45]"
        onClick={() => setSearchOpen(false)}
      >
        <X size={18} />
      </button>
    </form>
  )}
</header>

    </>
    
  );
}

/* =========================================
   MOBILE DOCK
========================================= */


function MobileDock() {
  const [cart] = useSaved<CartLine[]>("mora-cart", []);
  const [wish] = useSaved<string[]>("mora-wishlist", []);
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);

  const cartCount = cart.reduce(
    (total, line) => total + line.quantity,
    0,
  );

  const items = [
     {
      label: "القائمة",
      icon: Menu,
      active: menu,
      isMenu: true,
    },
  
    {
      label: "الفئات",
      href: "/bags",
      icon: LayoutGrid,
      active: ["/bags", "/shoes"].includes(pathname),
    },
     {
      label: "الرئيسية",
      href: "/",
      icon: HomeIcon,
      active: pathname === "/",
    },
  
      {
      label: "تسوقي",
      href: "/shop",
      icon: ShoppingBag,
      active:
        ["/shop", "/new-arrivals", "/best-sellers", "/offers"].includes(
          pathname,
        ) || pathname.startsWith("/product/"),
    },
    {
      label: "السلة",
      href: "/cart",
      icon: ShoppingCart,
      active: ["/cart", "/checkout"].includes(pathname),
      count: cartCount,
    },
  ];

  const activeIndex = Math.max(
    0,
    menu
      ? 3
      : items.findIndex((item) => item.active),
  );

  const activePosition = [
    "left-[2%]",
    "left-[22%]",
    "left-[42%]",
    "left-[62%]",
    "left-[82%]",
  ][activeIndex];

  return (
    <>
      <div className="hidden h-[100px] max-[800px]:block" />

      {/* Mobile Menu */}
      {menu && (
        <>
          <button
            aria-label="إغلاق القائمة"
            onClick={() => setMenu(false)}
            className="fixed inset-0 z-[998] bg-black/20 backdrop-blur-[2px] max-[800px]:block"
          />

          <nav
            aria-label="قائمة المتجر"
            className="fixed bottom-[94px] left-1/2 z-[999] w-[calc(100%-28px)] max-w-[440px] -translate-x-1/2 overflow-hidden rounded-[22px] border border-[#eae5df] bg-[#fffdfa] p-3 shadow-[0_12px_38px_rgba(41,37,33,0.15)]"
          >
            <div className="flex items-center justify-between border-b border-[#eee8e1] px-2 pb-3">
              <span className="text-[14px] font-semibold text-[#292521]">
                تصفحي MORA
              </span>
              <button
                onClick={() => setMenu(false)}
                aria-label="إغلاق"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3eee9] text-[#514b45]"
              >
                <X size={17} />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-1">
             {nav.map((item) => {
  const Icon =
    item.href === "/"
      ? HomeIcon
      : item.href === "/shop"
        ? ShoppingBag
        : item.href === "/bags"
          ? BriefcaseBusiness
          : item.href === "/shoes"
            ? Footprints
            : item.href === "/new-arrivals"
              ? Sparkles
              : item.href === "/best-sellers"
                ? Star
                : item.href === "/offers"
                  ? Tag
                  : item.href === "/about"
                    ? Store
                    : item.href === "/contact"
                      ? MessageCircle
                      : item.href === "/track-order"
                        ? PackageSearch
                        : LayoutGrid;

  return (
    <Link
      key={item.href}
      href={item.href}
      onClick={() => setMenu(false)}
      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[12px] transition ${
        pathname === item.href
          ? "bg-[#f3eee9] font-semibold text-[#9a7967]"
          : "text-[#514b45] hover:bg-[#f8f5f1]"
      }`}
    >
      <Icon size={17} strokeWidth={1.7} />
      <span>{item.label}</span>
    </Link>
  );
})}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#eee8e1] pt-3">
              <Link
                href="/wishlist"
                onClick={() => setMenu(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#f8f5f1] py-3 text-[12px] text-[#514b45]"
              >
                <Heart size={16} />
                المفضلة ({wish.length})
              </Link>

              <Link
                href="/cart"
                onClick={() => setMenu(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#f8f5f1] py-3 text-[12px] text-[#514b45]"
              >
                <ShoppingCart size={16} />
                السلة ({cartCount})
              </Link>
            </div>
          </nav>
        </>
      )}

      {/* Bottom Dock */}
      <nav
        aria-label="التنقل السريع"
        className="fixed bottom-3 left-1/2 z-[1000] hidden w-[calc(100%-28px)] max-w-[440px] -translate-x-1/2 max-[800px]:block"
      >
        <div className="relative grid min-h-[70px] grid-cols-5 items-center overflow-hidden rounded-[24px] border border-[#9a7967]/15 bg-white/95 px-1.5 py-1.5 shadow-[0_12px_38px_rgba(41,37,33,0.13)] backdrop-blur-xl">
          <div
            aria-hidden="true"
            className={`absolute top-[7px] bottom-[7px] z-0 w-[16%] rounded-[19px] border border-[#9a7967]/10 bg-[#f3eee9] transition-all duration-500 ease-out ${activePosition}`}
          />

          {items.map((item) => {
            const Icon = item.icon;

            if (item.isMenu) {
              return (
                <button
                  key="mobile-menu"
                  type="button"
                  onClick={() => setMenu(!menu)}
                  aria-label="القائمة"
                  aria-expanded={menu}
                  className={`relative z-10 flex min-h-[55px] min-w-0 flex-col items-center justify-center gap-1 transition-all duration-300 active:scale-90 ${
                    menu
                      ? "translate-y-[-1px] text-[#9a7967]"
                      : "text-[#81776f]"
                  }`}
                >
                  <span className="relative flex h-[27px] w-7 items-center justify-center">
                    {menu ? (
                      <X size={21} strokeWidth={1.7} />
                    ) : (
                      <Icon size={21} strokeWidth={1.7} />
                    )}
                  </span>
                  <span className="whitespace-nowrap text-[10px] font-medium leading-none">
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href!}
                aria-label={item.label}
                aria-current={item.active ? "page" : undefined}
                className={`relative z-10 flex min-h-[55px] min-w-0 flex-col items-center justify-center gap-1 transition-all duration-300 active:scale-90 ${
                  item.active
                    ? "translate-y-[-1px] text-[#9a7967]"
                    : "text-[#81776f]"
                }`}
              >
                <span className="relative flex h-[27px] w-7 items-center justify-center">
                  <Icon size={21} strokeWidth={1.7} />

                  {item.count !== undefined && item.count > 0 && (
                    <span className="absolute -right-2 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-white bg-[#9a7967] px-1 text-[9px] font-semibold leading-none text-white">
                      {item.count > 99 ? "99+" : item.count}
                    </span>
                  )}
                </span>

                <span className="whitespace-nowrap text-[10px] font-medium leading-none">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}


/* =========================================
   FOOTER
========================================= */

function Footer() {
  return (
    <footer className="mt-20 bg-[#292521] px-5 pb-6 pt-14 text-[#f5f0e9] sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-[1450px] grid-cols-2 gap-10 pb-12 md:grid-cols-4 lg:gap-16">
        <div className="col-span-2 md:col-span-1">
          <Link
            className="inline-block text-[32px] font-semibold tracking-[5px] text-white"
            href="/"
          >
            MORA<span className="ml-1 align-top text-[10px]">®</span>
          </Link>
          <p className="mt-5 text-[13px] leading-8 text-[#c4b9ae]">
            اختيارات من الشنط والأحذية
            <br />
            تكمل أسلوبك في كل لحظة.
          </p>
          <span className="mt-5 block text-[9px] tracking-[2px] text-[#bda28f]">
            YOUR STYLE. YOUR MOMENT.
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="mb-2 text-[13px] font-semibold text-white">تسوقي</h3>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/bags">الشنط</Link>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/shoes">الأحذية</Link>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/new-arrivals">وصل حديثاً</Link>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/offers">العروض</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="mb-2 text-[13px] font-semibold text-white">مساعدتك</h3>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/track-order">تتبعي طلبك</Link>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/contact">تواصلي معنا</Link>
          <Link className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="/about">عن MORA</Link>
          <a className="text-[12px] text-[#c4b9ae] transition hover:text-white" href="https://wa.me/201113003430" target="_blank" rel="noreferrer">واتساب</a>
        </div>

        <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
          <h3 className="mb-2 text-[13px] font-semibold text-white">نحن هنا من أجلك</h3>
          <a className="text-[14px] text-[#d5c3b5]" href="tel:01113003430" dir="ltr">01113003430</a>
          <p className="text-[12px] leading-7 text-[#c4b9ae]">
            شارع أسواق الطيب 24، الحي الثاني، محافظة الجيزة، مصر.
          </p>
          <a className="flex items-center gap-2 text-[12px] text-[#d5c3b5] hover:text-white" href="https://wa.me/201113003430" target="_blank" rel="noreferrer">
            تواصلي عبر واتساب <ArrowUpLeft size={14} />
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1450px] flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[10px] text-[#a99e93] sm:flex-row">
        <span>© 2026 MORA. جميع الحقوق محفوظة.</span>
        <span>صُنعت بعناية في مصر</span>
      </div>
    </footer>
  );
}

/* =========================================
   PRODUCT CARD
========================================= */

function ProductCard({ product }: { product: Product }) {
  const [wish, setWish] = useSaved<string[]>("mora-wishlist", []);
  const [cart, setCart] = useSaved<CartLine[]>("mora-cart", []);

  const saved = wish.includes(product.id);

  const toggle = () =>
    setWish(
      wish.includes(product.id)
        ? wish.filter((id) => id !== product.id)
        : [...wish, product.id],
    );

  const add = () => {
    if (product.stock < 1) return;

    const found = cart.find((x) => x.productId === product.id);

    setCart(
      found
        ? cart.map((x) =>
            x.productId === product.id
              ? {
                  ...x,
                  quantity: Math.min(x.quantity + 1, product.stock),
                }
              : x,
          )
        : [...cart, { productId: product.id, quantity: 1 }],
    );
  };

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[2/2] overflow bg-[#f1eee9]">
        <Link
          href={`/product/${product.slug}`}
          aria-label={`تفاصيل ${product.name}`}
          className="block h-full w-full"
        >
          <img
            className="h-full w-full object transition duration-700 group-hover:scale-[1.04]"
            src={product.images[0]}
            alt={product.name}
          />    
        </Link>

       

        <button
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white ${
            saved ? "text-[#9a7967]" : "text-[#514b45]"
          }`}
          aria-label={saved ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          onClick={toggle}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>

       
      </div>

      <div className="flex items-start justify-between gap-2 py-3">
        <div className="min-w-0">
          <Link
            href={`/product/${product.slug}`}
            className="block truncate text-[12px] font-medium text-[#292521] transition hover:text-[#9a7967] sm:text-[13px]"
          >
            {product.name}
          </Link>
          <span className="mt-1 block text-[10px] text-[#a49a90] sm:text-[11px]">
            {categoryLabels[product.category]}
          </span>
        </div>

       <div className="flex shrink-0 flex-col items-end gap-1">
        <button
  type="button"
  onClick={add}
  disabled={product.stock < 1}
  aria-label={product.stock < 1 ? "المنتج غير متوفر" : "إضافة إلى السلة"}
  title={product.stock < 1 ? "غير متوفر" : "إضافة إلى السلة"}
  className="flex h-7 w-7 items-center justify-center rounded-full text-[#514b45] transition hover:bg-[#f1eee9] hover:text-[#9a7967] disabled:cursor-not-allowed disabled:opacity-40"
>
  <ShoppingBag size={15} strokeWidth={1.6} />
</button>
  <strong className="text-[11px] font-semibold text-[#292521] sm:text-[12px]">
    {money(product.price)}
  </strong>

 
</div>
      </div>
    </article>
  );
}

function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

/* =========================================
   NEWSLETTER
========================================= */

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="grid gap-8 bg-[#f1ece6] px-5 py-12 sm:px-10 md:grid-cols-2 md:items-center lg:px-16">
      <div>
        <span className="text-[10px] font-medium tracking-[2px] text-[#9a7967]">رسائل MORA</span>
        <h2 className="mt-3 text-[23px] font-medium leading-relaxed text-[#292521] sm:text-[28px]">
          لحظات جميلة، تصل إلى بريدك
        </h2>
        <p className="mt-2 text-[12px] leading-7 text-[#80766d]">
          كوني أول من يعرف عن التشكيلات الجديدة والعروض الخاصة.
        </p>
      </div>

      {done ? (
        <p className="flex items-center gap-2 text-[12px] leading-7 text-[#6d8065]">
          <Check size={18} />
          تم التحقق من البريد. لن يُحفظ الاشتراك قبل ربط خدمة الرسائل.
        </p>
      ) : (
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes("@")) setDone(true);
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            بريدك الإلكتروني
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="بريدك الإلكتروني"
            className="min-h-[48px] min-w-0 flex-1 border border-[#ded5cc] bg-white px-4 text-[12px] text-[#292521] outline-none transition focus:border-[#9a7967]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            type="submit"
            className="flex min-h-[48px] items-center justify-center gap-3 bg-[#292521] px-6 text-[12px] text-white transition hover:bg-[#9a7967]"
          >
            انضمي إلينا <ArrowLeft size={16} />
          </button>
        </form>
      )}
    </section>
  );
}

/* =========================================
   HERO
========================================= */


function Hero() {
  return (
    <section className="relative isolate min-h-[560px] overflow-hidden bg-[#4b3025] text-white sm:min-h-[620px] lg:min-h-[690px]">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      >
        <source src="/veci.mp4" type="video/mp4" />
      </video>

      {/* Warm Cinematic Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#241710]/90 via-[#39251b]/55 to-[#39251b]/10" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#241710]/45 via-transparent to-black/10" />

      {/* Content */}
      <div className="mx-auto flex min-h-[560px] max-w-[1500px] flex-col justify-center px-6 py-20 sm:min-h-[620px] sm:px-12 lg:min-h-[690px] lg:px-24">

        {/* Label */}
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-9 bg-[#d6b18b]" />
          <span className="text-[10px] font-semibold tracking-[3px] text-[#f2d5b7] sm:text-[11px]">
            MORA — NEW COLLECTION
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="max-w-[750px] text-[42px] font-semibold leading-[1.5] tracking-[-1.5px] sm:text-[58px] lg:text-[76px]">
          أناقتك تبدأ
          <br />
          <span className="text-[#e9c29b]">
            من التفاصيل
          </span>
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-[420px] text-[13px] leading-8 text-white/90 sm:text-[15px]">
          لأن كل إطلالة تستحق لمسة مختلفة، اكتشفي تشكيلة MORA
          المختارة من الشنط والأحذية لتكملي أناقتك بكل ثقة.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-wrap items-center gap-4">

          <Link
            href="/shop"
            className="group flex min-h-[45px] items-center justify-center gap-4 bg-[#d8b18b] px-8 text-[13px] font-semibold text-[#292019] shadow-lg shadow-black/10 transition-all duration-300 hover:bg-[#172E50]"
          >
            تسوقي الآن
            <ArrowLeft
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>

          <Link
            href="/new-arrivals"
            className="group flex min-h-[45px] items-center gap-3 border border-white/60 bg-white/10 px-6 text-[12px] font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-[#d8b18b] hover:text-white"
          >
            اكتشفي 
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>

        </div>

        {/* Bottom Info */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-white/25 pt-5 sm:mt-20">

          <div>
           
            <p className="mt-2 text-[11px] text-white/75">
              تفاصيل صغيرة تصنع فرقاً كبيراً.
            </p>
          </div>

          <div className="text-left">
            <span className="text-[10px] font-medium tracking-[2px] text-white/80">
              DISCOVER MORA
            </span>
            <div className="mt-2 h-[2px] w-20 overflow-hidden bg-white/30">
              <div className="h-full w-1/2 bg-[#d8b18b]" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


/* =========================================
   HOME
========================================= */

function Home() {
  const newItems = products.filter((p) => p.isNew).slice(0, 4);
  const best = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <>
      <Hero />
     

    
<section className="mx-auto max-w-[1600px] px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28">

  {/* Section Header */}
  <div className="mb-8 flex flex-col text-center gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <span className="text-[10px] font-semibold tracking-[3px] text-[#9a7967]">
        EXPLORE MORA
      </span>

      <h2 className="mt-3 text-[28px] font-medium leading-tight tracking-tight text-[#292521] sm:text-[38px] lg:text-[44px]">
        اكتشفي MORA
      </h2>

     
    </div>

    <span className="hidden text-[10px] tracking-[2px] text-[#a39487] sm:block">
      BAGS & SHOES — 2026
    </span>
  </div>

  {/* Categories */}
  <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-7">

    {/* Bags */}
    <Link
      href="/bags"
      className="group relative block aspect-[4/5] overflow-hidden bg-[#eee8e1]"
    >
      <img
        src="https://i.pinimg.com/1200x/c1/1f/b2/c11fb2aaac2fa214cb9998deed2e0e95.jpg"
        alt="تشكيلة شنط MORA"
        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#241710]/75 via-[#241710]/5 to-transparent" />

    

      <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-9 sm:left-9 sm:right-9">
        <span className="text-[8px] tracking-[2px] text-white/75 sm:text-[10px]">
          THE BAG COLLECTION
        </span>

        <h3 className="mt-1 text-[25px] font-medium sm:mt-3 sm:text-[42px] lg:text-[50px]">
          الشنط
        </h3>

        <div className="mt-3 flex items-center justify-between border-t border-white/40 pt-3 sm:mt-5 sm:pt-5">
          <span className="text-[10px] sm:text-[12px]">
            اكتشفي المجموعة
          </span>

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#292521] transition-all duration-300 group-hover:bg-[#d8b18b] group-hover:text-white sm:h-11 sm:w-11">
            <ArrowLeft size={17} />
          </span>
        </div>
      </div>
    </Link>

    {/* Shoes */}
    <Link
      href="/shoes"
      className="group relative block aspect-[4/5] overflow-hidden bg-[#eee8e1]"
    >
      <img
        src="https://i.pinimg.com/736x/e8/9a/7b/e89a7b658925b8b1ea155a850adb1dbb.jpg"
        alt="تشكيلة أحذية MORA"
        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#241710]/75 via-[#241710]/5 to-transparent" />

    

      <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-9 sm:left-9 sm:right-9">
        <span className="text-[8px] tracking-[2px] text-white/75 sm:text-[10px]">
          THE SHOES COLLECTION
        </span>

        <h3 className="mt-1 text-[25px] font-medium sm:mt-3 sm:text-[42px] lg:text-[50px]">
          الأحذية
        </h3>

        <div className="mt-3 flex items-center justify-between border-t border-white/40 pt-3 sm:mt-5 sm:pt-5">
          <span className="text-[10px] sm:text-[12px]">
            اكتشفي المجموعة
          </span>

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#292521] transition-all duration-300 group-hover:bg-[#d8b18b] group-hover:text-white sm:h-11 sm:w-11">
            <ArrowLeft size={17} />
          </span>
        </div>
      </div>
    </Link>

  </div>
</section>
   <MoraComparison />

      <section className="mx-auto max-w-[1500px] px-5 pb-16 sm:px-10 lg:px-16 lg:pb-24">
        <div className="mb-8 flex items-end justify-between gap-3">
          <div>
            <span className="text-[10px] tracking-[2px] text-[#9a7967]">اختيرت لكِ للتو</span>
            <h2 className="mt-2 text-[25px] font-medium text-[#292521] sm:text-[32px]">
              وصل حديثاً
            </h2>
          </div>
          <Link className="flex items-center gap-2 text-[11px] text-[#9a7967]" href="/new-arrivals">
            اكتشفي كل الجديد <ArrowLeft size={15} />
          </Link>
        </div>

        <ProductGrid items={newItems} />
      </section>

      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#9a7967] px-7 py-16 text-white sm:px-14 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-l from-[#392e27]/35 to-transparent" />
        <div className="relative z-10">
          <span className="text-[10px] tracking-[2px] text-white/75">اختيارات عميلاتنا</span>
          <h2 className="mt-5 text-[30px] font-medium leading-[1.7] sm:text-[42px]">
            قطع أحببتنها،
            <br />
            لتصبح جزءاً من حكايتك.
          </h2>
          <Link
            className="mt-7 inline-flex min-h-[46px] items-center gap-3 bg-white px-6 text-[12px] text-[#292521] transition hover:bg-[#eee5dd]"
            href="/best-sellers"
          >
            الأكثر مبيعاً <ArrowLeft size={15} />
          </Link>
        </div>
        <span className="absolute bottom-6 left-7 text-[9px] tracking-[2px] text-white/60 sm:left-14">
          MORA — EVERYDAY, ELEVATED
        </span>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mb-8 flex items-end justify-between gap-3">
          <div>
            <span className="text-[10px] tracking-[2px] text-[#9a7967]">المفضلة دائماً</span>
            <h2 className="mt-2 text-[25px] font-medium text-[#292521] sm:text-[32px]">
              الأكثر مبيعاً
            </h2>
          </div>
          <Link className="flex items-center gap-2 text-[11px] text-[#9a7967]" href="/best-sellers">
            تسوقي الأكثر مبيعاً <ArrowLeft size={15} />
          </Link>
        </div>

        <ProductGrid items={best} />
      </section>

      <section className="bg-[#f5f1ec] px-5 py-16 text-center sm:py-20">
        <span className="text-[10px] tracking-[2px] text-[#9a7967]">كلمات من عميلاتنا</span>
        <p className="mx-auto mt-5 max-w-[750px] text-[20px] font-light leading-[2] text-[#514b45] sm:text-[27px]">
          “التفاصيل جميلة جداً، والحقيبة عملية وأنيقة في نفس الوقت.”
        </p>
        <span className="mt-5 block text-[11px] text-[#9a7967]">
          — عميلة MORA <small className="text-[#a49a90]">• مراجعة تجريبية</small>
        </span>
      </section>

      <Newsletter />
    </>
  );
}








export default function MoraComparison() {
  const [position, setPosition] = useState(50);

  return (
    <section className="bg-[#fffdfa] px-2 py-10 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1250px]">

        <div className="mb-10 text-center">
          <span className="text-[10px] font-semibold tracking-[4px] text-[#a17d64]">
            THE MORA COLLECTION
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-[#30251f] sm:text-5xl">
            أناقتك... في كل تفصيلة
          </h2>

         
        </div>

       
  <div className="group relative isolate aspect-[3/2] overflow-hidden rounded-sm bg-[#e9dfd4] sm:aspect-[16/9]">

  {/* صورة الشنط */}
  <img
    src="https://i.pinimg.com/1200x/c1/1f/b2/c11fb2aaac2fa214cb9998deed2e0e95.jpg"
    alt="MORA Bags"
    className="absolute inset-0 h-full w-full object-cover object-center"
    draggable={false}
  />

  {/* صورة الأحذية */}
  <div
    className="absolute inset-0 overflow-hidden"
    style={{ clipPath: `inset(0 0 0 ${position}%)` }}
  >
    <img
      src="https://i.pinimg.com/736x/e8/9a/7b/e89a7b658925b8b1ea155a850adb1dbb.jpg"
      alt="MORA Shoes"
      className="absolute inset-0 h-full w-full object-cover object-center"
      draggable={false}
    />
  </div>

  {/* خط المقارنة */}
  <div
    className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/90 shadow-[0_0_8px_rgba(0,0,0,0.2)]"
    style={{ right: `${position}%` }}
  >
    {/* المقبض */}
    <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-[#fffdfa] text-[#493327] shadow-[0_4px_20px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:scale-110">
      <MoveHorizontal size={19} strokeWidth={1.5} />
    </div>
  </div>

  {/* تسمية الشنط */}
  <div className="pointer-events-none absolute bottom-5 left-5 z-10 sm:bottom-8 sm:left-8">
    <span className="block text-[9px] font-medium tracking-[0.3em] text-white/80">
      MORA COLLECTION
    </span>
    <span className="mt-1 block font-serif text-xl tracking-wide text-white drop-shadow-md sm:text-2xl">
      BAGS
    </span>
  </div>

  {/* تسمية الأحذية */}
  <div className="pointer-events-none absolute bottom-5 right-5 z-10 text-right sm:bottom-8 sm:right-8">
    <span className="block text-[9px] font-medium tracking-[0.3em] text-white/80">
      MORA COLLECTION
    </span>
    <span className="mt-1 block font-serif text-xl tracking-wide text-white drop-shadow-md sm:text-2xl">
      SHOES
    </span>
  </div>

  {/* أداة السحب */}
  <input
    type="range"
    min="0"
    max="100"
    value={position}
    onChange={(event) => setPosition(Number(event.target.value))}
    aria-label="قارن بين الشنط والأحذية"
    className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
  />
 </div>


       

      </div>
    </section>
  );
}



/* =========================================
   LISTING
========================================= */

function Listing({ pageKey }: { pageKey: string }) {
  const base = byKey[pageKey] ?? byKey.shop;

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [saleOnly, setSaleOnly] = useState(pageKey === "offers");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    setSearch(new URLSearchParams(window.location.search).get("q") ?? "");
  }, []);

  let items = products.filter((p) =>
    pageKey === "bags"
      ? p.category === "bags"
      : pageKey === "shoes"
        ? p.category === "shoes"
        : pageKey === "new-arrivals"
          ? p.isNew
          : pageKey === "best-sellers"
            ? p.isBestSeller
            : pageKey === "offers"
              ? Boolean(p.oldPrice)
              : true,
  );

  if (category !== "all") {
    items = items.filter((p) => p.category === category);
  }

  if (search) {
    items = items.filter(
      (p) => p.name.includes(search) || p.description.includes(search),
    );
  }

  if (minPrice) {
    items = items.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    items = items.filter((p) => p.price <= Number(maxPrice));
  }

  if (saleOnly) {
    items = items.filter((p) => Boolean(p.oldPrice));
  }

  if (availableOnly) {
    items = items.filter((p) => p.stock > 0);
  }

  items = [...items].sort((a, b) =>
    sort === "price-low"
      ? a.price - b.price
      : sort === "price-high"
        ? b.price - a.price
        : sort === "popular"
          ? Number(b.isBestSeller) - Number(a.isBestSeller)
          : b.createdAt.localeCompare(a.createdAt),
  );

  const clearFilters = () => {
    setCategory("all");
    setSaleOnly(false);
    setAvailableOnly(false);
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <main className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-10 lg:px-16">
      <section className="border-b border-[#eee8e1] py-14 text-center sm:py-20">
        <span className="text-[10px] tracking-[2px] text-[#9a7967]">{base.eyebrow}</span>
        <h1 className="mt-4 text-[32px] font-medium text-[#292521] sm:text-[43px]">{base.title}</h1>
        <p className="mx-auto mt-4 max-w-[500px] text-[12px] leading-7 text-[#8d8278]">{base.description}</p>
        <span className="mt-5 block text-[10px] text-[#a49a90]">
          {items.length.toLocaleString("ar-EG")} قطع مختارة
        </span>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eee8e1] py-5">
        <button
          className="flex items-center gap-2 text-[12px] text-[#514b45] transition hover:text-[#9a7967]"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          <SlidersHorizontal size={16} />
          تصفية وترتيب
          <ChevronDown size={15} className={`transition ${filtersOpen ? "rotate-180" : ""}`} />
        </button>

        <label className="flex min-w-[180px] flex-1 items-center gap-2 border-b border-[#ddd4cb] pb-2 sm:max-w-[260px]">
          <Search size={16} className="text-[#9a7967]" />
          <input
            aria-label="ابحثي في المنتجات"
            placeholder="ابحثي عن قطعة..."
            className="w-full bg-transparent text-[11px] outline-none placeholder:text-[#a49a90]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <label className="flex items-center gap-2 text-[11px] text-[#81776f]">
          ترتيب حسب
          <select
            className="max-w-[150px] bg-transparent text-[11px] text-[#292521] outline-none"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">الأحدث</option>
            <option value="price-low">السعر: الأقل أولاً</option>
            <option value="price-high">السعر: الأعلى أولاً</option>
            <option value="popular">الأكثر رواجاً</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-7 pt-7 lg:grid-cols-[220px_1fr]">
        <aside className={`${filtersOpen ? "block" : "hidden"} h-fit border border-[#eee8e1] p-5 lg:block`}>
          <div className="border-b border-[#eee8e1] pb-5">
            <h3 className="mb-4 text-[13px] font-semibold text-[#292521]">الفئة</h3>
            {[
              ["all", "كل المنتجات"],
              ["bags", "الشنط"],
              ["shoes", "الأحذية"],
            ].map(([value, label]) => (
              <label key={value} className="mb-3 flex cursor-pointer items-center gap-3 text-[11px] text-[#71675e]">
                <input
                  type="radio"
                  name="category"
                  className="accent-[#9a7967]"
                  checked={category === value}
                  onChange={() => setCategory(value)}
                />
                {label}
              </label>
            ))}
          </div>

          <div className="border-b border-[#eee8e1] py-5">
            <h3 className="mb-4 text-[13px] font-semibold text-[#292521]">السعر بالجنيه</h3>
            <label className="mb-3 flex items-center justify-between gap-3 text-[11px] text-[#71675e]">
              من
              <input
                className="w-28 border border-[#e6ded6] px-2 py-2 text-[11px] outline-none focus:border-[#9a7967]"
                type="number"
                min="0"
                inputMode="numeric"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </label>
            <label className="flex items-center justify-between gap-3 text-[11px] text-[#71675e]">
              إلى
              <input
                className="w-28 border border-[#e6ded6] px-2 py-2 text-[11px] outline-none focus:border-[#9a7967]"
                type="number"
                min="0"
                inputMode="numeric"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </label>
          </div>

          <div className="py-5">
            <h3 className="mb-4 text-[13px] font-semibold text-[#292521]">خيارات التسوق</h3>
            <label className="mb-3 flex cursor-pointer items-center gap-3 text-[11px] text-[#71675e]">
              <input
                type="checkbox"
                className="accent-[#9a7967]"
                checked={saleOnly}
                onChange={(e) => setSaleOnly(e.target.checked)}
              />
              عروض خاصة
            </label>
            <label className="flex cursor-pointer items-center gap-3 text-[11px] text-[#71675e]">
              <input
                type="checkbox"
                className="accent-[#9a7967]"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
              />
              متوفر الآن
            </label>
          </div>

          <button
            className="text-[11px] text-[#9a7967] underline underline-offset-4"
            onClick={clearFilters}
          >
            مسح التصفية
          </button>
        </aside>

        {items.length ? (
          <ProductGrid items={items} />
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
            <Search size={30} className="text-[#b9a99b]" />
            <span className="text-[14px] text-[#514b45]">لا توجد نتائج لهذه التصفية</span>
            <button
              className="flex items-center gap-2 text-[11px] text-[#9a7967]"
              onClick={clearFilters}
            >
              امسحي التصفية <X size={15} />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

/* =========================================
   PRODUCT DETAIL
========================================= */

function ProductDetail({ slug }: { slug?: string }) {
  const product = products.find((p) => p.slug === slug) ?? products[0];

  const [variant, setVariant] = useState(product.variants?.[0]?.id);
  const [image, setImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useSaved<CartLine[]>("mora-cart", []);
  const [wish, setWish] = useSaved<string[]>("mora-wishlist", []);

  const selected = product.variants?.find((v) => v.id === variant);
  const images = selected?.images ?? product.images;
  const stock = selected?.stock ?? product.stock;

  const add = (goCheckout = false) => {
    if (stock < qty) return;

    const existing = cart.find(
      (x) => x.productId === product.id && x.variantId === variant,
    );

    setCart(
      existing
        ? cart.map((x) =>
            x === existing
              ? { ...x, quantity: Math.min(stock, x.quantity + qty) }
              : x,
          )
        : [
            ...cart,
            { productId: product.id, quantity: qty, variantId: variant },
          ],
    );

    if (goCheckout) window.location.href = "/cart";
  };

  return (
    <main className="mx-auto max-w-[1450px] px-5 pb-20 sm:px-10 lg:px-16">
      <div className="flex flex-wrap items-center gap-2 py-6 text-[10px] text-[#9a9188]">
        <Link href="/" className="hover:text-[#9a7967]">الرئيسية</Link>
        <span>/</span>
        <Link href={`/${product.category}`} className="hover:text-[#9a7967]">
          {categoryLabels[product.category]}
        </Link>
        <span>/</span>
        <span className="text-[#514b45]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-9 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="aspect-[4/5] overflow-hidden bg-[#f1eee9]">
            <img
              className="h-full w-full object-cover"
              src={images[image] ?? images[0]}
              alt={product.name}
            />
          </div>

          <div className="mt-3 grid grid-cols-4 gap-3">
            {images.map((src, i) => (
              <button
                key={src + i}
                className={`aspect-square overflow-hidden border-2 bg-[#f1eee9] transition ${
                  image === i ? "border-[#9a7967]" : "border-transparent"
                }`}
                onClick={() => setImage(i)}
                aria-label={`عرض الصورة ${i + 1}`}
              >
                <img className="h-full w-full object-cover" src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="py-3 lg:py-10">
          <span className="text-[10px] tracking-[2px] text-[#9a7967]">
            {categoryLabels[product.category]} / MORA EDITION
          </span>

          <h1 className="mt-4 text-[27px] font-medium text-[#292521] sm:text-[36px]">
            {product.name}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <strong className="text-[17px] text-[#292521]">{money(product.price)}</strong>
            {product.oldPrice && (
              <del className="text-[13px] text-[#a49a90]">{money(product.oldPrice)}</del>
            )}
          </div>

          <p className="mt-6 border-b border-[#eee8e1] pb-7 text-[12px] leading-8 text-[#81776f]">
            {product.description}
          </p>

          {product.variants && (
            <div className="border-b border-[#eee8e1] py-6">
              <span className="text-[12px] text-[#514b45]">
                اللون: {selected?.name}
              </span>

              <div className="mt-4 flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    title={v.name}
                    aria-label={v.name}
                    aria-pressed={variant === v.id}
                    onClick={() => {
                      setVariant(v.id);
                      setImage(0);
                    }}
                    className={`flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-[10px] transition ${
                      variant === v.id
                        ? "border-[#9a7967] bg-[#f3eee9] text-[#514b45]"
                        : "border-[#e5ddd5] bg-white text-[#81776f]"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className={`mt-6 text-[11px] ${stock > 0 ? "text-[#72836a]" : "text-[#b64b43]"}`}>
            {stock > 0 ? `متوفر — ${stock} قطع` : "نفد المخزون حالياً"}
          </p>

          <div className="mt-5 flex gap-3">
            <div className="flex h-12 shrink-0 items-center border border-[#e5ddd5]">
              <button
                className="flex h-11 w-10 items-center justify-center text-[#514b45]"
                aria-label="تقليل الكمية"
                onClick={() => setQty(Math.max(1, qty - 1))}
              >
                <Minus size={14} />
              </button>
              <span className="min-w-6 text-center text-[12px]">{qty}</span>
              <button
                className="flex h-11 w-10 items-center justify-center text-[#514b45]"
                aria-label="زيادة الكمية"
                onClick={() => setQty(Math.min(stock, qty + 1))}
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              className="flex min-h-12 flex-1 items-center justify-center gap-3 bg-[#292521] px-4 text-[11px] text-white transition hover:bg-[#9a7967] disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!stock}
              onClick={() => add()}
            >
              {stock ? "أضيفي إلى حقيبة التسوق" : "غير متوفر حالياً"}
              <ShoppingBag size={17} />
            </button>

            <button
              className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#e5ddd5] text-[#9a7967] transition hover:bg-[#f3eee9]"
              aria-label="إضافة للمفضلة"
              onClick={() =>
                setWish(
                  wish.includes(product.id)
                    ? wish.filter((id) => id !== product.id)
                    : [...wish, product.id],
                )
              }
            >
              <Heart fill={wish.includes(product.id) ? "currentColor" : "none"} />
            </button>
          </div>

          <button
            className="mt-3 flex min-h-12 w-full items-center justify-center gap-3 border border-[#292521] text-[11px] text-[#292521] transition hover:bg-[#292521] hover:text-white disabled:opacity-40"
            disabled={!stock}
            onClick={() => add(true)}
          >
            اشتري الآن <ArrowLeft size={16} />
          </button>

          <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#eee8e1] py-5 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-[10px] text-[#81776f]">
              <Check size={15} className="text-[#9a7967]" />
              الدفع عند الاستلام
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#81776f]">
              <Check size={15} className="text-[#9a7967]" />
              توصيل داخل مصر
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[#81776f]">
              <Check size={15} className="text-[#9a7967]" />
              مساعدة عبر واتساب
            </div>
          </div>

          <details className="border-b border-[#eee8e1] py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[12px] text-[#514b45]">
              تفاصيل المنتج <Plus size={15} />
            </summary>
            <p className="mt-4 text-[11px] leading-8 text-[#81776f]">
              اختيرت هذه القطعة بعناية لتجمع بين الخامة الجميلة والتصميم العملي.
              تواصلي معنا عبر واتساب للاستفسار عن التوصيل.
            </p>
          </details>
        </div>
      </div>

      <section className="pt-20">
        <div className="mb-8">
          <span className="text-[10px] tracking-[2px] text-[#9a7967]">قد يعجبك أيضاً</span>
          <h2 className="mt-2 text-[25px] font-medium text-[#292521]">اختيارات مشابهة</h2>
        </div>
        <ProductGrid
          items={products
            .filter((p) => p.id !== product.id && p.category === product.category)
            .slice(0, 3)}
        />
      </section>
    </main>
  );
}

/* =========================================
   PAGE INTRO
========================================= */

function PageIntro({ pageKey }: { pageKey: string }) {
  const data = byKey[pageKey] ?? byKey.shop;

  return (
    <section className="border-b border-[#eee8e1] py-12 text-center sm:py-16">
      <span className="text-[10px] tracking-[2px] text-[#9a7967]">{data.eyebrow}</span>
      <h1 className="mt-4 text-[29px] font-medium text-[#292521] sm:text-[38px]">{data.title}</h1>
      <p className="mx-auto mt-3 max-w-[500px] text-[12px] leading-7 text-[#8d8278]">{data.description}</p>
    </section>
  );
}

/* =========================================
   CART
========================================= */

function CartPage() {
  const [cart, setCart] = useSaved<CartLine[]>("mora-cart", []);

  const lines = cart
    .map((line) => ({
      line,
      product: products.find((p) => p.id === line.productId),
    }))
    .filter((x) => x.product);

  const subtotal = lines.reduce(
    (sum, x) => sum + (x.product?.price ?? 0) * x.line.quantity,
    0,
  );

  return (
    <main className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-10 lg:px-16">
      <PageIntro pageKey="cart" />

      {lines.length ? (
        <div className="grid gap-8 pt-10 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col">
            {lines.map(
              ({ line, product }) =>
                product && (
                  <article
                    className="flex gap-4 border-b border-[#eee8e1] py-5 sm:gap-6"
                    key={product.id + line.variantId}
                  >
                    <Link href={`/product/${product.slug}`} className="h-32 w-28 shrink-0 overflow-hidden bg-[#f1eee9] sm:h-40 sm:w-32">
                      <img className="h-full w-full object-cover" src={product.images[0]} alt={product.name} />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                      <Link className="text-[12px] font-medium text-[#292521] hover:text-[#9a7967]" href={`/product/${product.slug}`}>
                        {product.name}
                      </Link>

                      <span className="text-[10px] text-[#a49a90]">
                        {line.variantId
                          ? product.variants?.find((v) => v.id === line.variantId)?.name
                          : ""}
                      </span>

                      <strong className="text-[12px] text-[#292521]">{money(product.price)}</strong>

                      <div className="mt-1 flex h-8 items-center border border-[#e5ddd5]">
                        <button
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="تقليل الكمية"
                          onClick={() =>
                            setCart(
                              cart.map((x) =>
                                x === line
                                  ? { ...x, quantity: Math.max(1, x.quantity - 1) }
                                  : x,
                              ),
                            )
                          }
                        >
                          <Minus size={12} />
                        </button>
                        <span className="min-w-7 text-center text-[11px]">{line.quantity}</span>
                        <button
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="زيادة الكمية"
                          onClick={() =>
                            setCart(
                              cart.map((x) =>
                                x === line
                                  ? { ...x, quantity: Math.min(product.stock, x.quantity + 1) }
                                  : x,
                              ),
                            )
                          }
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    <button
                      className="self-start text-[10px] text-[#a49a90] underline underline-offset-4 transition hover:text-[#9a7967]"
                      onClick={() => setCart(cart.filter((x) => x !== line))}
                    >
                      إزالة
                    </button>
                  </article>
                ),
            )}
          </div>

          <aside className="h-fit border border-[#e9e1d9] p-6 sm:p-8">
            <h2 className="mb-6 text-[17px] font-medium text-[#292521]">ملخص الطلب</h2>

            <div className="flex justify-between gap-3 py-3 text-[11px] text-[#81776f]">
              <span>المجموع الفرعي</span>
              <strong className="text-[#292521]">{money(subtotal)}</strong>
            </div>

            <div className="flex justify-between gap-3 border-b border-[#eee8e1] py-3 text-[11px] text-[#81776f]">
              <span>التوصيل</span>
              <span>يحدد عند التأكيد</span>
            </div>

            <div className="flex justify-between gap-3 py-5 text-[12px] font-semibold text-[#292521]">
              <span>الإجمالي</span>
              <strong>{money(subtotal)}</strong>
            </div>

            <Link
              className="flex min-h-12 items-center justify-center gap-3 bg-[#292521] px-5 text-[11px] text-white transition hover:bg-[#9a7967]"
              href="/checkout"
            >
              متابعة إلى الدفع <ArrowLeft size={16} />
            </Link>

            <p className="mt-4 text-center text-[10px] leading-6 text-[#a49a90]">
              الدفع عند الاستلام — توصيل داخل مصر
            </p>
          </aside>
        </div>
      ) : (
        <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
          <ShoppingBag size={35} className="text-[#b9a99b]" />
          <h2 className="mt-6 text-[18px] font-medium text-[#292521]">حقيبتك بانتظار اختياراتك</h2>
          <p className="mt-3 text-[11px] text-[#92877d]">أضيفي القطع التي تحبينها لتظهر هنا.</p>
          <Link className="mt-7 flex min-h-11 items-center gap-3 bg-[#292521] px-6 text-[11px] text-white" href="/shop">
            ابدئي التسوق <ArrowLeft size={16} />
          </Link>
        </div>
      )}
    </main>
  );
}

/* =========================================
   WISHLIST
========================================= */

function WishlistPage() {
  const [wish, setWish] = useSaved<string[]>("mora-wishlist", []);
  const items = products.filter((p) => wish.includes(p.id));

  return (
    <main className="mx-auto max-w-[1500px] px-5 pb-20 sm:px-10 lg:px-16">
      <PageIntro pageKey="wishlist" />

      {items.length ? (
        <>
          <div className="flex items-center justify-between py-7">
            <span className="text-[11px] text-[#81776f]">{items.length} قطع في قائمتك</span>
            <button className="text-[11px] text-[#9a7967] underline underline-offset-4" onClick={() => setWish([])}>
              مسح القائمة
            </button>
          </div>
          <ProductGrid items={items} />
        </>
      ) : (
        <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
          <Heart size={35} className="text-[#b9a99b]" />
          <h2 className="mt-6 text-[18px] font-medium text-[#292521]">لم تحفظي أي قطعة بعد</h2>
          <p className="mt-3 text-[11px] text-[#92877d]">احتفظي بمفضلاتك لتعودي إليها بسهولة.</p>
          <Link className="mt-7 flex min-h-11 items-center gap-3 bg-[#292521] px-6 text-[11px] text-white" href="/shop">
            اكتشفي المجموعة <ArrowLeft size={16} />
          </Link>
        </div>
      )}
    </main>
  );
}

/* =========================================
   CHECKOUT
========================================= */

function CheckoutPage() {
  const [cart] = useSaved<CartLine[]>("mora-cart", []);
  const [done, setDone] = useState(false);

  const total = cart.reduce(
    (sum, line) =>
      sum +
      (products.find((p) => p.id === line.productId)?.price ?? 0) *
        line.quantity,
    0,
  );

  return (
    <main className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-10 lg:px-16">
      <PageIntro pageKey="cart" />

      <div className="grid gap-8 pt-10 lg:grid-cols-[1fr_380px]">
        <form
          className="border border-[#eee8e1] p-5 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (done) return;
            setDone(true);
          }}
        >
          <h2 className="mb-7 text-[17px] font-medium text-[#292521]">بيانات التوصيل</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              الاسم بالكامل
              <input required name="name" autoComplete="name" className="min-h-11 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              رقم الهاتف
              <input required name="phone" inputMode="tel" pattern="[0-9+٠-٩\\s-]{8,}" autoComplete="tel" className="min-h-11 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              المحافظة
              <select required defaultValue="" className="min-h-11 border border-[#e5ddd5] bg-white px-3 text-[12px] outline-none focus:border-[#9a7967]">
                <option value="" disabled>اختاري المحافظة</option>
                <option>الجيزة</option>
                <option>القاهرة</option>
                <option>الإسكندرية</option>
                <option>محافظة أخرى</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              المدينة أو المنطقة
              <input required name="city" className="min-h-11 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45] sm:col-span-2">
              العنوان بالتفصيل
              <textarea required name="address" rows={3} className="resize-y border border-[#e5ddd5] px-3 py-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45] sm:col-span-2">
              ملاحظات إضافية <span className="text-[#a49a90]">(اختياري)</span>
              <textarea name="notes" rows={2} className="resize-y border border-[#e5ddd5] px-3 py-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>
          </div>

          <h2 className="mb-5 mt-9 text-[16px] font-medium text-[#292521]">طريقة الدفع</h2>

          <div className="mb-7 flex items-center justify-between border border-[#e5ddd5] p-4">
            <div className="flex items-center gap-3">
              <span className="h-4 w-4 rounded-full border-[5px] border-[#9a7967]" />
              <div>
                <strong className="block text-[11px] text-[#292521]">الدفع عند الاستلام</strong>
                <small className="mt-1 block text-[10px] text-[#a49a90]">ادفعي نقداً عند وصول طلبك.</small>
              </div>
            </div>
            <span className="text-[10px] tracking-[1px] text-[#9a7967]">COD</span>
          </div>

          <button
            disabled={done || !cart.length}
            className="flex min-h-12 w-full items-center justify-center gap-3 bg-[#292521] px-5 text-[11px] text-white transition hover:bg-[#9a7967] disabled:opacity-40"
            type="submit"
          >
            {done ? "تم التحقق من البيانات" : "تأكيد الطلب"}
            <ArrowLeft size={16} />
          </button>

          {done && (
            <p className="mt-4 text-[11px] leading-7 text-[#72836a]">
              تم التحقق من بيانات النموذج فقط. لم يُحفظ طلب أو يُخصم مبلغ.{" "}
              <Link className="underline" href="/order-success">شاهدي نموذج صفحة تأكيد الطلب</Link>
            </p>
          )}
        </form>

        <aside className="h-fit border border-[#e9e1d9] p-6 sm:p-8">
          <h2 className="mb-6 text-[17px] font-medium text-[#292521]">ملخص طلبك</h2>

          {cart.map((line) => {
            const p = products.find((x) => x.id === line.productId);

            return p ? (
              <div key={p.id} className="flex justify-between gap-3 border-b border-[#eee8e1] py-3 text-[10px] text-[#81776f]">
                <span>{p.name} × {line.quantity}</span>
                <strong className="shrink-0 text-[#292521]">{money(p.price * line.quantity)}</strong>
              </div>
            ) : null;
          })}

          <div className="flex justify-between gap-3 py-5 text-[12px] font-semibold text-[#292521]">
            <span>المجموع قبل التوصيل</span>
            <strong>{money(total)}</strong>
          </div>

          <p className="text-[10px] leading-7 text-[#a49a90]">
            الدفع عند الاستلام · رسوم التوصيل تحدد حسب المحافظة بعد ربط خدمة الطلبات.
          </p>
        </aside>
      </div>
    </main>
  );
}

/* =========================================
   INFORMATION PAGES
========================================= */

function InformationPage({ pageKey }: { pageKey: string }) {
  const data = byKey[pageKey] ?? byKey.about;
  const [sent, setSent] = useState(false);

  if (pageKey === "contact") {
    return (
      <main className="mx-auto max-w-[1300px] px-5 pb-20 sm:px-10 lg:px-16">
        <PageIntro pageKey="contact" />

        <div className="grid gap-10 pt-10 lg:grid-cols-2 lg:gap-16">
          <section className="flex flex-col items-start gap-5">
            <span className="text-[10px] tracking-[2px] text-[#9a7967]">تفضلي بزيارتنا أو اتصلي بنا</span>
            <a href="tel:01113003430" className="text-[25px] text-[#292521] sm:text-[32px]" dir="ltr">
              01113003430
            </a>
            <p className="text-[12px] leading-8 text-[#81776f]">
              شارع أسواق الطيب 24، الحي الثاني، محافظة الجيزة، مصر.
            </p>
            <a className="flex min-h-12 items-center gap-3 bg-[#292521] px-6 text-[11px] text-white transition hover:bg-[#9a7967]" target="_blank" rel="noreferrer" href="https://wa.me/201113003430">
              تواصلي عبر واتساب <ArrowLeft size={16} />
            </a>
            <a className="flex items-center gap-2 text-[11px] text-[#9a7967]" target="_blank" rel="noreferrer" href="https://maps.google.com/?q=%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A3%D8%B3%D9%88%D8%A7%D9%82+%D8%A7%D9%84%D8%B7%D9%8A%D8%A8+24+%D8%A7%D9%84%D8%AC%D9%8A%D8%B2%D8%A9">
              شاهدي الموقع على الخريطة <ArrowUpLeft size={15} />
            </a>
          </section>

          <form
            className="flex flex-col gap-5 border border-[#eee8e1] p-6 sm:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h2 className="text-[17px] font-medium text-[#292521]">أرسلي لنا رسالة</h2>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              الاسم
              <input required className="min-h-11 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              رقم الهاتف
              <input required inputMode="tel" className="min-h-11 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
              رسالتك
              <textarea rows={4} required className="resize-y border border-[#e5ddd5] px-3 py-3 text-[12px] outline-none focus:border-[#9a7967]" />
            </label>

            <button className="flex min-h-12 items-center justify-center gap-3 bg-[#292521] text-[11px] text-white transition hover:bg-[#9a7967]" type="submit">
              {sent ? "شكراً لتواصلك" : "إرسال الرسالة"}
              <ArrowLeft size={16} />
            </button>

            {sent && (
              <p className="text-[11px] text-[#72836a]">
                واجهة تجريبية: لم يتم إرسال رسالتك إلى خادم.
              </p>
            )}
          </form>
        </div>
      </main>
    );
  }

  if (pageKey === "track-order") {
    return (
      <main className="mx-auto max-w-[900px] px-5 pb-20 sm:px-10">
        <PageIntro pageKey={pageKey} />

        <form
          className="mx-auto mt-10 flex max-w-[550px] flex-col gap-5 border border-[#eee8e1] p-6 sm:p-9"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
            رقم الطلب
            <input required placeholder="مثال: MR-2026-0001" className="min-h-12 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
          </label>

          <label className="flex flex-col gap-2 text-[11px] text-[#514b45]">
            رقم الهاتف
            <input required inputMode="tel" placeholder="رقم الهاتف المستخدم للطلب" className="min-h-12 border border-[#e5ddd5] px-3 text-[12px] outline-none focus:border-[#9a7967]" />
          </label>

          <button className="flex min-h-12 items-center justify-center gap-3 bg-[#292521] text-[11px] text-white transition hover:bg-[#9a7967]">
            تتبعي الطلب <ArrowLeft size={16} />
          </button>

          {sent && (
            <section className="border-t border-[#eee8e1] pt-6" aria-live="polite">
              <p className="text-[11px] leading-7 text-[#9a7967]">
                هذه مراحل توضيحية وليست حالة طلب حقيقية. اربطي المتجر بنظام الطلبات لعرض التحديثات المباشرة.
              </p>

              <ol className="mt-5 flex flex-col gap-5">
                {[
                  "تم استلام الطلب",
                  "تم تأكيد الطلب",
                  "قيد التجهيز",
                  "تم الشحن",
                  "تم التسليم",
                ].map((step, index) => (
                  <li className="flex items-center gap-4" key={step}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] ${index === 0 ? "bg-[#9a7967] text-white" : "bg-[#f1ece6] text-[#9a7967]"}`}>
                      {index + 1}
                    </span>
                    <div>
                      <strong className="block text-[11px] text-[#514b45]">{step}</strong>
                      <small className="mt-1 block text-[10px] text-[#a49a90]">
                        {index === 0 ? "مرحلة توضيحية" : "تظهر بعد ربط نظام الطلبات"}
                      </small>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-[#eee8e1] pt-5 text-[10px] text-[#81776f]">
                <span>حالات بديلة:</span>
                <strong>ملغي</strong>
                <strong>تم الإرجاع</strong>
              </div>
            </section>
          )}
        </form>
      </main>
    );
  }

  if (pageKey === "order-success") {
    return (
      <main className="mx-auto max-w-[800px] px-5 pb-20 text-center sm:px-10">
        <div className="mx-auto mt-14 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf1e9] text-[#72836a]">
          <Check size={30} />
        </div>

        <PageIntro pageKey={pageKey} />

        <p className="mt-6 text-[11px] text-[#9a7967]">
          معرّف توضيحي: MR-DEMO-2026 · معاينة فقط
        </p>

        <section className="mt-8 border border-[#eee8e1] p-6 text-right sm:p-8" aria-label="ملخص طلب توضيحي">
          <h2 className="mb-5 text-[16px] font-medium text-[#292521]">ملخص الطلب</h2>

          {[products[0], products[4]].map((product) => (
            <div className="flex justify-between gap-3 border-b border-[#eee8e1] py-4 text-[11px] text-[#81776f]" key={product.id}>
              <span>{product.name} × 1</span>
              <strong className="text-[#292521]">{money(product.price)}</strong>
            </div>
          ))}

          <div className="flex justify-between gap-3 py-5 text-[12px] font-semibold text-[#292521]">
            <span>المجموع قبل التوصيل</span>
            <strong>{money(products[0].price + products[4].price)}</strong>
          </div>

          <div className="border-t border-[#eee8e1] pt-5">
            <span className="block text-[10px] text-[#9a7967]">بيانات العميل</span>
            <strong className="mt-2 block text-[11px] text-[#514b45]">تُعرض هنا بعد ربط قاعدة بيانات الطلبات</strong>
          </div>

          <p className="mt-5 text-[11px] text-[#81776f]">طريقة الدفع: الدفع عند الاستلام</p>
        </section>

        <p className="mt-6 text-[11px] leading-7 text-[#81776f]">
          هذه معاينة للواجهة فقط؛ لم يُنشأ طلب حقيقي أو تُحفظ بيانات شخصية.
          اربطي المتجر بخدمة الطلبات لتفعيل التأكيد والتتبع.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className="flex min-h-11 items-center gap-3 bg-[#292521] px-6 text-[11px] text-white" href="/track-order">
            تتبعي طلبك <ArrowLeft size={16} />
          </Link>
          <Link className="flex min-h-11 items-center border border-[#292521] px-6 text-[11px] text-[#292521]" href="/shop">
            مواصلة التسوق
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f1eee9]">
        <img className="h-full w-full object-cover" src="/mora-editorial.png" alt="حملة أزياء MORA" />
        <span className="absolute bottom-6 left-6 text-[10px] tracking-[2px] text-white">YOUR STYLE. YOUR MOMENT.</span>
      </div>

      <section className="flex flex-col items-start justify-center">
        <span className="text-[10px] tracking-[2px] text-[#9a7967]">حكاية MORA</span>
        <h1 className="mt-5 text-[32px] font-medium leading-[1.6] text-[#292521] sm:text-[42px]">{data.title}</h1>
        <p className="mt-5 text-[13px] leading-9 text-[#81776f]">{data.description}</p>
        <p className="mt-4 text-[13px] leading-9 text-[#81776f]">
          نؤمن أن القطعة الجميلة هي تلك التي تشبهك؛ أنيقة، عملية، وتجد مكانها في يومك بسهولة.
        </p>
        <Link className="mt-8 flex min-h-12 items-center gap-3 bg-[#292521] px-6 text-[11px] text-white transition hover:bg-[#9a7967]" href="/shop">
          اكتشفي اختياراتنا <ArrowLeft size={16} />
        </Link>
      </section>
    </main>
  );
}




function StoreLocation() {
  const mapUrl =
    "https://www.google.com/maps?q=29.952070485013405,30.960877742832103";

  return (
    <section
      dir="rtl"
      className="bg-[#fffdfa] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-12">
          <span className="text-[10px] font-medium tracking-[0.3em] text-[#9a7967]">
            VISIT MORA
          </span>

          <h2 className="mt-3 text-2xl font-medium tracking-tight text-[#241710] sm:text-4xl">
            زورينا في متجرنا
          </h2>

          <p className="mt-3 text-xs leading-6 text-[#92877d] sm:text-sm">
            يسعدنا استقبالكم واكتشاف تشكيلتنا عن قرب
          </p>
        </div>

        {/* Location Card */}
        <div className="grid overflow-hidden border border-[#eee8e1] bg-white lg:grid-cols-[0.85fr_1.5fr]">
          {/* Store Information */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <span className="text-[10px] font-medium tracking-[0.2em] text-[#9a7967]">
              OUR LOCATION
            </span>

            <h3 className="mt-4 text-2xl font-medium text-[#241710]">
              MORA Store
            </h3>

            <div className="mt-8 space-y-7">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#f7f3ef] text-[#9a7967]">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>

                <div className="min-w-0 pt-1">
                  <p className="text-xs font-medium text-[#292521]">
                    عنوان المتجر
                  </p>

                  <p className="mt-2 text-xs leading-7 text-[#92877d]">
                    شارع أسواق الطيب 24، الحي الثاني،
                    محافظة الجيزة 3232510
                  </p>
                </div>
              </div>

              {/* Phone */}
             
            </div>

            {/* Directions Button */}
          
          </div>

          {/* Google Map */}
          <div className="relative min-h-[300px] overflow-hidden bg-[#f1eee9] sm:min-h-[420px] lg:min-h-[500px]">
            <iframe
              title="موقع متجر MORA على خرائط Google"
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13826.200441947327!2d30.951893164301133!3d29.963616662980762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14585708f7d4ee7b%3A0x5b14c5436bfbe5d3!2sMORA!5e0!3m2!1sar!2seg!4v1796338351622!5m2!1sar!2seg"
              width="100%"
              height="100%"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}


/* =========================================
   STOREFRONT
========================================= */

export function StorefrontPage({
  pageKey,
  slug,
}: {
  pageKey: string;
  slug?: string;
}) {
  return (
    <CartProvider>
            

      <WishlistProvider>
        <StorefrontContent pageKey={pageKey} slug={slug} />
           

      </WishlistProvider>
    </CartProvider>
  );
}

function StorefrontContent({
  pageKey,
  slug,
}: {
  pageKey: string;
  slug?: string;
}) {
 
return (
  <>
    <Header />

    {pageKey === "home" ? (
      <main>
        <Home />
       
      </main>
    ) : [
        "shop",
        "bags",
        "shoes",
        "new-arrivals",
        "best-sellers",
        "offers",
      ].includes(pageKey) ? (
      <Listing pageKey={pageKey} />
    ) : pageKey === "product" ? (
      <ProductDetail slug={slug} />
    ) : pageKey === "cart" ? (
      <CartPage />
    ) : pageKey === "wishlist" ? (
      <WishlistPage />
    ) : pageKey === "checkout" ? (
      <CheckoutPage />
    ) : (
      <InformationPage pageKey={pageKey} />
    )}
   <StoreLocation />

    <Footer />
    <MobileDock />
  </>
);

}

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.categories": "Categories",
      "nav.skincare": "Skincare",
      "nav.makeup": "Makeup",
      "nav.haircare": "Haircare",
      "nav.perfumes": "Perfumes",
      "nav.cart": "Cart",
      "nav.wishlist": "Wishlist",
      "nav.account": "Account",
      "nav.login": "Login",
      "nav.register": "Register",
      "nav.logout": "Logout",
      "nav.search": "Search products...",
      
      // Home Page
      "home.hero.title": "Helvya",
      "home.hero.subtitle": "Premium cosmetics for the modern woman",
      "home.hero.cta": "Shop Now",
      "home.featured.title": "Featured Categories",
      "home.trending.title": "Trending Products",
      
      // Products
      "product.addToCart": "Add to Cart",
      "product.addToWishlist": "Add to Wishlist",
      "product.removeFromWishlist": "Remove from Wishlist",
      "product.quickView": "Quick View",
      "product.outOfStock": "Out of Stock",
      "product.sale": "Sale",
      "product.new": "New",
      "product.price": "EGP",
      "product.originalPrice": "Original Price",
      "product.salePrice": "Sale Price",
      
      // Cart
      "cart.title": "Shopping Cart",
      "cart.empty": "Your cart is empty",
      "cart.continueShopping": "Continue Shopping",
      "cart.subtotal": "Subtotal",
      "cart.shipping": "Shipping",
      "cart.total": "Total",
      "cart.checkout": "Proceed to Checkout",
      "cart.remove": "Remove",
      "cart.quantity": "Quantity",
      
      // Checkout
      "checkout.title": "Checkout",
      "checkout.billing": "Billing Information",
      "checkout.shipping": "Shipping Information",
      "checkout.payment": "Payment Method",
      "checkout.review": "Review Order",
      "checkout.placeOrder": "Place Order",
      "checkout.promoCode": "Promo Code",
      "checkout.applyPromo": "Apply",
      
      // Forms
      "form.firstName": "First Name",
      "form.lastName": "Last Name",
      "form.email": "Email",
      "form.password": "Password",
      "form.confirmPassword": "Confirm Password",
      "form.phone": "Phone Number",
      "form.address": "Address",
      "form.city": "City",
      "form.country": "Country",
      "form.zipCode": "ZIP Code",
      
      // Messages
      "message.addedToCart": "Product added to cart",
      "message.addedToWishlist": "Product added to wishlist",
      "message.removedFromWishlist": "Product removed from wishlist",
      "message.loginSuccess": "Login successful",
      "message.registerSuccess": "Registration successful",
      "message.error": "Something went wrong",
      
      // Footer
      "footer.about": "About Us",
      "footer.contact": "Contact",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.social": "Follow Us",
      "footer.copyright": " 2024 Luxe Beauty. All rights reserved.",
      
      // Sale Bar
      "saleBar.flashSale": "Flash Sale: Up to 40% OFF – Limited Time!",
      "saleBar.freeShipping": "Free Shipping on Orders Over 500 EGP",
      "saleBar.newArrivals": "New Arrivals: Exclusive Luxury Collection",
      "saleBar.buyTwoGetOne": "Buy 2 Get 1 Free on Selected Items",
      "saleBar.memberDiscount": "Members Get Extra 10% OFF Everything",
      
      // Discount Bar
      "discountBar.buyTwoGetOne": "Buy 2 Get 1 Free – Limited Offer!",
      "discountBar.extraDiscount": "Extra 15% OFF with Code: BEAUTY15",
      "discountBar.limitedTime": "Limited Time: Free Gift with Purchase",
      "discountBar.freeShipping": "Free Shipping on Orders Over 500 EGP",
      "discountBar.memberBonus": "Members Get Extra 10% OFF Everything",
      
      // Hero Slider
      "hero.slide1.title": "Luxury Beauty Collection",
      "hero.slide1.subtitle": "Discover premium cosmetics that enhance your natural beauty",
      "hero.slide1.button": "Shop Now",
      "hero.slide2.title": "Skincare Essentials",
      "hero.slide2.subtitle": "Nourish your skin with our premium skincare range",
      "hero.slide2.button": "Explore Skincare",
      "hero.slide3.title": "New Arrivals",
      "hero.slide3.subtitle": "Be the first to try our latest beauty innovations",
      "hero.slide3.button": "View New",
      "hero.slide4.title": "Special Offers",
      "hero.slide4.subtitle": "Up to 40% off on selected premium products",
      "hero.slide4.button": "Shop Sale",
      footer: {
        brand: 'Luxe Beauty',
        description: 'Your premier destination for luxury cosmetics and beauty products.',
        quickLinks: 'Quick Links',
        customerService: 'Customer Service',
        contact: 'Contact Us',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        followUs: 'Follow Us',
        copyright: ' 2024 Luxe Beauty. All rights reserved.'
      },
      saleBar: {
        flashSale: 'Flash Sale: Up to 40% OFF – Limited Time!',
        freeShipping: 'Free Shipping on Orders Over 500 EGP',
        newArrivals: 'New Arrivals: Exclusive Luxury Collection',
        buyTwoGetOne: 'Buy 2 Get 1 Free on Selected Items',
        memberDiscount: 'Members Get Extra 10% OFF Everything'
      }
    }
  },
  ar: {
    translation: {
      // Navigation
      "nav.home": "الرئيسية",
      "nav.categories": "الفئات",
      "nav.skincare": "العناية بالبشرة",
      "nav.makeup": "المكياج",
      "nav.haircare": "العناية بالشعر",
      "nav.perfumes": "العطور",
      "nav.cart": "السلة",
      "nav.wishlist": "المفضلة",
      "nav.account": "الحساب",
      "nav.login": "تسجيل الدخول",
      "nav.register": "إنشاء حساب",
      "nav.logout": "تسجيل الخروج",
      "nav.search": "البحث عن المنتجات...",
      
      // Home Page
      "home.hero.title": "هيلفيا",
      "home.hero.subtitle": "مستحضرات تجميل فاخرة للمرأة العصرية",
      "home.hero.cta": "تسوقي الآن",
      "home.featured.title": "الفئات المميزة",
      "home.trending.title": "المنتجات الرائجة",
      
      // Products
      "product.addToCart": "أضف للسلة",
      "product.addToWishlist": "أضف للمفضلة",
      "product.removeFromWishlist": "إزالة من المفضلة",
      "product.quickView": "عرض سريع",
      "product.outOfStock": "نفد من المخزون",
      "product.sale": "تخفيض",
      "product.new": "جديد",
      "product.price": "جنيه",
      "product.originalPrice": "السعر الأصلي",
      "product.salePrice": "سعر التخفيض",
      
      // Cart
      "cart.title": "سلة التسوق",
      "cart.empty": "سلتك فارغة",
      "cart.continueShopping": "متابعة التسوق",
      "cart.subtotal": "المجموع الفرعي",
      "cart.shipping": "الشحن",
      "cart.total": "المجموع",
      "cart.checkout": "إتمام الطلب",
      "cart.remove": "إزالة",
      "cart.quantity": "الكمية",
      
      // Checkout
      "checkout.title": "إتمام الطلب",
      "checkout.billing": "معلومات الفواتير",
      "checkout.shipping": "معلومات الشحن",
      "checkout.payment": "طريقة الدفع",
      "checkout.review": "مراجعة الطلب",
      "checkout.placeOrder": "تأكيد الطلب",
      "checkout.promoCode": "كود الخصم",
      "checkout.applyPromo": "تطبيق",
      
      // Forms
      "form.firstName": "الاسم الأول",
      "form.lastName": "اسم العائلة",
      "form.email": "البريد الإلكتروني",
      "form.password": "كلمة المرور",
      "form.confirmPassword": "تأكيد كلمة المرور",
      "form.phone": "رقم الهاتف",
      "form.address": "العنوان",
      "form.city": "المدينة",
      "form.country": "البلد",
      "form.zipCode": "الرمز البريدي",
      
      // Messages
      "message.addedToCart": "تم إضافة المنتج للسلة",
      "message.addedToWishlist": "تم إضافة المنتج للمفضلة",
      "message.removedFromWishlist": "تم إزالة المنتج من المفضلة",
      "message.loginSuccess": "تم تسجيل الدخول بنجاح",
      "message.registerSuccess": "تم إنشاء الحساب بنجاح",
      "message.error": "حدث خطأ ما",
      
      // Footer
      "footer.about": "من نحن",
      "footer.contact": "اتصل بنا",
      "footer.privacy": "سياسة الخصوصية",
      "footer.terms": "شروط الخدمة",
      "footer.social": "تابعينا",
      "footer.copyright": "© 2024 لوكس بيوتي. جميع الحقوق محفوظة.",
      
      // Sale Bar Arabic
      "saleBar.flashSale": "تخفيضات البرق: خصم يصل إلى 40% - لفترة محدودة!",
      "saleBar.freeShipping": "شحن مجاني للطلبات فوق 500 جنيه مصري",
      "saleBar.newArrivals": "وصل حديثاً: مجموعة فاخرة حصرية",
      "saleBar.buyTwoGetOne": "اشتري 2 واحصل على 1 مجاناً على المنتجات المختارة",
      "saleBar.memberDiscount": "الأعضاء يحصلون على خصم إضافي 10% على كل شيء",
      
      // Hero Slider Arabic
      "hero.slide1.title": "مجموعة الجمال الفاخرة",
      "hero.slide1.subtitle": "اكتشفي مستحضرات التجميل الفاخرة التي تبرز جمالك الطبيعي",
      "hero.slide1.button": "تسوقي الآن",
      "hero.slide2.title": "أساسيات العناية بالبشرة",
      "hero.slide2.subtitle": "اعتنيببشرتك مع مجموعتنا الفاخرة للعناية بالبشرة",
      "hero.slide2.button": "استكشفي العناية بالبشرة",
      "hero.slide3.title": "وصل حديثاً",
      "hero.slide3.subtitle": "كوني أول من يجرب أحدث ابتكارات الجمال لدينا",
      "hero.slide3.button": "شاهدي الجديد",
      "hero.slide4.title": "عروض خاصة",
      "hero.slide4.subtitle": "خصم يصل إلى 40% على منتجات مختارة فاخرة",
      "hero.slide4.button": "تسوقي العروض"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

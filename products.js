// برای افزودن محصول، یک شیء جدید به انتهای آرایه اضافه کن.
const products = [
  {
    "brand": "رونیکس",
    "model": "8901K",
    "name": "مینی‌فرز شارژی براشلس ۲۰ ولت",
    "category": "ابزار برقی",
    "specs": "صفحه ۱۱۵ میلی‌متر",
    "source": "https://ronixtools.com/en/product/20v-brushless-mini-angle-grinder-kit-8901k/",
    "image": "https://ronixtools.com/img/media/products/8901k/original-638162806382623713.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8902",
    "name": "اره گردبر شارژی براشلس",
    "category": "ابزار برقی",
    "specs": "صفحه ۱۶۵ میلی‌متر",
    "source": "https://ronixtools.com/en/product/20v-brushless-circular-saw-8902/",
    "image": "https://ronixtools.com/img/media/products/8902/original-639291427742931981.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8990",
    "name": "باتری ۲۰ ولت ۲ آمپر",
    "category": "لوازم جانبی",
    "specs": "سری براشلس",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://slym.mv/cdn/shop/products/89903_1200x1200.png?v=1688055938"
  },
  {
    "brand": "رونیکس",
    "model": "8991",
    "name": "باتری ۲۰ ولت ۴ آمپر",
    "category": "لوازم جانبی",
    "specs": "سری براشلس",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8991/mapped-638120694481890898.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8992",
    "name": "شارژر سریع ۲۰ ولت",
    "category": "لوازم جانبی",
    "specs": "جریان ۲٫۲ آمپر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://store.zenix.lk/4873-thickbox_default/ronix-8992-fast-charger-20v-22a.jpg"
  },
  {
    "brand": "رونیکس",
    "model": "8993",
    "name": "شارژر سریع ۲۰ ولت",
    "category": "لوازم جانبی",
    "specs": "جریان ۴٫۵ آمپر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://slym.mv/cdn/shop/products/89932_580x.png?v=1632203240"
  },
  {
    "brand": "رونیکس",
    "model": "8994",
    "name": "شارژر دوگانه ۲۰ ولت",
    "category": "لوازم جانبی",
    "specs": "۲ خروجی ۲٫۲ آمپر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://image.made-in-china.com/202f0j00ryKisPZckDql/Ronix-8994-20V-4A-Two-in-One-Rechargeable-Lithium-Replacement-Cordless-Power-Tools-Fast-Charger-for-89-Series.jpg"
  },
  {
    "brand": "رونیکس",
    "model": "8900",
    "name": "دریل پیچ‌گوشتی چکشی شارژی براشلس",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت، گشتاور ۴۵ نیوتن‌متر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8900/original-638193067047227304.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8900K",
    "name": "کیت دریل چکشی شارژی براشلس",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت، گشتاور ۴۵ نیوتن‌متر",
    "source": "https://ronixtools.com/en/product/20v-brushless-impact-drill-kit-8900k/",
    "image": "https://ronixtools.com/img/media/products/8900k/original-638033442415855693.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8905K",
    "name": "کیت دریل چکشی شارژی براشلس",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت، گشتاور ۶۰ نیوتن‌متر",
    "source": "https://ronixtools.com/en/product/20v-brushless-drill-kit-8905k/",
    "image": "https://ronixtools.com/img/media/products/8905k/original-637633367015173876.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8907",
    "name": "بکس شارژی",
    "category": "ابزار برقی",
    "specs": "درایو ۱/۲ اینچ",
    "source": "https://ronixtools.com/en/product/20v-brusless-impact-wrench-8907/",
    "image": "https://ronixtools.com/img/media/products/8907/original-638090128869952853.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8910K",
    "name": "کیت بتن‌کن شارژی براشلس",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت، انرژی ضربه ۲٫۲ ژول",
    "source": "https://ronixtools.com/en/product/20v-brushless-rotry-hammer-kit-8910k/",
    "image": "https://ronixtools.com/img/media/products/8910k/original-638059353063599101.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8920",
    "name": "شمشادزن شارژی",
    "category": "باغبانی",
    "specs": "۲۰ ولت، تیغه ۵۱۰ میلی‌متر",
    "source": "https://ronixtools.com/en/product/20v-cordless-hedge-trimmer-8920/",
    "image": "https://ronixtools.com/img/media/products/8920/original-638120570801791529.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8921",
    "name": "علف‌زن شارژی",
    "category": "باغبانی",
    "specs": "۲۰ ولت، عرض برش ۳۰۰ میلی‌متر",
    "source": "https://ronixtools.com/en/product/20v-cordless-grass-trimmer-8921/",
    "image": "https://ronixtools.com/img/media/products/8921/original-638093666085232471.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8922",
    "name": "دمنده برگ شارژی",
    "category": "باغبانی",
    "specs": "۲۰ ولت",
    "source": "https://ronixtools.com/en/product/20v-cordless-leaf-blower-8922/",
    "image": "https://ronixtools.com/img/media/products/8922/original-637652558661994290.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2741",
    "name": "بتن‌کن",
    "category": "ابزار برقی",
    "specs": "۱۲۵۰ وات، مته‌گیر ۴۰ میلی‌متر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/2741/original-637483823465736151.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2742",
    "name": "بتن‌کن",
    "category": "ابزار برقی",
    "specs": "۱۳۵۰ وات، مته‌گیر ۴۰ میلی‌متر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/2742/original-637483823522520716.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2800",
    "name": "چکش تخریب",
    "category": "ابزار برقی",
    "specs": "۱۳۰۰ وات، وزن ۷٫۵ کیلوگرم",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/2800/original-638112782390827791.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2802",
    "name": "چکش تخریب",
    "category": "ابزار برقی",
    "specs": "۱۷۵۰ وات، وزن ۱۵٫۵ کیلوگرم",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://www.technolife.com/image/gallery-0-40891_e5654b22-1dc8-11ef-841f-9f7f9f3a37ea.png"
  },
  {
    "brand": "رونیکس",
    "model": "2712",
    "name": "بتن‌کن",
    "category": "ابزار برقی",
    "specs": "۷۲۰ وات، مته‌گیر ۲۶ میلی‌متر",
    "source": "https://ronixtools.com/en/product/26mm-rotary-hammer-2712/",
    "image": "https://ronixtools.com/img/media/products/2712/original-638106660426864460.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8604",
    "name": "پیستوله رنگ شارژی",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت",
    "source": "https://ronixtools.com/en/product/20v-cordless-spray-gun/",
    "image": "https://ronixtools.com/img/media/products/8604/original-638054239144592944.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8605",
    "name": "مینی کمپرسور شارژی",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8605/original-638283659761786770.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8607",
    "name": "نورافکن شارژی",
    "category": "روشنایی",
    "specs": "۲۰ ولت، ۲۰۰۰ لومن",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8607/original-638054196460092022.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8611",
    "name": "دمنده شارژی",
    "category": "باغبانی",
    "specs": "۲۰ ولت",
    "source": "https://ronixtools.com/en/product/20v-cordless-blower/",
    "image": "https://ronixtools.com/img/media/products/8611/original-638118068757098875.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8690",
    "name": "باتری ۲۰ ولت ۲ آمپر",
    "category": "لوازم جانبی",
    "specs": "سری ۸۶",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8690/original-639286905210332367.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8609",
    "name": "اره گردبر شارژی",
    "category": "ابزار برقی",
    "specs": "صفحه ۱۶۵ میلی‌متر",
    "source": "https://ronixtools.com/en/product/20v-cordless-circular-saw/",
    "image": "https://ronixtools.com/img/media/products/8609/original-638054223244000255.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8603",
    "name": "رنده شارژی",
    "category": "ابزار برقی",
    "specs": "۲۰ ولت",
    "source": "https://ronixtools.com/en/product/cordless-planer-20v/",
    "image": "https://ronixtools.com/img/media/products/8603/original-638282799397592001.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8641",
    "name": "جاروبرقی شارژی کامپکت",
    "category": "نظافت",
    "specs": "۲۰ لیتر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8641/original-638054263816909510.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8653",
    "name": "پیچ‌گوشتی ضربه‌ای شارژی براشلس",
    "category": "ابزار برقی",
    "specs": "گشتاور ۲۳۰ نیوتن‌متر",
    "source": "https://ronixtools.com/en/product/brushless-impact-screw-driver-230nm/",
    "image": "https://ronixtools.com/img/media/products/8653/original-638350481469828547.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8660",
    "name": "قیچی باغبانی شارژی براشلس",
    "category": "باغبانی",
    "specs": "ظرفیت برش ۳۲ میلی‌متر",
    "source": "https://ronixtools.com/en/product-series/",
    "image": "https://ronixtools.com/img/media/products/8660/original-638771995750677493.webp"
  },
  {
    "brand": "آروا",
    "model": "5308",
    "name": "دریل چکشی ۵۰۰ وات",
    "category": "ابزار برقی",
    "specs": "۵۰۰ وات",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-500-%D9%88%D8%A7%D8%AA-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-5308-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "3301",
    "name": "منگنه‌کوب بادی",
    "category": "ابزار بادی",
    "specs": "مدل 3301",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D9%85%D9%86%DA%AF%D9%86%D9%87-%DA%A9%D9%88%D8%A8-%D8%A8%D8%A7%D8%AF%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-3301-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4202",
    "name": "قیچی لوله‌بر",
    "category": "ابزار دستی",
    "specs": "مدل 4202",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D9%82%DB%8C%DA%86%DB%8C-%D9%84%D9%88%D9%84%D9%87-%D8%A8%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4202-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "2302",
    "name": "اتو لوله سبز",
    "category": "تأسیسات",
    "specs": "مدل 2302",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D8%A7%D8%AA%D9%88-%D9%84%D9%88%D9%84%D9%87-%D8%B3%D8%A8%D8%B2-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-2302-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "2301",
    "name": "اتو لوله سبز",
    "category": "تأسیسات",
    "specs": "مدل 2301",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D8%A7%D8%AA%D9%88-%D9%84%D9%88%D9%84%D9%87-%D8%B3%D8%A8%D8%B2-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-2301-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4231",
    "name": "چکش مهندسی ۵۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "وزن ۵۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-500-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4231-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4693",
    "name": "خط‌کش ۵۰ سانتی‌متری",
    "category": "اندازه‌گیری",
    "specs": "طول ۵۰ سانتی‌متر",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AE%D8%B7-%DA%A9%D8%B4-50-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4693-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4691",
    "name": "خط‌کش ۳۰ سانتی‌متری",
    "category": "اندازه‌گیری",
    "specs": "طول ۳۰ سانتی‌متر",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AE%D8%B7-%DA%A9%D8%B4-30-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4691-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4330",
    "name": "جک روغنی ۲ تن",
    "category": "تجهیزات خودرو",
    "specs": "ظرفیت ۲ تن",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AC%DA%A9-%D8%B1%D9%88%D8%BA%D9%86%DB%8C-2-%D8%AA%D9%86-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4330-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4236",
    "name": "چکش مهندسی ۲۰۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "وزن ۲ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-2000-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4236-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4708",
    "name": "جعبه ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4708",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4708-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4703",
    "name": "جعبه ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4703",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4703-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4702",
    "name": "جعبه ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4702",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4702-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4235",
    "name": "چکش مهندسی ۱۵۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "وزن ۱٫۵ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-1500-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4235-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "2117",
    "name": "اینورتر جوشکاری ۱۶۰ آمپر",
    "category": "جوشکاری",
    "specs": "۱۶۰ آمپر",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%A7%DB%8C%D9%86%D9%88%D8%B1%D8%AA%D8%B1-%D8%AC%D9%88%D8%B4%DA%A9%D8%A7%D8%B1%DB%8C-160-%D8%A2%D9%85%D9%BE%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-2117-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "2175",
    "name": "اینورتر جوشکاری ۲۰۰ آمپر",
    "category": "جوشکاری",
    "specs": "۲۰۰ آمپر",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%A7%DB%8C%D9%86%D9%88%D8%B1%D8%AA%D8%B1-%D8%AC%D9%88%D8%B4%DA%A9%D8%A7%D8%B1%DB%8C-200-%D8%A2%D9%85%D9%BE%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-2175-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "2103B",
    "name": "اینورتر جوشکاری ۲۰۰ آمپر",
    "category": "جوشکاری",
    "specs": "۲۰۰ آمپر",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%A7%DB%8C%D9%86%D9%88%D8%B1%D8%AA%D8%B1-%D8%AC%D9%88%D8%B4%DA%A9%D8%A7%D8%B1%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-2103B-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "5120",
    "name": "چسب حرارتی ۴۰ وات",
    "category": "ابزار برقی",
    "specs": "۴۰ وات",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%86%D8%B3%D8%A8-%D8%AD%D8%B1%D8%A7%D8%B1%D8%AA%DB%8C-40-%D9%88%D8%A7%D8%AA-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-5120-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4141",
    "name": "گازانبر ۱۰ اینچ",
    "category": "ابزار دستی",
    "specs": "۱۰ اینچ",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%AF%D8%A7%D8%B2-%D8%A7%D9%86%D8%A8%D8%B1-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4141-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4506",
    "name": "جلیقه ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4506",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AC%D9%84%DB%8C%D9%82%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4506-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4509",
    "name": "کوله‌پشتی ابزار و لپ‌تاپ",
    "category": "نگهداری ابزار",
    "specs": "مدل 4509",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%A9%D9%88%D9%84%D9%87-%D9%BE%D8%B4%D8%AA%DB%8C-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D9%88-%D9%84%D9%BE%D8%AA%D8%A7%D9%BE-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4509-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4508",
    "name": "کیف ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4508",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4508-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4507",
    "name": "کیف ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4507",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4507.webp"
  },
  {
    "brand": "آروا",
    "model": "4504",
    "name": "کیف ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4504",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4504-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4503",
    "name": "کیف ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4503",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://www.technolife.com/image/gallery-4-TLP-386508_f867e2e9-23d4-473c-bbad-595149b5bbe1.png"
  },
  {
    "brand": "آروا",
    "model": "4502",
    "name": "کیف ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4502",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-%DB%B4%DB%B5%DB%B02-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4500",
    "name": "کیف ابزار",
    "category": "نگهداری ابزار",
    "specs": "مدل 4500",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-%DB%B4%DB%B5%DB%B0%DB%B0-150x150.webp"
  },
  {
    "brand": "آروا",
    "model": "4349",
    "name": "جک سوسماری ۲٫۵ تن",
    "category": "تجهیزات خودرو",
    "specs": "ظرفیت ۲٫۵ تن",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%AC%DA%A9-%D8%B3%D9%88%D8%B3%D9%85%D8%A7%D8%B1%DB%8C-2.5-%D8%AA%D9%86-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4349.webp"
  },
  {
    "brand": "آروا",
    "model": "4813",
    "name": "قیچی شاخه‌زن",
    "category": "باغبانی",
    "specs": "مدل 4813",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D9%82%DB%8C%DA%86%DB%8C-%D8%B4%D8%A7%D8%AE%D9%87-%D8%B2%D9%86-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4813.webp"
  },
  {
    "brand": "آروا",
    "model": "4806",
    "name": "شمشادزن دستی",
    "category": "باغبانی",
    "specs": "مدل 4806",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D9%82%DB%8C%DA%86%DB%8C-%D8%B4%D8%A7%D8%AE%D9%87-%D8%B2%D9%86-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4806.webp"
  },
  {
    "brand": "آروا",
    "model": "4326",
    "name": "تلمبه دستی",
    "category": "تجهیزات خودرو",
    "specs": "مدل 4326",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%AA%D9%84%D9%85%D8%A8%D9%87-%D8%AF%D8%B3%D8%AA%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4326.webp"
  },
  {
    "brand": "آروا",
    "model": "4325",
    "name": "تلمبه دستی",
    "category": "تجهیزات خودرو",
    "specs": "مدل 4325",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%AA%D9%84%D9%85%D8%A8%D9%87-%D8%AF%D8%B3%D8%AA%DB%8C-%D8%A2%D8%B1%D9%88%D8%A7-%D9%85%D8%AF%D9%84-4325.webp"
  },
  {
    "brand": "آروا",
    "model": "4530",
    "name": "جعبه ابزار پلاستیکی",
    "category": "نگهداری ابزار",
    "specs": "مدل 4530",
    "source": "https://www.ghotbabzar.com/brand/arva/",
    "image": "https://mm7kala.ir/img/p/44/591544.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AK 1610",
    "name": "چکش سرگرد ۵۷۵ گرمی",
    "category": "ابزار دستی",
    "specs": "۵۷۵ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%DA%86%DA%A9%D8%B4-%D8%B3%D8%B1%DA%AF%D8%B1%D8%AF-575-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AK-1610-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AB 5210",
    "name": "چکش مهندسی ۵ کیلوگرمی",
    "category": "ابزار دستی",
    "specs": "۵ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-5-%DA%A9%DB%8C%D9%84%D9%88%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AB-5210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AK 2410",
    "name": "چکش سرگرد ۸۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "۸۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%DA%86%DA%A9%D8%B4-%D8%B3%D8%B1%DA%AF%D8%B1%D8%AF-800-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AK-2410-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AB 2610",
    "name": "چکش مهندسی ۳۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "۳۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-300-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AB-2610-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "QE 1010",
    "name": "ست پیچ‌گوشتی",
    "category": "ابزار دستی",
    "specs": "مدل QE 1010",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%D8%B3%D8%AA-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-QE-1010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "DB 4810",
    "name": "آچار لوله‌گیر ۴۸ اینچ",
    "category": "ابزار دستی",
    "specs": "۴۸ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/04/%D9%86%D9%85%D8%A7%DB%8C%DB%8C-%D8%A7%D8%B2-%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-48-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-DB-4810-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "DB 3610",
    "name": "آچار لوله‌گیر ۳۶ اینچ",
    "category": "ابزار دستی",
    "specs": "۳۶ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-36-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-DB-3610-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "DB 2410",
    "name": "آچار لوله‌گیر ۲۴ اینچ",
    "category": "ابزار دستی",
    "specs": "۲۴ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-24-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-DB-2410-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "MA 2010",
    "name": "آچار لوله‌گیر ۲ اینچ",
    "category": "ابزار دستی",
    "specs": "مدل MA 2010",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-2-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-MA-2010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AT 2010",
    "name": "پتک دو سر تخت ۴ کیلوگرمی",
    "category": "ابزار دستی",
    "specs": "۴ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%BE%D8%AA%DA%A9-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-4-%DA%A9%DB%8C%D9%84%D9%88%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AT-2010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "LM 3011",
    "name": "مجموعه سنبه اعداد ۸ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۸ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D9%87-%D8%B3%D9%86%D8%A8%D9%87-%D8%A7%D8%B9%D8%AF%D8%A7%D8%AF-8-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-LM-3011-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "ST 2510",
    "name": "ست جعبه هدیه ۵ عددی",
    "category": "نگهداری ابزار",
    "specs": "۵ عددی",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%AC%D8%B9%D8%A8%D9%87-%D9%87%D8%AF%DB%8C%D9%87-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-ST-2510-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "GC 1010",
    "name": "قلم حکاکی ایپکا",
    "category": "ابزار دستی",
    "specs": "مدل GC 1010",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%82%D9%84%D9%85-%D8%AD%DA%A9%D8%A7%DA%A9%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D8%A7%DB%8C%D9%BE%DA%A9%D8%A7-%D9%85%D8%AF%D9%84-GC-1010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AT 2610",
    "name": "پتک دو سر تخت ۸ کیلوگرمی",
    "category": "ابزار دستی",
    "specs": "۸ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/08/%D9%BE%D8%AA%DA%A9-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-8-%DA%A9%DB%8C%D9%84%D9%88%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AT-2610-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "LK 2611",
    "name": "ست سنبه حروف ۵ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۵ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%B3%D8%AA-%D8%B3%D9%86%D8%A8%D9%87-%D8%AD%D8%B1%D9%88%D9%81-5-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-LK-2611-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "MA 2210",
    "name": "آچار لوله‌گیر ۳ اینچ",
    "category": "ابزار دستی",
    "specs": "۳ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-3-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-MA-2210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "CA 4210",
    "name": "قیچی مفتول‌بر ۱۰۵۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۱۰۵۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-1050-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-CA-4210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "QB 1116",
    "name": "پیچ‌گوشتی دوسو",
    "category": "ابزار دستی",
    "specs": "مدل QB 1116",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://www.technolife.com/image/small_product-TLP-385670_0d56a80e-e5b4-4167-8d79-29002b3a8527.png"
  },
  {
    "brand": "ایران پتک",
    "model": "SL 5110",
    "name": "مجموعه ۸ عددی آچار آلن کوتاه",
    "category": "ابزار دستی",
    "specs": "۸ عددی",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D9%87-8-%D8%B9%D8%AF%D8%AF%DB%8C-%D8%A2%DA%86%D8%A7%D8%B1-%D8%A2%D9%84%D9%86-%DA%A9%D9%88%D8%AA%D8%A7%D9%87-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-SL-5110-1-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "KD 1210",
    "name": "گیره پیچی ۱۲۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۱۲۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzarservice.com/UpImage/36875226-93c2-4aa9-8379-dbacb743dd9c.jpg"
  },
  {
    "brand": "ایران پتک",
    "model": "AZ 4810",
    "name": "چکش مهندسی ۳ کیلوگرمی",
    "category": "ابزار دستی",
    "specs": "۳ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://www.technolife.com/image/small_product-TLP-386077_c824786f-b34f-471e-ab6f-af9140bb8fff.png"
  },
  {
    "brand": "ایران پتک",
    "model": "LW 2210",
    "name": "تایر لور ۴۰۰ میلی‌متری",
    "category": "تجهیزات خودرو",
    "specs": "۴۰۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%AA%D8%A7%DB%8C%D8%B1-%D9%84%D9%88%D8%B1-400-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-LW-2210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "KC 2010",
    "name": "گیره لوله رومیزی",
    "category": "ابزار دستی",
    "specs": "مدل KC 2010",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/09/%DA%AF%DB%8C%D8%B1%D9%87-%D9%84%D9%88%D9%84%D9%87-%D8%B1%D9%88%D9%85%DB%8C%D8%B2%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-KC-2010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "KA 1410",
    "name": "گیره رومیزی ۱۴۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۱۴۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/09/%DA%AF%DB%8C%D8%B1%D9%87-%D8%B1%D9%88%D9%85%DB%8C%D8%B2%DB%8C-%DB%B1%DB%B4%DB%B0-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-KA-1410-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AB 4210",
    "name": "چکش مهندسی ۱٫۵ کیلوگرمی",
    "category": "ابزار دستی",
    "specs": "۱٫۵ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-1.5-%DA%A9%DB%8C%D9%84%D9%88%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AB-4210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AQ 3410",
    "name": "تیشه ۶۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "۶۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/04/%D8%AA%DB%8C%D8%B4%D9%87-600-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AQ-3410-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "NA 4210",
    "name": "قیچی لوله‌بر",
    "category": "تأسیسات",
    "specs": "مدل NA 4210",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/04/%D9%82%DB%8C%DA%86%DB%8C-%D9%84%D9%88%D9%84%D9%87-%D8%A8%D8%B1-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-NA-4210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "NA 3210",
    "name": "قیچی لوله‌بر",
    "category": "تأسیسات",
    "specs": "مدل NA 3210",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/04/%D9%82%DB%8C%DA%86%DB%8C-%D9%84%D9%88%D9%84%D9%87-%D8%A8%D8%B1-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-NA-3210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AL 2010",
    "name": "هویه مسی ۲۰۰ گرمی",
    "category": "جوشکاری",
    "specs": "۲۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/04/%D9%87%D9%88%DB%8C%D9%87-%D9%85%D8%B3%DB%8C-200-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AL-2010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AL 3010",
    "name": "هویه مسی ۳۰۰ گرمی",
    "category": "جوشکاری",
    "specs": "۳۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D9%87%D9%88%DB%8C%D9%87-%D9%85%D8%B3%DB%8C-300-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AL-3010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "KD 0510",
    "name": "گیره پیچی ۵۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۵۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%AF%DB%8C%D8%B1%D9%87-%D9%BE%DB%8C%DA%86%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "GB 101032",
    "name": "کمان اره مویی",
    "category": "ابزار دستی",
    "specs": "مدل GB 101032",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%A9%D9%85%D8%A7%D9%86-%D8%A7%D8%B1%D9%87-%D9%85%D9%88%DB%8C%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-GB-101032-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "EA 1510",
    "name": "آچار فرانسه ۱۵ اینچ",
    "category": "ابزار دستی",
    "specs": "۱۵ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://www.technolife.com/image/gallery-1-TLP-385474_be4be8e7-ff59-4746-b376-759caf5ca3e4.png"
  },
  {
    "brand": "ایران پتک",
    "model": "GB 201011",
    "name": "کمان اره مویی",
    "category": "ابزار دستی",
    "specs": "مدل GB 201011",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://www.abzarfarshid.com/wp-content/uploads/2025/09/%DA%A9%D9%85%D8%A7%D9%86-%D8%A7%D8%B1%D9%87-%D9%85%D9%88%DB%8C%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-28-%D8%B3%D8%A7%D9%86%D8%AA.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AK 0810",
    "name": "چکش سرگرد ۳۳۰ گرمی",
    "category": "ابزار دستی",
    "specs": "۳۳۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%86%DA%A9%D8%B4-%D8%B3%D8%B1%DA%AF%D8%B1%D8%AF-330-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AK-0810-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "LF 2010",
    "name": "قلم صلیبی بیضی ۲۵۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۲۵۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%82%D9%84%D9%85-%D8%B5%D9%84%DB%8C%D8%A8%DB%8C-%D8%A8%DB%8C%D8%B6%DB%8C-250-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-LF-2010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "SL 5210",
    "name": "مجموعه ۹ عددی آچار آلن کوتاه",
    "category": "ابزار دستی",
    "specs": "۹ عددی",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/09/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D9%87-%DB%B9-%D8%B9%D8%AF%D8%AF%DB%8C-%D8%A2%DA%86%D8%A7%D8%B1-%D8%A2%D9%84%D9%86-%DA%A9%D9%88%D8%AA%D8%A7%D9%87-%D8%A8%D8%A7-%D8%BA%D9%84%D8%A7%D9%81-%D9%BE%D9%84%D8%A7%D8%B3%D8%AA%DB%8C%DA%A9%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-SL-5210-1-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "BC 2210",
    "name": "سندان دستی ۹۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "۹۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%B3%D9%86%D8%AF%D8%A7%D9%86-%D8%AF%D8%B3%D8%AA%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-BC-2210-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "LD 3010",
    "name": "قلم بنایی ۸۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "مقطع بیضی",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%82%D9%84%D9%85-%D8%A8%D9%86%D8%A7%DB%8C%DB%8C-%D8%A8%D8%A7-%D9%85%D9%82%D8%B7%D8%B9-%D8%A8%DB%8C%D8%B6%DB%8C-%DB%B8%DB%B0-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-LD-3010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "PB 25252",
    "name": "سوهان مهندسی چهارگوش ۲۵۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۲۵۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%B3%D9%88%D9%87%D8%A7%D9%86-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-%DA%86%D9%87%D8%A7%D8%B1%DA%AF%D9%88%D8%B4-250-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-PB-25252-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "LC 1910",
    "name": "قلم نوک‌تیز هشت‌پر ۴۰۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۴۰۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%82%D9%84%D9%85-%D9%86%D9%88%DA%A9-%D8%AA%DB%8C%D8%B2-%D9%87%D8%B4%D8%AA-%D9%BE%D8%B1-400-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-LC-1910-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "EA 1010",
    "name": "آچار فرانسه ۱۰ اینچ",
    "category": "ابزار دستی",
    "specs": "۱۰ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%A2%DA%86%D8%A7%D8%B1-%D9%81%D8%B1%D8%A7%D9%86%D8%B3%D9%87-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-EA-1010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "HB 1010",
    "name": "انبر قفلی ۱۰ اینچ",
    "category": "ابزار دستی",
    "specs": "۱۰ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-HB-1010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "HC 1010",
    "name": "انبر قفلی سیم‌چین‌دار ۱۰ اینچ",
    "category": "ابزار دستی",
    "specs": "۱۰ اینچ",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/04/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-%D8%B3%DB%8C%D9%85-%DA%86%DB%8C%D9%86-%D8%AF%D8%A7%D8%B1-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-HC-1010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "PH 50202",
    "name": "سوهان تیزکننده لوزی ۲۰۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۲۰۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%B3%D9%88%D9%87%D8%A7%D9%86-%D8%AA%DB%8C%D8%B2-%DA%A9%D9%86%D9%86%D8%AF%D9%87-%D9%84%D9%88%D8%B2%DB%8C-200-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-PH-50202-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AR 6020",
    "name": "چکش درودگری",
    "category": "ابزار دستی",
    "specs": "مدل AR 6020",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzarservice.com/UpImage/942d4f6c-9682-46a1-b29f-75ce51731283.jpg"
  },
  {
    "brand": "ایران پتک",
    "model": "SG 6010",
    "name": "اهرم میخ‌کش ۶۰۰ میلی‌متری",
    "category": "ابزار دستی",
    "specs": "۶۰۰ میلی‌متر",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%A7%D9%87%D8%B1%D9%85-%D9%85%DB%8C%D8%AE-%DA%A9%D8%B4-600-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-SG-6010-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AT 2410",
    "name": "پتک دو سر تخت ۶ کیلوگرمی",
    "category": "ابزار دستی",
    "specs": "۶ کیلوگرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D9%BE%D8%AA%DA%A9-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-6-%DA%A9%DB%8C%D9%84%D9%88%DA%AF%D8%B1%D9%85%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AT-2410-150x150.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AE 1810",
    "name": "چکش مسی ۵۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "۵۰۰ گرم",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://www.technolife.com/image/gallery-3-TLP-386559_741a5a2d-a7c8-4e84-9bb8-886917b92f87.png"
  },
  {
    "brand": "ایران پتک",
    "model": "BC 1810",
    "name": "سندان",
    "category": "ابزار دستی",
    "specs": "کد BC1810",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://cdn.moqayese.com/products/2026-11-02/product-272427_2026-11-02_13-16-46_6ae85c0681ded.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AB 3811",
    "name": "چکش با دسته هیکوری",
    "category": "ابزار دستی",
    "specs": "مدل AB 3811",
    "source": "https://www.ghotbabzar.com/brand/iranpotk/",
    "image": "https://abzargram.com/wp-content/uploads/2026/10/%DA%86%DA%A9%D8%B4-%D9%85%D9%87%D9%86%D8%AF%D8%B3%DB%8C-%DB%B1%DB%B0%DB%B0%DB%B0-%DA%AF%D8%B1%D9%85%DB%8C-%D8%A8%D8%A7-%D8%AF%D8%B3%D8%AA%D9%87-%D9%87%DB%8C%DA%A9%D9%88%D8%B1%DB%8C-%D8%A7%DB%8C%D8%B1%D8%A7%D9%86-%D9%BE%D8%AA%DA%A9-%D9%85%D8%AF%D9%84-AB-3811-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3120",
    "name": "مینی‌فرز ۷۱۰ وات ۱۱۵ میلی‌متری",
    "category": "ابزار برقی",
    "specs": "۷۱۰ وات، سرعت ۱۱۰۰۰ دور در دقیقه، صفحه ۱۰۰/۱۱۵ میلی‌متر",
    "source": "https://ronixtools.com/en/product/mini-angel-grinder-115mm-710w-3120/",
    "image": "https://ronixtools.com/img/media/products/3120/original-639072879621806908.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2202",
    "name": "مجموعه ۱۲ عددی آچار دو سر تخت",
    "category": "ابزار دستی",
    "specs": "۱۲ عدد، فولاد کروم وانادیوم، سایزهای متریک",
    "source": "https://ronixtools.com/en/product/double-open-end-spanner-set-12pcs-rh-2202/",
    "image": "https://ronixtools.com/img/media/products/rh-2202/mapped-638419516498798500.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2252",
    "name": "مجموعه ۸ عددی آچار دو سر تخت",
    "category": "ابزار دستی",
    "specs": "۸ عدد، فولاد کروم وانادیوم، پایه نگهدارنده",
    "source": "https://ronixtools.com/en/product/8pcs-double-open-end-spanner-set-rh-2252/",
    "image": "https://ronixtools.com/img/media/products/rh-2252/original-638190545619015564.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2211P",
    "name": "دریل چکشی ۶۰۰ وات ۱۳ میلی‌متری",
    "category": "ابزار برقی",
    "specs": "۶۰۰ وات، سه‌نظام ۱۳ میلی‌متری، سرعت متغیر",
    "source": "https://ronixtools.com/en/product/impact-drill-13mm/",
    "image": "https://ronixtools.com/img/media/products/2211p/original-638221564517778963.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2214K",
    "name": "دریل چکشی ۷۵۰ وات",
    "category": "ابزار برقی",
    "specs": "۷۵۰ وات، سه‌نظام ۱۳ میلی‌متری، کیف حمل",
    "source": "https://www.technolife.com/product-60826/دریل-چکشی-رونیکس-مدل-rh-2214k",
    "image": "https://www.technolife.com/image/gallery-0-TLP-60826_011cdd2a-31a5-41f9-bf97-3216b48bb6f6.png"
  },
  {
    "brand": "آروا",
    "model": "5840",
    "name": "دریل پیچ‌گوشتی شارژی ۱۲ ولت",
    "category": "ابزار برقی",
    "specs": "۱۲ ولت، سه‌نظام اتوماتیک، گیربکس دو سرعته",
    "source": "https://www.technolife.com/product-123066/دریل-شارژی-آروا-مدل-5840",
    "image": "https://www.technolife.com/image/color_image_TLP-123236_7339b028-5025-11f0-aba2-33c4e03c9e17.png"
  },
  {
    "brand": "آروا",
    "model": "5328",
    "name": "دریل چکشی ۷۵۰ وات ۱۳ میلی‌متری",
    "category": "ابزار برقی",
    "specs": "۷۵۰ وات، سه‌نظام ۱۳ میلی‌متری",
    "source": "https://www.technolife.com/product-54243/دریل-چکشی-آروا-13-میلی-متر-۷۵۰-وات-مدل-5328",
    "image": "https://www.technolife.com/image/gallery-2-TLP-54243_1961abb4-7e5a-4496-8100-bae998cf9dd8.png"
  },
  {
    "brand": "آروا",
    "model": "5842",
    "name": "دریل پیچ‌گوشتی شارژی ۱۴٫۴ ولت",
    "category": "ابزار برقی",
    "specs": "۱۴٫۴ ولت، باتری لیتیومی، سه‌نظام اتوماتیک",
    "source": "https://www.shahrekado.com/en/Home-appliances/Arva-model-5842-rechargeable-screwdriver-drill",
    "image": "https://www.shahrekado.com/uploads/product/GiftPackages/father/Untitled-1.webp"
  },
  {
    "brand": "ایران پتک",
    "model": "AM 1610",
    "name": "چکش پنجه‌ای ۷۵۰ گرمی",
    "category": "ابزار دستی",
    "specs": "وزن ۷۵۰ گرم، دسته با روکش ضدلغزش",
    "source": "https://www.technolife.com/product-384836/چکش-ایران-پتک-مدل-am-1610-وزن-750-گرم",
    "image": "https://www.technolife.com/image/color_image_TLP-384836_e7dfe047-9b62-4f1a-b8be-2883d1e32557.png"
  },
  {
    "brand": "ایران پتک",
    "model": "AB 2410",
    "name": "چکش مهندسی ۲۰۰ گرمی",
    "category": "ابزار دستی",
    "specs": "وزن ۲۰۰ گرم، دسته چوبی",
    "source": "https://abzarservice.com/Product/1561/iran-potk-ab-2410-200g-hammer/",
    "image": "https://abzarservice.com/UpImage/adaf6223-1cb1-458f-b882-958c9adbdc32.jpg"
  }
];

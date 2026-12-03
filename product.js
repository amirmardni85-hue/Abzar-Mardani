// 300 محصول عکس‌دار برای فروشگاه ابزار مردانی
// تصاویر از کاتالوگ عمومی ابزارگرام به‌صورت لینک مستقیم بارگذاری می‌شوند.
// پیش از استفاده تجاری، مجوز استفاده از تصاویر را از صاحب منبع بررسی کنید.
const additionalProducts = [
  {
    "brand": "رونیکس",
    "model": "RH-9990",
    "name": "ست بست کمربندی 100 عددی 10 سانتی‌متری",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/9990-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2003",
    "name": "آلن کوتاه 3 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2003-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5433",
    "name": "سری پیچ‌گوشتی دوسو 50 میلی‌متری",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/6bWSsXw1L93yFucL-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "20PH",
    "name": "دنباله شلنگ‌خور رونیکس مدل 20PH",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%AF%D9%86%D8%A8%D8%A7%D9%84%D9%87-%D8%B4%D9%84%D9%86%DA%AF-%D8%AE%D9%88%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-20PH-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2016",
    "name": "آلن بلند 4 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2016-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9991",
    "name": "ست بست کمربندی 100 عددی 15 سانتی‌متری",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/9991-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5431",
    "name": "سری پیچ‌گوشتی دو سر چهارسو و دوسو",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/5431-150x150.webp"
  },
  {
    "brand": "نووا",
    "model": "NTS-1113",
    "name": "پیچ‌گوشتی چهارسو دسته کریستالی نووا",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%DA%86%D9%87%D8%A7%D8%B1%D8%B3%D9%88-%D8%AF%D8%B3%D8%AA%D9%87-%DA%A9%D8%B1%DB%8C%D8%B3%D8%AA%D8%A7%D9%84%DB%8C-%D8%B3%D8%A7%DB%8C%D8%B2-1003-%D9%86%D9%88%D9%88%D8%A7-%D9%85%D8%AF%D9%84-NTS-1113-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2718",
    "name": "فازمتر رونیکس RH-2718",
    "category": "ابزار اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D9%81%D8%A7%D8%B2%D9%85%D8%AA%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2718-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9026",
    "name": "عینک ایمنی رونیکس RH-9026",
    "category": "تجهیزات ایمنی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%B9%DB%8C%D9%86%DA%A9-%D8%A7%DB%8C%D9%85%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9026-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9025",
    "name": "عینک ایمنی رونیکس RH-9025",
    "category": "تجهیزات ایمنی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%B9%DB%8C%D9%86%DA%A9-%D8%A7%DB%8C%D9%85%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9025-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9003",
    "name": "دستکش ایمنی نیتریل کف مواد",
    "category": "تجهیزات ایمنی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638850644263145193-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2782",
    "name": "پیچ‌گوشتی دوسو دسته کریستالی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2782-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9004",
    "name": "دستکش ایمنی نیتریل شیاردار",
    "category": "تجهیزات ایمنی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-639136631205260558-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9005",
    "name": "دستکش ایمنی لاتکس کف مواد",
    "category": "تجهیزات ایمنی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/9005-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2742",
    "name": "پیچ‌گوشتی دوسو دسته پلاستیکی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2742-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2764",
    "name": "پیچ‌گوشتی دوسو دسته کریستالی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2764-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4015",
    "name": "کوپلینگ اتصال شلنگ 1/2 اینچ",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638174041608300742-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5383",
    "name": "ست مته آهن HSS سایز 6 میلی‌متر",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/5383-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2756",
    "name": "پیچ‌گوشتی دوسو دسته TPR",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2756-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9022",
    "name": "عینک ایمنی شفاف",
    "category": "تجهیزات ایمنی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/a159db061506b236c2c04d0b0d1431aede01c525_1619068312-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2208",
    "name": "آچار دو سر تخت 8 و 9 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-9-8-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2208-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2727",
    "name": "فازمتر رونیکس RH-2727",
    "category": "ابزار اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D9%81%D8%A7%D8%B2%D9%85%D8%AA%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2727-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2306",
    "name": "آچار دو سر رینگ 6 و 7 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%B1%DB%8C%D9%86%DA%AF-7-6-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2306-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2765",
    "name": "پیچ‌گوشتی دوسو دسته TPR",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2765-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2761",
    "name": "پیچ‌گوشتی دوسو دسته کریستالی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2761-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2861",
    "name": "پیچ‌گوشتی چهارسو دسته کریستالی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2861-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2002",
    "name": "آلن دسته T شش‌گوش 3 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2002-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2891",
    "name": "پیچ‌گوشتی چهارسو دسته پلاستیکی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2891-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2308",
    "name": "آچار دو سر رینگ 8 و 9 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%B1%DB%8C%D9%86%DA%AF-9-8-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2308-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2007",
    "name": "آلن دسته T شش‌گوش 4 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2007-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9904",
    "name": "بیلچه باغبانی",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%A8%DB%8C%D9%84%DA%86%D9%87-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9904-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2009",
    "name": "آلن دسته T شش‌گوش 5 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2009-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2785",
    "name": "پیچ‌گوشتی دوسو دسته TPR",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2785-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2786",
    "name": "پیچ‌گوشتی دوسو دسته TPR",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2786-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-7604",
    "name": "پیچ دستی فنری 10 سانتی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%BE%DB%8C%DA%86-%D8%AF%D8%B3%D8%AA%DB%8C-10-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-7604-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9905",
    "name": "بیلچه باغبانی",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9905-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2038",
    "name": "آلن دسته T ستاره‌ای",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%D9%84%D9%86-%D8%AF%D8%B3%D8%AA%D9%87-%D8%AA%DB%8C-%D8%B3%D8%AA%D8%A7%D8%B1%D9%87-%D8%A7%DB%8C-30-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2038-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5455",
    "name": "ست رابط مگنتی سری پیچ‌گوشتی",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/RH-5455-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1190",
    "name": "انبردست 10 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%A7%D9%86%D8%A8%D8%B1-%D8%AF%D8%B3%D8%AA-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1190-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1167",
    "name": "انبردست 7 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%A7%D9%86%D8%A8%D8%B1-%D8%AF%D8%B3%D8%AA-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1167-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2314",
    "name": "آچار دو سر رینگ 14 و 15 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2314-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1326",
    "name": "دم‌باریک 6 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D8%AF%D9%85-%D8%A8%D8%A7%D8%B1%DB%8C%DA%A9-6-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1326-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9030",
    "name": "متر دستی 3 متری",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D9%85%D8%AA%D8%B1-3-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9030-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1267",
    "name": "سیم‌چین 7 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%B3%DB%8C%D9%85-%DA%86%DB%8C%D9%86-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1267-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1266",
    "name": "سیم‌چین 6 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%B3%DB%8C%D9%85-%DA%86%DB%8C%D9%86-6-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1266-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4331",
    "name": "روغن‌دان دستی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%B1%D9%88%D8%BA%D9%86-%D8%AF%D8%A7%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4331-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2218",
    "name": "آچار دو سر تخت 18 و 19 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-19-18-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2218-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9038",
    "name": "متر دستی 3 متری",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638358835691924703-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-7211",
    "name": "پیچ دستی 20 سانتی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%BE%DB%8C%DA%86-%D8%AF%D8%B3%D8%AA%DB%8C-20-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-7211-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2316",
    "name": "آچار دو سر رینگ 16 و 17 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2316-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1104",
    "name": "انبردست کوچک",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-637483815609731659-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2013",
    "name": "آلن دسته T شش‌گوش 8 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2013-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4730",
    "name": "چکش لاستیکی 250 گرمی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/4730-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9409",
    "name": "تراز دستی 25 سانتی‌متری",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AA%D8%B1%D8%A7%D8%B2-%D8%AF%D8%B3%D8%AA%DB%8C-25-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9409-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1607",
    "name": "انبر پرچ دستی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%A7%D9%86%D8%A8%D8%B1-%D9%BE%D8%B1%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1607-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5611",
    "name": "ست تیغ اره عمودبر فلز",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638205926463945236-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9075",
    "name": "متر دستی 7.5 متری",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%85%D8%AA%D8%B1-7.5-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9075-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6000",
    "name": "سمپاش دستی 1 لیتری",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%B3%D9%85%D9%BE%D8%A7%D8%B4-1-%D9%84%DB%8C%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-6000-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2318",
    "name": "آچار دو سر رینگ 18 و 19 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2318-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4711",
    "name": "چکش مهندسی 200 گرمی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-637604114609350200-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9086",
    "name": "گونیا جوشکاری مگنتی",
    "category": "جوشکاری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/02/%DA%AF%D9%88%D9%86%DB%8C%D8%A7-%D8%AC%D9%88%D8%B4%DA%A9%D8%A7%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9086-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-7502",
    "name": "پیچ دستی فشاری 15 سانتی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D9%BE%DB%8C%DA%86-%D8%AF%D8%B3%D8%AA%DB%8C-%D9%81%D8%B4%D8%A7%D8%B1%DB%8C-15-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-7502-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9194",
    "name": "کیف ابزار رونیکس",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/03/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9194-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2713",
    "name": "ست پیچ‌گوشتی ساعتی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%B3%D8%AA-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B3%D8%A7%D8%B9%D8%AA%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2713-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6006",
    "name": "سمپاش دستی 1.5 لیتری",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%B3%D9%85%D9%BE%D8%A7%D8%B4-1.5-%D9%84%DB%8C%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-6006-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2221",
    "name": "آچار دو سر تخت 21 و 23 میلی‌متری",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2221-%D8%B3%D8%A7%DB%8C%D8%B2-23-21-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4740",
    "name": "چکش فیبری 500 گرمی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%DA%86%DA%A9%D8%B4-%D9%81%DB%8C%D8%A8%D8%B1%DB%8C-500-%DA%AF%D8%B1%D9%85%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4740-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4014",
    "name": "فواره آبپاش زمینی",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D9%81%D9%88%D8%A7%D8%B1%D9%87-%D8%A2%D8%A8%D9%BE%D8%A7%D8%B4-%D8%B2%D9%85%DB%8C%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4014-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4271",
    "name": "چراغ گرد آهنربایی",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%DA%86%D8%B1%D8%A7%D8%BA-%DA%AF%D8%B1%D8%AF-%D8%A2%D9%87%D9%86%D8%B1%D8%A8%D8%A7%DB%8C%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4271-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2432",
    "name": "آچار فرانسه 10 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%A2%DA%86%D8%A7%D8%B1-%D9%81%D8%B1%D8%A7%D9%86%D8%B3%D9%87-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2432-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4712",
    "name": "چکش مهندسی 300 گرمی",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/4712-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2698",
    "name": "آچار فیلر 20 تیغه",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/%D8%A2%DA%86%D8%A7%D8%B1-%D9%81%DB%8C%D9%84%D8%B1-%DB%B2%DB%B0-%D8%AA%DB%8C%D8%BA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2698-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1300",
    "name": "دم‌باریک سرکج 6 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%AF%D9%85-%D8%A8%D8%A7%D8%B1%DB%8C%DA%A9-%D8%B3%D8%B1%DA%A9%D8%AC-6-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1300-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1411",
    "name": "انبر قفلی 5 اینچ",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-5-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1411-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9125",
    "name": "کیف ابزار رونیکس RH-9125",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9125-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-7210",
    "name": "پیچ دستی 15 سانتی‌متری RH-7210",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%BE%DB%8C%DA%86-%D8%AF%D8%B3%D8%AA%DB%8C-15-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-7210-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3612",
    "name": "کمان اره دستی رونیکس RH-3612",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%DA%A9%D9%85%D8%A7%D9%86-%D8%A7%D8%B1%D9%87-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3612-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1416",
    "name": "انبر قفلی 7 اینچ RH-1416",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1416-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4013",
    "name": "سر آبپاش قابل تنظیم RH-4013",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%B3%D8%B1-%D8%A2%D8%A8%D9%BE%D8%A7%D8%B4-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4013-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2470",
    "name": "آچار جغجغه‌ای دوطرفه RH-2470",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/09/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AC%D8%BA%D8%AC%D8%BA%D9%87-%D8%A7%DB%8C-%D8%AF%D9%88%D8%B7%D8%B1%D9%81%D9%87-%D8%AF%D9%85-%D9%85%D9%88%D8%B4%DB%8C-10-13-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2470-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9039",
    "name": "متر دستی 5 متری RH-9039",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638350317018424777-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9041",
    "name": "متر دستی 10 متری RH-9041",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9041-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9193",
    "name": "کیف ابزار پارچه‌ای RH-9193",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/05/%D8%AA%D8%B5%D9%88%DB%8C%D8%B1%DB%8C-%D8%A7%D8%B2-%D9%86%D9%85%D8%A7%DB%8C-%D8%AC%D9%84%D9%88-%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9193-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1276",
    "name": "سیم‌چین 6 اینچ RH-1276",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/03/%D8%B3%DB%8C%D9%85-%DA%86%DB%8C%D9%86-6-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1276-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3220",
    "name": "لوله‌بر دستی 3 تا 28 میلی‌متر RH-3220",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/11/%D9%84%D9%88%D9%84%D9%87-%D8%A8%D8%B1-%D8%AF%D8%B3%D8%AA%DB%8C-%DB%B3-%D8%AA%D8%A7-%DB%B2%DB%B8-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3220-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2123",
    "name": "آچار یک‌سر تخت یک‌سر رینگی RH-2123",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%DB%8C%DA%A9-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-%DB%8C%DA%A9-%D8%B3%D8%B1-%D8%B1%DB%8C%D9%86%DA%AF%DB%8C-%D8%B3%D8%A7%DB%8C%D8%B2-23-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2123-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9930",
    "name": "مکنده شیشه و سطوح RH-9930",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638560441298135454-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1366",
    "name": "انبر چندمنظوره RH-1366",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638102569240435661-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3611",
    "name": "کمان اره دستی RH-3611",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%DA%A9%D9%85%D8%A7%D9%86-%D8%A7%D8%B1%D9%87-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3611-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9151",
    "name": "جعبه ابزار پلاستیکی RH-9151",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9151-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3108",
    "name": "قیچی باغبانی RH-3108",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D9%82%DB%8C%DA%86%DB%8C-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3108-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9128",
    "name": "جعبه ابزار پلاستیکی RH-9128",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9128-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9408",
    "name": "تراز دستی 20 سانتی‌متری RH-9408",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AA%D8%B1%D8%A7%D8%B2-%D8%AF%D8%B3%D8%AA%DB%8C-20-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9408-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9725",
    "name": "گونیا اندازه‌گیری RH-9725",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638374419168354662-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3100",
    "name": "قیچی باغبانی RH-3100",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638328793644919742-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4713",
    "name": "چکش مهندسی RH-4713",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/4713-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3609",
    "name": "اره باغبانی RH-3609",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%A7%D8%B1%D9%87-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3609-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2404",
    "name": "آچار فرانسه 12 اینچ RH-2404",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%A2%DA%86%D8%A7%D8%B1-%D9%81%D8%B1%D8%A7%D9%86%D8%B3%D9%87-12-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2404-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4010",
    "name": "سر آبپاش تفنگی RH-4010",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%B3%D8%B1-%D8%A2%D8%A8%D9%BE%D8%A7%D8%B4-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4010-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-7212",
    "name": "پیچ دستی 30 سانتی‌متری RH-7212",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/RH-7212-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3105",
    "name": "قیچی باغبانی RH-3105",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%82%DB%8C%DA%86%DB%8C-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3105-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9790",
    "name": "گونیا چندکاره 7 اینچ RH-9790",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/09/%DA%AF%D9%88%D9%86%DB%8C%D8%A7-%D9%87%D9%85%D9%87-%DA%A9%D8%A7%D8%B1%D9%87-%DB%B7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9790-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2719",
    "name": "ست پیچ‌گوشتی ساعتی RH-2719",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%B3%D8%AA-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B3%D8%A7%D8%B9%D8%AA%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2719-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4011",
    "name": "سر آبپاش چندحالته RH-4011",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%B3%D8%B1-%D8%A2%D8%A8%D9%BE%D8%A7%D8%B4-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4011-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3160",
    "name": "قیچی باغبانی RH-3160",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/3160-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1407",
    "name": "انبر قفلی 7 اینچ RH-1407",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1407-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1510",
    "name": "گازانبر 10 اینچ RH-1510",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%DA%AF%D8%A7%D8%B2-%D8%A7%D9%86%D8%A8%D8%B1-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1510-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9040",
    "name": "متر دستی 5 متری RH-9040",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638350319766131585-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2042",
    "name": "ست آچار آلن RH-2042",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2042-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1237",
    "name": "سیم‌چین 7 اینچ RH-1237",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D8%B3%DB%8C%D9%85-%DA%86%DB%8C%D9%86-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1237-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2225",
    "name": "آچار دو سر تخت 25 و 28 میلی‌متری RH-2225",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-28-25-%D9%85%DB%8C%D9%84%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2225-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5602",
    "name": "ست تیغه اره عمودبر RH-5602",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638136821104356462-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2441",
    "name": "آچار فرانسه دسته روکش‌دار RH-2441",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638784921568459091-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4805",
    "name": "منگنه‌کوب دستی RH-4805",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/4805-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3206",
    "name": "لوله‌بر PVC دستی RH-3206",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/3206-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9740",
    "name": "گونیا اندازه‌گیری RH-9740",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/940-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5420",
    "name": "ست سری پیچ‌گوشتی RH-5420",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/5420-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2052",
    "name": "ست آچار آلن RH-2052",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2052-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9087",
    "name": "گونیا مگنتی جوشکاری RH-9087",
    "category": "جوشکاری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/02/%DA%AF%D9%88%D9%86%DB%8C%D8%A7-%D8%AC%D9%88%D8%B4%DA%A9%D8%A7%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9087-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1820",
    "name": "سیم‌لخت‌کن RH-1820",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%A7%D9%86%D8%A8%D8%B1-%D8%B3%DB%8C%D9%85-%D9%84%D8%AE%D8%AA-%DA%A9%D9%86-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1820-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3910",
    "name": "قیچی ورق‌بر RH-3910",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/08/%D9%82%DB%8C%DA%86%DB%8C-%D9%88%D8%B1%D9%82-%D8%A8%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3910-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9411",
    "name": "تراز دستی 30 سانتی‌متری RH-9411",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%AA%D8%B1%D8%A7%D8%B2-%D8%AF%D8%B3%D8%AA%DB%8C-30-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9411-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4464",
    "name": "دستگاه چسب حرارتی 40 وات RH-4464",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%DA%86%D8%B3%D8%A8-%D8%AD%D8%B1%D8%A7%D8%B1%D8%AA%DB%8C-40-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4464-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9152",
    "name": "جعبه ابزار پلاستیکی RH-9152",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9152-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9154",
    "name": "جعبه ابزار پلاستیکی RH-9154",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9154-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9082",
    "name": "ست مگنت جوشکاری RH-9082",
    "category": "جوشکاری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/02/%DA%AF%D9%88%D9%86%DB%8C%D8%A7-%D8%AC%D9%88%D8%B4%DA%A9%D8%A7%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9082-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9170",
    "name": "جعبه ابزار فلزی RH-9170",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9170-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1821",
    "name": "انبر کابل‌بر RH-1821",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%A7%D9%86%D8%A8%D8%B1-%DA%A9%D8%A7%D8%A8%D9%84-%D8%A8%D8%B1-7-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1821-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4275",
    "name": "چراغ کار شارژی RH-4275",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%DA%86%D8%B1%D8%A7%D8%BA-%DA%A9%D8%A7%D8%B1-350-%D9%84%D9%88%D9%85%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4275-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4465",
    "name": "دستگاه چسب حرارتی 60 وات RH-4465",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%DA%86%D8%B3%D8%A8-%D8%AD%D8%B1%D8%A7%D8%B1%D8%AA%DB%8C-60-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4465-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1420",
    "name": "انبر قفلی 10 اینچ RH-1420",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1420-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9802",
    "name": "چرخ متر 20 متری RH-9802",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D9%85%D8%AA%D8%B1-20-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9802-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9113",
    "name": "کیف ابزار پارچه‌ای RH-9113",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9113-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2702",
    "name": "ست پیچ‌گوشتی RH-2702",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/RH-2702-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4804",
    "name": "منگنه‌کوب دستی RH-4804",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D9%85%D9%86%DA%AF%D9%86%D9%87-%DA%A9%D9%88%D8%A8-%D8%AF%D8%B3%D8%AA%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4804-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9192",
    "name": "کیف ابزار بزرگ RH-9192",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/09/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9192-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9931",
    "name": "مکنده شیشه RH-9931",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638590405158188848-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4715",
    "name": "چکش مهندسی RH-4715",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/4715-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9163",
    "name": "کیف ابزار برزنتی RH-9163",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/9163-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1811",
    "name": "انبر پرس و سیم‌لخت‌کن RH-1811",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/1811-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4803",
    "name": "منگنه‌کوب دستی RH-4803",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D9%85%D9%86%DA%AF%D9%86%D9%87-%DA%A9%D9%88%D8%A8-%D8%AF%D8%B3%D8%AA%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4803-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9153",
    "name": "جعبه ابزار پلاستیکی RH-9153",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9153-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1812",
    "name": "سیم‌لخت‌کن اتوماتیک RH-1812",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%A7%D9%86%D8%A8%D8%B1-%D8%B3%DB%8C%D9%85-%D9%84%D8%AE%D8%AA-%DA%A9%D9%86-%DA%A9%D9%84%D8%A7%D8%BA%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1812-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2325",
    "name": "آچار دو سر رینگ RH-2325",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/9a38c509fa83874eb8137385feb404faaee9520a_1624190208-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9600",
    "name": "فازمتر دیجیتال RH-9600",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638112725625351728-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9415",
    "name": "تراز دستی 50 سانتی‌متری RH-9415",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%AA%D8%B1%D8%A7%D8%B2-%D8%AF%D8%B3%D8%AA%DB%8C-50-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9415-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4285",
    "name": "چراغ پیشانی RH-4285",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%DA%86%D8%B1%D8%A7%D8%BA-%D9%BE%DB%8C%D8%B4%D8%A7%D9%86%DB%8C-120-%D9%84%D9%88%D9%85%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4285-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9114",
    "name": "کیف ابزار پارچه‌ای RH-9114",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9114-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1608",
    "name": "انبر پرچ دستی RH-1608",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%A7%D9%86%D8%A8%D8%B1-%D9%BE%D8%B1%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1608-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2330",
    "name": "آچار دو سر رینگ RH-2330",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/2330-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2553",
    "name": "آچار لوله‌گیر RH-2553",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638675293515301400-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4413",
    "name": "هویه برقی RH-4413",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/4413-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9803",
    "name": "متر دستی 30 متری RH-9803",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D9%85%D8%AA%D8%B1-30-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9803-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3604",
    "name": "اره باغبانی RH-3604",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%A7%D8%B1%D9%87-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3604-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1601",
    "name": "انبر پرچ دستی RH-1601",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%A7%D9%86%D8%A8%D8%B1-%D9%BE%D8%B1%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1601-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1606",
    "name": "انبر پرچ دسته‌بلند RH-1606",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%A7%D9%86%D8%A8%D8%B1-%D9%BE%D8%B1%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1606-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9171",
    "name": "جعبه ابزار فلزی RH-9171",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9171-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9191",
    "name": "کیف ابزار RH-9191",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/9191-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5453",
    "name": "مجموعه سری پیچ‌گوشتی RH-5453",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/RH-5453-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6106",
    "name": "شلنگ باد فنری RH-6106",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/6106-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9174",
    "name": "جعبه ابزار فلزی RH-9174",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9174-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3300",
    "name": "قیچی مفتول‌بر RH-3300",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-12-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3300-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4801",
    "name": "منگنه‌کوب دستی RH-4801",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-637658297240667547-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5119",
    "name": "صفحه برش چوب اره گردبر RH-5119",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/5119-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3101",
    "name": "قیچی باغبانی RH-3101",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638328806426851327-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9195",
    "name": "کیف ابزار برزنتی RH-9195",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A8%D8%B1%D8%B2%D9%86%D8%AA%DB%8C-14-%D9%85%D8%AD%D9%81%D8%B8%D9%87-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9195-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3121",
    "name": "قیچی شاخه‌زن RH-3121",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D9%82%DB%8C%DA%86%DB%8C-%D8%B4%D8%A7%D8%AE%D9%87-%D8%B2%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3121-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3603",
    "name": "اره باغبانی RH-3603",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%A7%D8%B1%D9%87-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3603-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3106",
    "name": "قیچی باغبانی RH-3106",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/07/%D9%82%DB%8C%DA%86%DB%8C-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3106-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-7550",
    "name": "پیچ‌دستی فشاری 50 سانتی‌متری RH-7550",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D9%BE%DB%8C%DA%86-%D8%AF%D8%B3%D8%AA%DB%8C-%D9%81%D8%B4%D8%A7%D8%B1%DB%8C-%DB%B5%DB%B0-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-7550-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5137",
    "name": "صفحه برش چوب اره گردبر RH-5137",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/5137-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9416",
    "name": "تراز دستی 100 سانتی‌متری RH-9416",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D8%AA%D8%B1%D8%A7%D8%B2-%D8%AF%D8%B3%D8%AA%DB%8C-100-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9416-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1814",
    "name": "انبر سیم‌لخت‌کن و پرس RH-1814",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/08/%D8%A7%D9%86%D8%A8%D8%B1-%D8%B3%DB%8C%D9%85-%D9%84%D8%AE%D8%AA-%DA%A9%D9%86-8-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1814-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4279",
    "name": "چراغ کار شارژی RH-4279",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%DA%86%D8%B1%D8%A7%D8%BA-%DA%A9%D8%A7%D8%B1-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-450-%D9%84%D9%88%D9%85%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4279-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3104",
    "name": "قیچی باغبانی RH-3104",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D9%82%DB%8C%DA%86%DB%8C-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3104-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3301",
    "name": "قیچی مفتول‌بر RH-3301",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-14-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3301-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2510",
    "name": "آچار لوله‌گیر RH-2510",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-1-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2510-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4276",
    "name": "چراغ فانوسی شارژی RH-4276",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D9%86%D9%85%D8%A7%DB%8C-%D8%A7%D8%B5%D9%84%DB%8C-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1611",
    "name": "انبر پرچ گردان RH-1611",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638669113567515047-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6002",
    "name": "سمپاش دستی 2 لیتری RH-6002",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%B3%D9%85%D9%BE%D8%A7%D8%B4-2-%D9%84%DB%8C%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-6002-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9805",
    "name": "متر دستی 50 متری RH-9805",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D9%85%D8%AA%D8%B1-50-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9805-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6111",
    "name": "شلنگ باد فنری RH-6111",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/6111-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5581",
    "name": "ست مته آهن RH-5581",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/5581-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3122",
    "name": "قیچی شاخه‌زن RH-3122",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D9%82%DB%8C%DA%86%DB%8C-%D8%B4%D8%A7%D8%AE%D9%87-%D8%B2%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3122-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4201",
    "name": "تلمبه پایی RH-4201",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%AA%D9%84%D9%85%D8%A8%D9%87-%D9%BE%D8%A7%DB%8C%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4201-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9996",
    "name": "بست کمربندی 80 سانتی‌متری RH-9996",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%B3%D8%AA-%D8%A8%D8%B3%D8%AA-%DA%A9%D9%85%D8%B1%D8%A8%D9%86%D8%AF%DB%8C-100-%D8%B9%D8%AF%D8%AF%DB%8C-80-%D8%B3%D8%A7%D9%86%D8%AA%DB%8C-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9996-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2906",
    "name": "ست پیچ‌گوشتی ضربه‌خور RH-2906",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%B3%D8%AA-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B6%D8%B1%D8%A8%D9%87-%D8%AE%D9%88%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2906-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2201",
    "name": "ست آچار دو سر تخت RH-2201",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2201-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3302",
    "name": "قیچی مفتول‌بر 18 اینچ RH-3302",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-18-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3302-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3107",
    "name": "قیچی باغبانی RH-3107",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D9%82%DB%8C%DA%86%DB%8C-%D8%A8%D8%A7%D8%BA%D8%A8%D8%A7%D9%86%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3107-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2205",
    "name": "ست آچار دو سر تخت RH-2205",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2205-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2114",
    "name": "دریل برقی 400 وات رونیکس 2114",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-400-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2114-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2214L",
    "name": "دریل چکشی 650 وات رونیکس 2214L",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-650-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2214L-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2106B",
    "name": "دریل برقی 400 وات رونیکس 2106B",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-400-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2106B-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9173",
    "name": "جعبه ابزار فلزی RH-9173",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/05/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9173-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4202",
    "name": "تلمبه پایی دو سیلندر RH-4202",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%AA%D9%84%D9%85%D8%A8%D9%87-%D9%BE%D8%A7%DB%8C%DB%8C-%D8%AF%D9%88-%D8%B3%DB%8C%D9%84%D9%86%D8%AF%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4202-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6116",
    "name": "شلنگ باد فنری RH-6116",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/6116-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3303",
    "name": "قیچی مفتول‌بر 24 اینچ RH-3303",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-24-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3303-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2211",
    "name": "دریل چکشی 600 وات رونیکس 2211",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-600-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2211-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2301",
    "name": "ست آچار دو سر رینگ RH-2301",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/2301-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8538",
    "name": "دستگاه چسب حرارتی شارژی 20 ولت رونیکس 8538",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638892387348257790-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4903",
    "name": "جک روغنی 5 تن RH-4903",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%AC%DA%A9-%D8%B1%D9%88%D8%BA%D9%86%DB%8C-5-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4903-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9175",
    "name": "جعبه ابزار فلزی RH-9175",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%AC%D8%B9%D8%A8%D9%87-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9175-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2520",
    "name": "آچار لوله‌گیر RH-2520",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638299295691825234-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9932",
    "name": "مکنده شیشه RH-9932",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638578304149285454-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-5341",
    "name": "ست تیغه اورفرز RH-5341",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/5341-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4941",
    "name": "جک خرک 3 تن RH-4941",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AC%DA%A9-%D8%AE%D8%B1%DA%A9-3-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4941-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3304",
    "name": "قیچی مفتول‌بر 30 اینچ RH-3304",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-30-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3304-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-6003",
    "name": "سمپاش دستی 8 لیتری RH-6003",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%B3%D9%85%D9%BE%D8%A7%D8%B4-8-%D9%84%DB%8C%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-6003-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4273",
    "name": "نورافکن شارژی RH-4273",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D9%86%D9%88%D8%B1-%D8%A7%D9%81%DA%A9%D9%86-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4273-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4902",
    "name": "جک روغنی 3 تن RH-4902",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%AC%DA%A9-%D8%B1%D9%88%D8%BA%D9%86%DB%8C-3-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4902-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4230",
    "name": "نورافکن دستی RH-4230",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D9%86%D9%88%D8%B1-%D8%A7%D9%81%DA%A9%D9%86-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4230-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2513",
    "name": "پیچ‌گوشتی برقی 280 وات رونیکس 2513",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%B3%D9%85%D8%AA-%D8%B1%D8%A7%D8%B3%D8%AA-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%A8%D8%B1%D9%82%DB%8C-280-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2513-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4255",
    "name": "چراغ کار شارژی RH-4255",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D9%86%D9%88%D8%B1-%D8%A7%D9%81%DA%A9%D9%86-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4255-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4905",
    "name": "جک روغنی 15 تن RH-4905",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D8%AC%DA%A9-%D8%B1%D9%88%D8%BA%D9%86%DB%8C-15-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4905-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3115",
    "name": "قیچی شاخه‌زن RH-3115",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D9%82%DB%8C%DA%86%DB%8C-%D8%B4%D8%A7%D8%AE%D9%87-%D8%B2%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3115-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4262",
    "name": "کمپرسور باد فندکی RH-4262",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%DA%A9%D9%85%D9%BE%D8%B1%D8%B3%D9%88%D8%B1-%D8%A8%D8%A7%D8%AF-%D9%81%D9%86%D8%AF%DA%A9%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4262-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1846",
    "name": "سیم‌بر و کابل‌بر RH-1846",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2107",
    "name": "دریل برقی 400 وات رونیکس 2107",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638078157212794014-21-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2121",
    "name": "دریل چکشی 450 وات رونیکس 2121",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-450-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2121-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3150N",
    "name": "مینی فرز 1050 وات رونیکس 3150N",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D9%85%DB%8C%D9%86%DB%8C-%D9%81%D8%B1%D8%B2-1050-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3150N-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3302",
    "name": "فرز انگشتی 710 وات رونیکس 3302",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%81%D8%B1%D8%B2-%D8%A7%D9%86%DA%AF%D8%B4%D8%AA%DB%8C-710-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3302-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2112",
    "name": "دریل برقی 450 وات رونیکس 2112",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D8%AF%D8%B1%DB%8C%D9%84-450-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2112-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4904",
    "name": "جک روغنی 10 تن RH-4904",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D8%AC%DA%A9-%D8%B1%D9%88%D8%BA%D9%86%DB%8C-10-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4904-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2111",
    "name": "دریل برقی 480 وات رونیکس 2111",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%AF%D8%B1%DB%8C%D9%84-480-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2111-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4046",
    "name": "ست کنترل پمپ آب RH-4046",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/09/%D8%B3%D8%AA-%DA%A9%D9%86%D8%AA%D8%B1%D9%84-%D9%BE%D9%85%D9%BE-%D8%A2%D8%A8-1.1-%DA%A9%DB%8C%D9%84%D9%88-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4046-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2120",
    "name": "دریل چکشی 750 وات رونیکس 2120",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-750-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2120-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2110",
    "name": "دریل برقی 400 وات رونیکس 2110",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%AF%D8%B1%DB%8C%D9%84-400-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2110-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4940",
    "name": "جک خرک 2 تن RH-4940",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D8%AC%DA%A9-%D8%AE%D8%B1%DA%A9-2-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4940-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3120",
    "name": "قیچی شاخه‌زن RH-3120",
    "category": "باغبانی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D9%82%DB%8C%DA%86%DB%8C-%D8%B4%D8%A7%D8%AE%D9%87-%D8%B2%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3120-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8536",
    "name": "پیچ‌گوشتی شارژی 3.6 ولت رونیکس 8536",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-3.6-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8536-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9501",
    "name": "تراز لیزری RH-9501",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%86%D9%85%D8%A7%DB%8C-%DA%A9%D9%84%DB%8C-%D8%A7%D8%B2-%D8%AA%D8%B1%D8%A7%D8%B2-%D9%84%DB%8C%D8%B2%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9501-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3130",
    "name": "مینی فرز 720 وات رونیکس 3130",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%85%DB%8C%D9%86%DB%8C-%D9%81%D8%B1%D8%B2-720-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3130-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2211P",
    "name": "دریل چکشی 600 وات رونیکس 2211P",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-600-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2211P-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3421",
    "name": "فرز مینیاتوری شارژی 8 ولت رونیکس 3421",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D9%81%D8%B1%D8%B2-%D9%85%DB%8C%D9%86%DB%8C%D8%A7%D8%AA%D9%88%D8%B1%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-8-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3421-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3160K",
    "name": "مینی فرز 1400 وات رونیکس 3160K",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/%D9%85%DB%8C%D9%86%DB%8C-%D9%81%D8%B1%D8%B2-%DB%B1%DB%B4%DB%B0%DB%B0-%D9%88%D8%A7%D8%AA-%D8%A8%D8%A7-%DA%A9%DB%8C%D9%81-%D8%A8%D8%B1%D8%B2%D9%86%D8%AA%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-%DB%B3%DB%B1%DB%B6%DB%B0k-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2202",
    "name": "ست آچار دو سر تخت 12 عددی RH-2202",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/%D8%B3%D8%AA-%D8%A2%DA%86%D8%A7%D8%B1-%D8%AF%D9%88-%D8%B3%D8%B1-%D8%AA%D8%AE%D8%AA-%DA%A9%DB%8C%D9%81%DB%8C-12-%D8%B9%D8%AF%D8%AF%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2202-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "1313",
    "name": "پیستوله برقی 130 وات رونیکس 1313",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-637701296602158253-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2530",
    "name": "آچار لوله‌گیر 3 اینچ RH-2530",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-3-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2530-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-3306",
    "name": "قیچی مفتول‌بر 42 اینچ RH-3306",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D9%82%DB%8C%DA%86%DB%8C-%D9%85%D9%81%D8%AA%D9%88%D9%84-%D8%A8%D8%B1-42-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-3306-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2211X",
    "name": "دریل چکشی 750 وات رونیکس 2211X",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-750-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2211X-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8500",
    "name": "پیچ‌گوشتی شارژی 3.6 ولت رونیکس 8500",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-3.6-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8500-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "1365",
    "name": "پیستوله برقی 650 وات رونیکس 1365",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D9%BE%DB%8C%D8%B3%D8%AA%D9%88%D9%84%D9%87-%D8%A8%D8%B1%D9%82%DB%8C-650-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-1365-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2214",
    "name": "دریل چکشی 750 وات رونیکس 2214",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-750-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2214-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4400",
    "name": "دستگاه جوش لوله سبز RH-4400",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%A7%D8%AA%D9%88-%D9%84%D9%88%D9%84%D9%87-%D8%B3%D8%A8%D8%B2-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4400-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1848",
    "name": "کابل‌بر دسته بلند RH-1848",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/08/1848-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9855",
    "name": "چرخ متر 6 اینچی RH-9855",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%DA%86%D8%B1%D8%AE-%D9%85%D8%AA%D8%B1-6-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9855-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2507",
    "name": "پیچ‌گوشتی برقی 450 وات رونیکس 2507",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%A8%D8%B1%D9%82%DB%8C-450-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2507-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2214K",
    "name": "دریل چکشی 750 وات رونیکس 2214K",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/original-638121279057426970-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8661",
    "name": "دریل پیچ‌گوشتی شارژی 16 ولت رونیکس 8661",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/09/%D8%AF%D8%B1%DB%8C%D9%84-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-%DB%B1%DB%B6-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-%DB%B8%DB%B6%DB%B6%DB%B1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8630",
    "name": "چراغ کار شارژی 250 لومن رونیکس 8630",
    "category": "روشنایی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/08/%DA%86%D8%B1%D8%A7%D8%BA-%DA%A9%D8%A7%D8%B1-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-250-%D9%84%D9%88%D9%85%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8630-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2210C",
    "name": "دریل چکشی 810 وات رونیکس 2210C",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-810-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2210C-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9353",
    "name": "متر لیزری 100 متری RH-9353",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D9%85%D8%AA%D8%B1-%D9%84%DB%8C%D8%B2%D8%B1%DB%8C-100-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9353-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8620",
    "name": "دریل پیچ‌گوشتی شارژی 20 ولت رونیکس 8620",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AF%D8%B1%DB%8C%D9%84-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%DA%86%DA%A9%D8%B4%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8620-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-2557",
    "name": "آچار لوله‌گیر 48 اینچ RH-2557",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/02/%D8%A2%DA%86%D8%A7%D8%B1-%D9%84%D9%88%D9%84%D9%87-%DA%AF%DB%8C%D8%B1-48-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-2557-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9856",
    "name": "چرخ متر 12 اینچی RH-9856",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%DA%86%D8%B1%D8%AE-%D9%85%D8%AA%D8%B1-12-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9856-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2215",
    "name": "دریل چکشی 850 وات رونیکس 2215",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/12/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-850-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2215-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2210",
    "name": "دریل چکشی 810 وات رونیکس 2210",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-810-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2210-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3509N",
    "name": "سنگ رومیزی 150 وات رونیکس 3509N",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/08/%D8%B3%D9%86%DA%AF-%D8%B1%D9%88%D9%85%DB%8C%D8%B2%DB%8C-150-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3509N-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "1395",
    "name": "پیستوله برقی 950 وات رونیکس 1395",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/08/%D9%BE%DB%8C%D8%B3%D8%AA%D9%88%D9%84%D9%87-%D8%A8%D8%B1%D9%82%DB%8C-950-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-1395-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3301",
    "name": "فرز انگشتی 710 وات رونیکس 3301",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D9%81%D8%B1%D8%B2-%D8%A7%D9%86%DA%AF%D8%B4%D8%AA%DB%8C-710-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3301-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4264",
    "name": "کمپرسور باد فندکی RH-4264",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%DA%A9%D9%85%D9%BE%D8%B1%D8%B3%D9%88%D8%B1-%D8%A8%D8%A7%D8%AF-%D9%81%D9%86%D8%AF%DA%A9%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4264-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3110",
    "name": "مینی فرز 880 وات رونیکس 3110",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D9%85%DB%8C%D9%86%DB%8C-%D9%81%D8%B1%D8%B2-880-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3110-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4911C",
    "name": "جک سوسماری 2 تن RH-4911C",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%AC%DA%A9-%D8%B3%D9%88%D8%B3%D9%85%D8%A7%D8%B1%DB%8C-2-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4911C-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "6401",
    "name": "سنباده لرزان 300 وات رونیکس 6401",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%B3%D9%86%D8%A8%D8%A7%D8%AF%D9%87-%D9%84%D8%B1%D8%B2%D8%A7%D9%86-300-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-6401-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4906",
    "name": "جک روغنی 20 تن RH-4906",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AC%DA%A9-%D8%B1%D9%88%D8%BA%D9%86%DB%8C-20-%D8%AA%D9%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4906-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "1223",
    "name": "دم‌برقی 3 اینچ رونیکس 1223",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%D8%AF%D9%85-%D8%A8%D8%B1%D9%82%DB%8C-3-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-1223-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9196",
    "name": "متر لیزری 60 متری RH-9196",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/02/%D9%85%D8%AA%D8%B1-%D9%84%DB%8C%D8%B2%D8%B1%DB%8C-60-%D9%85%D8%AA%D8%B1%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9196-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2506",
    "name": "پیچ‌گوشتی برقی 600 وات رونیکس 2506",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%A8%D8%B1%D9%82%DB%8C-600-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2506-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4403",
    "name": "دستگاه جوش لوله سبز RH-4403",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%A7%D8%AA%D9%88-%D9%84%D9%88%D9%84%D9%87-%D8%B3%D8%A8%D8%B2-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4403-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3510",
    "name": "سنگ رومیزی 170 وات رونیکس 3510",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/08/%D8%B3%D9%86%DA%AF-%D8%B1%D9%88%D9%85%DB%8C%D8%B2%DB%8C-170-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3510-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8613",
    "name": "دریل پیچ‌گوشتی شارژی 12 ولت رونیکس 8613",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%AF%D8%B1%DB%8C%D9%84-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-12-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8613-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "4110",
    "name": "اره عمودبر 600 وات رونیکس 4110",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%A7%D8%B1%D9%87-%D8%B9%D9%85%D9%88%D8%AF-%D8%A8%D8%B1-600-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-4110-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RS-0006",
    "name": "مجموعه دریل و ابزار رونیکس RS-0006",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/0006-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8103K",
    "name": "اره افقی‌بر شارژی 12 ولت رونیکس 8103K",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%D8%A7%D8%B1%D9%87-%D8%A7%D9%81%D9%82%DB%8C-%D8%A8%D8%B1-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-12-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8103K-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4260B",
    "name": "کمپرسور باد فندکی RH-4260B",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%DA%A9%D9%85%D9%BE%D8%B1%D8%B3%D9%88%D8%B1-%D8%A8%D8%A7%D8%AF-%D9%81%D9%86%D8%AF%DA%A9%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4260B-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2724",
    "name": "چکش تخریب 3 کیلویی رونیکس 2724",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%D8%A8%D8%AA%D9%86-%DA%A9%D9%86-3-%DA%A9%DB%8C%D9%84%D9%88%DB%8C%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2724-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2221",
    "name": "دریل چکشی رونیکس 2221",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%DA%86%DA%A9%D8%B4%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2221-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "7106",
    "name": "اورفرز مشتی رونیکس 7106",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%A7%D9%88%D8%B1-%D9%81%D8%B1%D8%B2-%D9%85%D8%B4%D8%AA%DB%8C-7106-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "7112",
    "name": "اورفرز نجاری رونیکس 7112",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%A7%D9%88%D8%B1-%D9%81%D8%B1%D8%B2-7112-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8104K",
    "name": "دریل پیچ‌گوشتی شارژی 12 ولت رونیکس 8104K",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%AF%D8%B1%DB%8C%D9%84-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-12-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8104K-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "9103",
    "name": "سنباده نواری رونیکس 9103",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D8%B3%D9%86%D8%A8%D8%A7%D8%AF%D9%87-%D9%86%D9%88%D8%A7%D8%B1%DB%8C-9103-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "1102",
    "name": "سشوار صنعتی 2000 وات رونیکس 1102",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%B3%D8%B4%D9%88%D8%A7%D8%B1-%D8%B5%D9%86%D8%B9%D8%AA%DB%8C-2000-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-1102-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4022",
    "name": "پمپ آب 1 اسب بخار RH-4022",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%BE%D9%85%D9%BE-%D8%A2%D8%A8-1-%D8%A7%D8%B3%D8%A8-%D8%A8%D8%AE%D8%A7%D8%B1-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4022-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "2520",
    "name": "پیچ‌گوشتی برقی 450 وات رونیکس 2520",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/11/%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%D8%A8%D8%B1%D9%82%DB%8C-450-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-2520-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9101",
    "name": "کیف ابزار مجهز به متعلقات RH-9101",
    "category": "لوازم جانبی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2025/05/%D8%AA%D8%B5%D9%88%DB%8C%D8%B1%DB%8C-%D8%A7%D8%B2-%D9%86%D9%85%D8%A7%DB%8C-%D8%AC%D9%84%D9%88-%DA%A9%DB%8C%D9%81-%D8%A7%D8%A8%D8%B2%D8%A7%D8%B1-%D8%A8%D8%A7-%D9%85%D8%AA%D8%B9%D9%84%D9%82%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84RH-9101-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3241",
    "name": "فرز سنگبری 2400 وات رونیکس 3241",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D9%81%D8%B1%D8%B2-%D8%B3%D9%86%DA%AF%D8%A8%D8%B1%DB%8C-2400-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-3241-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "9224",
    "name": "رنده برقی 900 وات رونیکس 9224",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/07/%D8%B1%D9%86%D8%AF%D9%87-%D8%A8%D8%B1%D9%82%DB%8C-900-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-9224-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "1101",
    "name": "سشوار صنعتی 2000 وات رونیکس 1101",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%B3%D8%B4%D9%88%D8%A7%D8%B1-%D8%B5%D9%86%D8%B9%D8%AA%DB%8C-2000-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-1101-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-9500",
    "name": "تراز لیزری دوخط RH-9500",
    "category": "اندازه‌گیری",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2023/12/%D8%AA%D8%B1%D8%A7%D8%B2-%D9%84%DB%8C%D8%B2%D8%B1%DB%8C-%D8%AF%D9%88-%D8%AE%D8%B7-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-9500-1-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4030",
    "name": "پمپ کف‌کش 600 وات RH-4030",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/10/%D9%BE%D9%85%D9%BE-%DA%A9%D9%81-%DA%A9%D8%B4-600-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4030-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4261",
    "name": "کمپرسور باد فندکی RH-4261",
    "category": "ابزار کارگاهی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/06/%DA%A9%D9%85%D9%BE%D8%B1%D8%B3%D9%88%D8%B1-%D8%A8%D8%A7%D8%AF-%D9%81%D9%86%D8%AF%DA%A9%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4261-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RP-0101C",
    "name": "کارواش دینامی 100 بار رونیکس RP-0101C",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%DA%A9%D8%A7%D8%B1%D9%88%D8%A7%D8%B4-100-%D8%A8%D8%A7%D8%B1-%D8%AF%DB%8C%D9%86%D8%A7%D9%85%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RP-0101C-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-4036",
    "name": "پمپ کف‌کش 400 وات RH-4036",
    "category": "تأسیسات",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/01/%D9%BE%D9%85%D9%BE-%DA%A9%D9%81-%DA%A9%D8%B4-400-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-4036-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "8615",
    "name": "دریل پیچ‌گوشتی شارژی 16 ولت رونیکس 8615",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/03/%D8%AF%D8%B1%DB%8C%D9%84-%D9%BE%DB%8C%DA%86-%DA%AF%D9%88%D8%B4%D8%AA%DB%8C-%DA%86%DA%A9%D8%B4%DB%8C-%D8%B4%D8%A7%D8%B1%DA%98%DB%8C-16-%D9%88%D9%84%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-8615-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "6115",
    "name": "دستگاه پولیش 1050 وات رونیکس 6115",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/02/%D8%AF%D8%B3%D8%AA%DA%AF%D8%A7%D9%87-%D9%BE%D9%88%D9%84%DB%8C%D8%B4-1050-%D9%88%D8%A7%D8%AA-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-6115-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RP-0140",
    "name": "کارواش دینامی 140 بار رونیکس RP-0140",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/01/%DA%A9%D8%A7%D8%B1%D9%88%D8%A7%D8%B4-140-%D8%A8%D8%A7%D8%B1-%D8%AF%DB%8C%D9%86%D8%A7%D9%85%DB%8C-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RP-0140-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "3260",
    "name": "فرز سنگبری 2600 وات رونیکس 3260",
    "category": "ابزار برقی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2026/07/3260-150x150.webp"
  },
  {
    "brand": "رونیکس",
    "model": "RH-1417",
    "name": "انبر قفلی 10 اینچ RH-1417",
    "category": "ابزار دستی",
    "specs": "برای اطلاع از مشخصات، قیمت و موجودی تماس بگیرید.",
    "source": "https://abzargram.com/brand/ronix/",
    "image": "https://abzargram.com/wp-content/uploads/2024/09/%D8%A7%D9%86%D8%A8%D8%B1-%D9%82%D9%81%D9%84%DB%8C-10-%D8%A7%DB%8C%D9%86%DA%86-%D8%B1%D9%88%D9%86%DB%8C%DA%A9%D8%B3-%D9%85%D8%AF%D9%84-RH-1417-150x150.webp"
  }
];

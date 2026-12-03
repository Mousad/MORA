
import type { Product } from "@/types/product"

// ==========================================
// PRODUCT IMAGES
// ==========================================

// BAGS
const bagImage1 = "https://i.pinimg.com/736x/58/37/b4/5837b435fafaa4dea9b0284928cccdf3.jpg"
const bagImage2 = "https://i.pinimg.com/736x/f3/72/34/f372347f86f522816f08b0a1d9ae2ef0.jpg"
const bagImage3 = "https://i.pinimg.com/736x/78/1e/f7/781ef7df243de322b4a28b5cf1bcbd77.jpg"
const bagImage4 = "https://i.pinimg.com/1200x/9a/4e/b8/9a4eb8dd7fe67fec85aef48a53a67118.jpg"
const bagImage5 = "https://i.pinimg.com/736x/fe/77/a5/fe77a5ea40b8512274782632f1982b37.jpg"
const bagImage6 = "https://i.pinimg.com/1200x/2a/a5/c3/2aa5c308b0619a82727fff0eadea4fbe.jpg"

// SHOES
const shoeImage1 = "https://i.pinimg.com/736x/1d/63/34/1d633477fbe9ace982c53c942a33c26f.jpg"
const shoeImage2 = "https://i.pinimg.com/1200x/c6/53/23/c65323d34beac8ec9e151ee99eeecdd8.jpg"
const shoeImage3 = "https://i.pinimg.com/1200x/f2/c6/32/f2c6324563e1642bc02fac2ddeeed14f.jpg"
const shoeImage4 = "https://i.pinimg.com/736x/69/1c/36/691c3685338e1e00b5fd5a1cabbea8cb.jpg"
const shoeImage5 = "https://i.pinimg.com/1200x/7b/71/ea/7b71ea9e944462a59ed6ab69a05e43b6.jpg"
const shoeImage6 = "https://i.pinimg.com/1200x/75/0b/21/750b215761f8ab4b542a4302677a3dcf.jpg"


// ==========================================
// PRODUCTS
// ==========================================

export const products: Product[] = [

  // ========================================
  // BAGS - 6 PRODUCTS
  // ========================================

  {
    id: "b1",
    slug: "nora-structured-bag",
    name: "حقيبة نورة",
    description: "حقيبة أنيقة بتصميم هندسي راقٍ وتفاصيل ناعمة. تجمع بين العملية والأناقة لتكون رفيقتك المثالية في مختلف المناسبات.",
    category: "bags",
    images: [bagImage1, bagImage5],
    price: 1890,
    oldPrice: 2250,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    stock: 12,
    createdAt: "2026-11-28",
    variants: [
      {
        id: "sand",
        name: "رملي",
        hex: "#c5a98b",
        stock: 7,
        images: [bagImage1, bagImage2],
      },
      {
        id: "mocha",
        name: "موكا",
        hex: "#806654",
        stock: 5,
        images: [bagImage2, bagImage1],
      },
    ],
  },

  {
    id: "b2",
    slug: "lina-shoulder-bag",
    name: "حقيبة لينا",
    description: "حقيبة كتف كلاسيكية بخطوط انسيابية وخامة ناعمة. تصميم عصري يضيف لمسة من الرقي لإطلالتك اليومية والمسائية.",
    category: "bags",
    images: [bagImage2, bagImage3],
    price: 1490,
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    stock: 8,
    createdAt: "2026-11-26",
    variants: [
      {
        id: "cream",
        name: "كريمي",
        hex: "#e8dfd2",
        stock: 4,
        images: [bagImage2, bagImage3],
      },
      {
        id: "espresso",
        name: "بني داكن",
        hex: "#4c382e",
        stock: 4,
        images: [bagImage3, bagImage2],
      },
    ],
  },

  {
    id: "b3",
    slug: "maya-mini-bag",
    name: "حقيبة مايا",
    description: "حقيبة صغيرة بتفاصيل مدروسة وتصميم أنثوي مميز. اختيار مثالي للمناسبات والخروجات التي تحتاج إلى لمسة من الأناقة.",
    category: "bags",
    images: [bagImage3, bagImage4],
    price: 1250,
    oldPrice: 1590,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    stock: 9,
    createdAt: "2026-10-12",
    variants: [
      {
        id: "beige",
        name: "بيج",
        hex: "#d8c2a9",
        stock: 5,
        images: [bagImage3, bagImage4],
      },
      {
        id: "black",
        name: "أسود",
        hex: "#252525",
        stock: 4,
        images: [bagImage4, bagImage3],
      },
    ],
  },

  {
    id: "b4",
    slug: "salma-tote",
    name: "حقيبة سلمى",
    description: "حقيبة واسعة بتصميم عملي وأنيق، تمنحك المساحة التي تحتاجينها دون التنازل عن أناقتك. مثالية لأيام العمل والمشاوير اليومية.",
    category: "bags",
    images: [bagImage4, bagImage5],
    price: 2150,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    stock: 6,
    createdAt: "2026-09-20",
    variants: [
      {
        id: "tan",
        name: "جملي",
        hex: "#a87950",
        stock: 3,
        images: [bagImage4, bagImage5],
      },
      {
        id: "chocolate",
        name: "شوكولاتة",
        hex: "#503629",
        stock: 3,
        images: [bagImage5, bagImage4],
      },
    ],
  },

  {
    id: "b5",
    slug: "tala-crossbody-bag",
    name: "حقيبة تالا",
    description: "حقيبة كروس بودي بتصميم عصري وحجم مثالي. تجمع بين البساطة والتفاصيل الراقية لتناسب إطلالاتك اليومية بكل سهولة.",
    category: "bags",
    images: [bagImage5, bagImage6],
    price: 1650,
    oldPrice: 1890,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
    stock: 10,
    createdAt: "2026-10-18",
    variants: [
      {
        id: "black",
        name: "أسود",
        hex: "#242424",
        stock: 5,
        images: [bagImage5, bagImage6],
      },
      {
        id: "caramel",
        name: "كراميل",
        hex: "#ad7955",
        stock: 5,
        images: [bagImage6, bagImage5],
      },
    ],
  },

  {
    id: "b6",
    slug: "jouri-evening-clutch",
    name: "حقيبة جوري",
    description: "حقيبة سهرة بتصميم أنثوي أنيق ولمسات فاخرة. قطعة مميزة تكمل إطلالتك في المناسبات والسهرات الخاصة.",
    category: "bags",
    images: [bagImage6, bagImage1],
    price: 1390,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
    stock: 7,
    createdAt: "2026-10-05",
    variants: [
      {
        id: "burgundy",
        name: "عنابي",
        hex: "#682d3b",
        stock: 3,
        images: [bagImage6, bagImage1],
      },
      {
        id: "champagne",
        name: "شامبين",
        hex: "#d8c4a5",
        stock: 4,
        images: [bagImage1, bagImage6],
      },
    ],
  },


  // ========================================
  // SHOES - 6 PRODUCTS
  // ========================================

  {
    id: "s1",
    slug: "dalia-elegant-heel",
    name: "حذاء داليا",
    description: "حذاء بكعب أنيق بتصميم انسيابي وتفاصيل ناعمة. يمنحك إطلالة أنثوية راقية مع توازن يجمع بين الأناقة والراحة.",
    category: "shoes",
    images: [shoeImage1, shoeImage2],
    price: 1750,
    oldPrice: 1990,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    stock: 10,
    createdAt: "2026-11-27",
    variants: [
      {
        id: "nude",
        name: "نيود",
        hex: "#c9a38b",
        stock: 5,
        images: [shoeImage1, shoeImage2],
      },
      {
        id: "black",
        name: "أسود",
        hex: "#242424",
        stock: 5,
        images: [shoeImage2, shoeImage1],
      },
    ],
  },

  {
    id: "s2",
    slug: "yara-everyday-flat",
    name: "حذاء يارا",
    description: "حذاء مسطح بتصميم بسيط وخامة ناعمة. اختيار مثالي لإطلالاتك اليومية، يمنحك الراحة والأناقة في كل خطوة.",
    category: "shoes",
    images: [shoeImage2, shoeImage3],
    price: 1390,
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
    stock: 14,
    createdAt: "2026-11-24",
    variants: [
      {
        id: "cream",
        name: "كريمي",
        hex: "#e8dfd2",
        stock: 7,
        images: [shoeImage2, shoeImage3],
      },
      {
        id: "brown",
        name: "بني",
        hex: "#80614c",
        stock: 7,
        images: [shoeImage3, shoeImage2],
      },
    ],
  },

  {
    id: "s3",
    slug: "reem-occasion-shoe",
    name: "حذاء ريم",
    description: "تصميم أنثوي راقٍ بلمعة هادئة وتفاصيل مميزة. قطعة مثالية لإطلالات المناسبات والأمسيات التي تستحق أناقة استثنائية.",
    category: "shoes",
    images: [shoeImage3, shoeImage4],
    price: 1590,
    oldPrice: 1890,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    stock: 7,
    createdAt: "2026-10-09",
    variants: [
      {
        id: "black",
        name: "أسود",
        hex: "#252525",
        stock: 4,
        images: [shoeImage3, shoeImage4],
      },
      {
        id: "beige",
        name: "بيج",
        hex: "#d5b99d",
        stock: 3,
        images: [shoeImage4, shoeImage3],
      },
    ],
  },

  {
    id: "s4",
    slug: "farah-classic-flat",
    name: "حذاء فرح",
    description: "حذاء مسطح بخطوط كلاسيكية وتصميم عملي أنيق. قطعة أساسية في خزانة كل امرأة تبحث عن البساطة والرقي.",
    category: "shoes",
    images: [shoeImage4, shoeImage5],
    price: 1190,
    isNew: false,
    isBestSeller: false,
    isFeatured: true,
    stock: 8,
    createdAt: "2026-09-01",
    variants: [
      {
        id: "tan",
        name: "جملي",
        hex: "#b58a65",
        stock: 4,
        images: [shoeImage4, shoeImage5],
      },
      {
        id: "black",
        name: "أسود",
        hex: "#252525",
        stock: 4,
        images: [shoeImage5, shoeImage4],
      },
    ],
  },

  {
    id: "s5",
    slug: "layan-slingback-heels",
    name: "حذاء ليان",
    description: "حذاء بكعب متوسط وتصميم مفتوح من الخلف، يجمع بين الأنوثة والراحة. اختيار أنيق للعمل والمناسبات والإطلالات اليومية الراقية.",
    category: "shoes",
    images: [shoeImage5, shoeImage6],
    price: 1890,
    oldPrice: 2150,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
    stock: 9,
    createdAt: "2026-10-22",
    variants: [
      {
        id: "champagne",
        name: "شامبين",
        hex: "#d8c4a5",
        stock: 5,
        images: [shoeImage5, shoeImage6],
      },
      {
        id: "black",
        name: "أسود",
        hex: "#252525",
        stock: 4,
        images: [shoeImage6, shoeImage5],
      },
    ],
  },

  {
    id: "s6",
    slug: "taraf-leather-loafers",
    name: "حذاء ترف",
    description: "حذاء لوفر بتصميم كلاسيكي ولمسة عصرية. يمنحك مظهراً أنيقاً ومرناً يناسب العمل والمشاوير اليومية.",
    category: "shoes",
    images: [shoeImage6, shoeImage1],
    price: 1450,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
    stock: 11,
    createdAt: "2026-10-15",
    variants: [
      {
        id: "burgundy",
        name: "عنابي",
        hex: "#682d3b",
        stock: 5,
        images: [shoeImage6, shoeImage1],
      },
      {
        id: "chocolate",
        name: "بني شوكولاتة",
        hex: "#503629",
        stock: 6,
        images: [shoeImage1, shoeImage6],
      },
    ],
  },

]


// ==========================================
// CATEGORY LABELS
// ==========================================

export const categoryLabels = {
  bags: "الشنط",
  shoes: "الأحذية",
} as const

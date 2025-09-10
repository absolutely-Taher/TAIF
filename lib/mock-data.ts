export const mockTraders = [
  {
    id: "1",
    name: "أحمد محمد",
    email: "ahmed@example.com",
    phone: "01012345678",
    brand: "أحمد للملابس",
    registrationDate: "2024-01-15",
    status: "pending" as const,
    kycDocuments: {
      frontId: "/kyc-front-1.jpg",
      backId: "/kyc-back-1.jpg",
    },
    notes: "تاجر جديد يحتاج مراجعة المستندات",
  },
  {
    id: "2",
    name: "فاطمة علي",
    email: "fatma@example.com",
    phone: "01098765432",
    brand: "فاطمة كولكشن",
    registrationDate: "2024-01-10",
    status: "approved" as const,
    kycDocuments: {
      frontId: "/kyc-front-2.jpg",
      backId: "/kyc-back-2.jpg",
    },
    notes: "تاجر موثوق",
  },
  {
    id: "3",
    name: "محمود حسن",
    email: "mahmoud@example.com",
    phone: "01123456789",
    brand: "محمود ستايل",
    registrationDate: "2024-01-08",
    status: "suspended" as const,
    kycDocuments: {
      frontId: "/kyc-front-3.jpg",
      backId: "/kyc-back-3.jpg",
    },
    notes: "تم إيقافه لمخالفة الشروط",
  },
]

export const mockOrders = [
  {
    id: "ORD-001",
    trader: "أحمد محمد",
    traderId: "1",
    status: "pending" as const,
    total: 250,
    createdAt: "2024-01-20",
    customer: {
      name: "سارة أحمد",
      phone: "01012345678",
      address: "القاهرة، مصر الجديدة",
    },
    products: [{ name: "تيشيرت قطني", quantity: 2, price: 125 }],
  },
  {
    id: "ORD-002",
    trader: "فاطمة علي",
    traderId: "2",
    status: "confirmed" as const,
    total: 180,
    createdAt: "2024-01-19",
    customer: {
      name: "مريم محمد",
      phone: "01098765432",
      address: "الجيزة، الدقي",
    },
    products: [{ name: "هودي شتوي", quantity: 1, price: 180 }],
  },
]

export const mockWithdrawals = [
  {
    id: "WD-001",
    trader: "فاطمة علي",
    traderId: "2",
    amount: 500,
    wallet: "فودافون كاش",
    walletNumber: "01098765432",
    status: "pending" as const,
    requestDate: "2024-01-20",
  },
  {
    id: "WD-002",
    trader: "أحمد محمد",
    traderId: "1",
    amount: 300,
    wallet: "اتصالات كاش",
    walletNumber: "01012345678",
    status: "approved" as const,
    requestDate: "2024-01-18",
  },
]

export const mockProducts = [
  {
    id: "1",
    name: "تيشيرت قطني أساسي",
    category: "تيشيرتات",
    price: 125,
    image: "/blue-cotton-shirt.png",
    colors: ["أبيض", "أسود", "أزرق"],
    sizes: ["S", "M", "L", "XL"],
    description: "تيشيرت قطني عالي الجودة",
  },
  {
    id: "2",
    name: "هودي شتوي دافئ",
    category: "هوديز",
    price: 180,
    image: "/cozy-hoodie.png",
    colors: ["رمادي", "أسود", "كحلي"],
    sizes: ["M", "L", "XL", "XXL"],
    description: "هودي مثالي للشتاء",
  },
]

export const mockDesigns = [
  {
    id: "1",
    trader: "أحمد محمد",
    traderId: "1",
    productName: "تيشيرت مخصص",
    designImage: "/tshirt-design-1.jpg",
    status: "pending" as const,
    submittedAt: "2024-01-20",
    notes: "تصميم جديد يحتاج مراجعة",
  },
  {
    id: "2",
    trader: "فاطمة علي",
    traderId: "2",
    productName: "هودي مخصص",
    designImage: "/hoodie-design-1.jpg",
    status: "approved" as const,
    submittedAt: "2024-01-18",
    notes: "تصميم معتمد",
  },
]

export const mockStock = [
  {
    category: "تيشيرتات",
    items: [
      {
        color: "أبيض",
        sizes: { S: 50, M: 30, L: 20, XL: 10 },
      },
      {
        color: "أسود",
        sizes: { S: 45, M: 25, L: 15, XL: 5 },
      },
    ],
  },
  {
    category: "هوديز",
    items: [
      {
        color: "رمادي",
        sizes: { M: 40, L: 30, XL: 20, XXL: 10 },
      },
      {
        color: "أسود",
        sizes: { M: 35, L: 25, XL: 15, XXL: 8 },
      },
    ],
  },
]

export const mockNotifications = [
  {
    id: "1",
    title: "ترحيب بالتجار الجدد",
    content: "مرحباً بكم في منصة تايف للتجارة الإلكترونية",
    audience: "all",
    sentAt: "2024-01-20",
    status: "sent" as const,
  },
  {
    id: "2",
    title: "تحديث أسعار الشحن",
    content: "تم تحديث أسعار الشحن لجميع المحافظات",
    audience: "approved",
    sentAt: "2024-01-18",
    status: "sent" as const,
  },
]

export const mockSettings = {
  commissionRate: 10,
  shippingFees: [
    { governorate: "القاهرة", fee: 25 },
    { governorate: "الجيزة", fee: 25 },
    { governorate: "الإسكندرية", fee: 35 },
    { governorate: "الدقهلية", fee: 40 },
    { governorate: "الشرقية", fee: 40 },
  ],
  termsAndConditions: "شروط وأحكام استخدام منصة تايف...",
}

export const mockSalesData = [
  { name: "يناير", sales: 120, revenue: 15000 },
  { name: "فبراير", sales: 150, revenue: 18000 },
  { name: "مارس", sales: 180, revenue: 22000 },
  { name: "أبريل", sales: 200, revenue: 25000 },
  { name: "مايو", sales: 220, revenue: 28000 },
  { name: "يونيو", sales: 250, revenue: 32000 },
]

export const mockRevenueData = [
  { category: "تيشيرتات", revenue: 12000, profit: 1200 },
  { category: "هوديز", revenue: 8000, profit: 800 },
  { category: "حقائب", revenue: 6000, profit: 600 },
  { category: "إكسسوارات", revenue: 4000, profit: 400 },
]

export const SITE_CONFIG = {
  name: "TAIF",
  nameAr: "طائف",
  description: "منصة التجارة الإلكترونية للتجار المستقلين",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  supportedLanguages: ["ar", "en"],
  defaultLanguage: "ar",
  currency: "SAR",
  currencySymbol: "ر.س",
}

export const USER_ROLES = {
  TRADER: "trader",
  ADMIN: "admin",
} as const

export const TRADER_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  SUSPENDED: "suspended",
} as const

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  RETURNED: "returned",
} as const

export const PRODUCT_STATUS = {
  DRAFT: "draft",
  ACTIVE: "active",
  INACTIVE: "inactive",
  OUT_OF_STOCK: "out_of_stock",
} as const

export const SAUDI_GOVERNORATES = [
  "الرياض",
  "مكة المكرمة",
  "المدينة المنورة",
  "القصيم",
  "المنطقة الشرقية",
  "عسير",
  "تبوك",
  "حائل",
  "الحدود الشمالية",
  "جازان",
  "نجران",
  "الباحة",
  "الجوف",
] as const

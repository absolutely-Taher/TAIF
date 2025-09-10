export interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: "trader" | "admin"
  status: "pending" | "approved" | "rejected" | "suspended"
  governorate?: string
  nationalId?: string
  commercialRegister?: string
  bankAccount?: string
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  nameEn?: string
  description: string
  descriptionEn?: string
  price: number
  comparePrice?: number
  cost?: number
  sku?: string
  barcode?: string
  trackQuantity: boolean
  quantity?: number
  weight?: number
  category: string
  subcategory?: string
  tags: string[]
  images: string[]
  status: "draft" | "active" | "inactive" | "out_of_stock"
  traderId: string
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  customerPhone: string
  customerEmail?: string
  shippingAddress: {
    governorate: string
    city: string
    district: string
    street: string
    buildingNumber?: string
    postalCode?: string
  }
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  tax: number
  total: number
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "returned"
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  paymentMethod?: string
  notes?: string
  traderId: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productImage?: string
  quantity: number
  price: number
  total: number
}

export interface WalletTransaction {
  id: string
  traderId: string
  type: "credit" | "debit"
  amount: number
  description: string
  orderId?: string
  status: "pending" | "completed" | "failed"
  createdAt: Date
}

export interface TraderStats {
  totalOrders: number
  totalRevenue: number
  totalProducts: number
  pendingOrders: number
  completedOrders: number
  walletBalance: number
}

export interface AdminStats {
  totalTraders: number
  pendingTraders: number
  approvedTraders: number
  totalOrders: number
  totalRevenue: number
  totalProducts: number
}

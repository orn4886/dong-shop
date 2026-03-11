const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl?: string;
  createdAt: string;
}

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  product?: Product;
}

export interface Order {
  id: number;
  status: string;
  totalAmount: number;
  items: { productId: number; quantity: number; price: number }[];
  createdAt: string;
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error("상품 목록을 불러올 수 없습니다.");
  return res.json();
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE}/products/${id}`);
  if (!res.ok) throw new Error("상품을 불러올 수 없습니다.");
  return res.json();
}

export async function fetchCart(): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/cart`);
  if (!res.ok) return [];
  return res.json();
}

export async function addToCart(productId: number, quantity: number): Promise<CartItem> {
  const res = await fetch(`${API_BASE}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) throw new Error("장바구니 추가 실패");
  return res.json();
}

export async function createOrder(): Promise<Order> {
  const res = await fetch(`${API_BASE}/orders`, { method: "POST" });
  if (!res.ok) throw new Error("주문 실패");
  return res.json();
}

export async function fetchOrders(): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/orders`);
  if (!res.ok) return [];
  return res.json();
}

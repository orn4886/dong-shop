"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCart, CartItem, createOrder } from "@/lib/api";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [ordering, setOrdering] = useState(false);

  useEffect(() => {
    fetchCart()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const total = items.reduce(
    (sum, i) => sum + (i.product ? i.product.price * i.quantity : 0),
    0
  );

  const handleOrder = async () => {
    if (items.length === 0) {
      alert("장바구니가 비어 있습니다.");
      return;
    }
    setOrdering(true);
    try {
      await createOrder();
      setItems([]);
      alert("주문이 완료되었습니다.");
      window.location.href = "/orders";
    } catch (e) {
      alert("주문 처리에 실패했습니다.");
    } finally {
      setOrdering(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">장바구니를 불러오는 중...</div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">장바구니</h1>
      {items.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>장바구니가 비어 있습니다.</p>
          <Link href="/products" className="text-primary hover:underline mt-2 inline-block">
            상품 보러가기
          </Link>
        </div>
      ) : (
        <>
          <ul className="space-y-4 border rounded-lg p-4">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between items-center border-b pb-4">
                <div>
                  <p className="font-medium">{item.product?.name ?? `상품 #${item.productId}`}</p>
                  <p className="text-sm text-gray-500">
                    {item.quantity}개 × {(item.product?.price ?? 0).toLocaleString()}원
                  </p>
                </div>
                <p className="font-bold">
                  {((item.product?.price ?? 0) * item.quantity).toLocaleString()}원
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between items-center">
            <p className="text-xl font-bold">총 결제금액: {total.toLocaleString()}원</p>
            <button
              onClick={handleOrder}
              disabled={ordering}
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary disabled:opacity-50"
            >
              {ordering ? "주문 처리 중..." : "주문하기"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

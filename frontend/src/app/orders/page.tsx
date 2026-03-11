"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchOrders, Order } from "@/lib/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">주문 내역을 불러오는 중...</div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">주문 내역</h1>
      {orders.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>주문 내역이 없습니다.</p>
          <Link href="/products" className="text-primary hover:underline mt-2 inline-block">
            상품 보러가기
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">주문번호 #{order.id}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleString("ko-KR")}
                  </p>
                  <p className="text-sm mt-1">
                    상태: <span className="font-medium">{order.status}</span>
                  </p>
                </div>
                <p className="font-bold text-primary">
                  {order.totalAmount.toLocaleString()}원
                </p>
              </div>
              <ul className="mt-2 text-sm text-gray-600">
                {order.items?.map((item, i) => (
                  <li key={i}>
                    상품 #{item.productId} × {item.quantity}개 — {item.price.toLocaleString()}원
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

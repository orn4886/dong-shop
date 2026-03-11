"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchProducts, Product, addToCart } from "@/lib/api";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState<number | null>(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async (id: number) => {
    setAddingId(id);
    try {
      await addToCart(id, 1);
      alert("장바구니에 추가되었습니다.");
    } catch (e) {
      alert("장바구니 추가에 실패했습니다.");
    } finally {
      setAddingId(null);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">상품 목록을 불러오는 중...</div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">상품 목록</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg overflow-hidden shadow hover:shadow-md transition"
          >
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400">이미지 없음</span>
              )}
            </div>
            <div className="p-4">
              <Link href={`/products/${p.id}`} className="font-semibold text-lg hover:text-primary">
                {p.name}
              </Link>
              <p className="text-gray-600 text-sm mt-1 line-clamp-2">{p.description}</p>
              <p className="mt-2 font-bold text-primary">{p.price.toLocaleString()}원</p>
              <button
                onClick={() => handleAddToCart(p.id)}
                disabled={addingId === p.id || p.stock < 1}
                className="mt-3 w-full bg-primary text-white py-2 rounded hover:bg-secondary disabled:opacity-50"
              >
                {addingId === p.id ? "추가 중..." : "장바구니 담기"}
              </button>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <p className="text-center text-gray-500 py-12">등록된 상품이 없습니다.</p>
      )}
    </div>
  );
}

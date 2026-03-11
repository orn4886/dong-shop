"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchProduct, addToCart, Product } from "@/lib/api";

export default function ProductDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetchProduct(id)
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await addToCart(product.id, 1);
      alert("장바구니에 추가되었습니다.");
    } catch (e) {
      alert("장바구니 추가에 실패했습니다.");
    } finally {
      setAdding(false);
    }
  };

  if (loading || !product) {
    return (
      <div className="text-center py-12 text-gray-500">
        {loading ? "로딩 중..." : "상품을 찾을 수 없습니다."}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/products" className="text-primary hover:underline mb-4 inline-block">
        ← 상품 목록
      </Link>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2 h-64 md:h-96 bg-gray-200 rounded-lg flex items-center justify-center">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <span className="text-gray-400">이미지 없음</span>
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-gray-600 mt-2">{product.description}</p>
          <p className="text-2xl font-bold text-primary mt-4">
            {product.price.toLocaleString()}원
          </p>
          <p className="text-sm text-gray-500">재고: {product.stock}개</p>
          <button
            onClick={handleAddToCart}
            disabled={adding || product.stock < 1}
            className="mt-6 w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-secondary disabled:opacity-50"
          >
            {adding ? "추가 중..." : "장바구니 담기"}
          </button>
        </div>
      </div>
    </div>
  );
}

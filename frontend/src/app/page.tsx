import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-primary mb-4">
        동쇼핑몰에 오신 것을 환영합니다
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        Next.js 프론트엔드와 NestJS 백엔드, MySQL로 구축된 쇼핑몰입니다.
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/products"
          className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-secondary transition"
        >
          상품 보러가기
        </Link>
        <Link
          href="/cart"
          className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition"
        >
          장바구니
        </Link>
      </div>
    </div>
  );
}

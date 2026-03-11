# 동쇼핑몰 (Dong Shopping)

Next.js(프론트엔드) + NestJS(백엔드) + MySQL 기반 쇼핑몰 프로젝트입니다.

## GitHub 연결

아래 명령은 **프로젝트 폴더에서** 터미널로 실행하세요.

**1. Git 초기화 및 첫 커밋**

```bash
cd /Users/oasis/dev/dong-shop
git init
git add .
git commit -m "Initial commit: Next.js + NestJS + MySQL 쇼핑몰"
```

**2. GitHub에서 새 저장소 만들기**

- https://github.com/new 접속
- Repository name 예: `dong-shop`
- Public 선택 후 **Create repository** (README 추가 안 함)

**3. 원격 저장소 연결 후 푸시**

GitHub에서 안내하는 주소를 사용합니다. 예시는 `YOUR_USERNAME/dong-shop` 기준입니다.

```bash
git remote add origin https://github.com/YOUR_USERNAME/dong-shop.git
git branch -M main
git push -u origin main
```

`YOUR_USERNAME`을 본인 GitHub 아이디로 바꾸면 됩니다.  
이미 `main`이 아닌 다른 기본 브랜치를 쓰면 `git branch -M main`은 생략해도 됩니다.

---

## 구조

- **frontend/** – Next.js 14 (App Router, TypeScript, Tailwind CSS)
- **backend/** – NestJS 10, TypeORM, MySQL

## 사전 요구사항

- Node.js 18+
- **npm 8.19 이상** (백엔드 의존성에 필요)
- MySQL 8.0+ (로컬 실행 시)

npm 버전 확인: `npm -v`  
8.19 미만이면 업그레이드: `npm install -g npm@latest`

## 설정

### 1. MySQL 데이터베이스 생성

```bash
mysql -u root -p -e "CREATE DATABASE dong_shop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

### 2. 백엔드 환경 변수

`backend/.env` 파일을 만들고 다음 내용을 DB 정보에 맞게 수정하세요.

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=dong_shop
```

`backend/.env.example`을 복사해서 사용해도 됩니다.

### 3. 의존성 설치

루트에서 한 번에 설치:

```bash
npm run install:all
```

또는 각각 설치:

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

## Docker로 실행

Docker와 Docker Compose만 있으면 로컬에 Node/MySQL을 설치하지 않고 실행할 수 있습니다.

### Docker 설치 (macOS)

**방법 1 – Homebrew (권장)**

```bash
brew install --cask docker
```

설치 후 **Docker Desktop**을 실행해서 한 번 켜 두어야 `docker` 명령이 동작합니다.

**방법 2 – 공식 사이트**

1. https://www.docker.com/products/docker-desktop/ 에서 **Docker Desktop for Mac** 다운로드
2. 설치 후 Docker Desktop 실행

설치 확인:

```bash
docker --version
docker compose version
```

```bash
cd dong-shop
docker compose up --build
```

- 프론트엔드: http://localhost:3000  
- 백엔드 API: http://localhost:4000/api  
- MySQL: localhost:3306 (root/root, DB: dong_shop, 사용자: shop/shop)

백그라운드 실행: `docker compose up -d --build`  
중지: `docker compose down`  
볼륨까지 삭제: `docker compose down -v`

## 실행 (로컬)

### 동시에 프론트 + 백엔드 실행 (루트에서)

```bash
npm run dev
```

- 프론트엔드: http://localhost:3000  
- 백엔드 API: http://localhost:4000/api  

### 따로 실행

**백엔드**

```bash
cd backend
npm run start:dev
```

**프론트엔드**

```bash
cd frontend
npm run dev
```

프론트엔드에서 `/api/*` 요청은 `next.config.ts`의 rewrite로 백엔드 `http://localhost:4000/api/*`로 프록시됩니다.

## 제공 기능

- **상품 목록** – `/products`  
- **상품 상세** – `/products/[id]`  
- **장바구니** – 담기, 조회, 주문 시 비우기  
- **주문** – 장바구니 기준 주문 생성, 재고 차감  
- **주문 내역** – `/orders`  

백엔드 최초 기동 시 상품이 없으면 샘플 상품 5개가 자동으로 시드됩니다.

## API 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | /api/products | 상품 목록 |
| GET | /api/products/:id | 상품 상세 |
| GET | /api/cart | 장바구니 조회 |
| POST | /api/cart | 장바구니 담기 (body: `{ productId, quantity }`) |
| GET | /api/orders | 주문 목록 |
| POST | /api/orders | 장바구니 기준 주문 생성 |

## 빌드

```bash
npm run build
```

- `frontend`: `frontend/.next`
- `backend`: `backend/dist`

## 트러블슈팅

### `EUNSUPPORTEDPROTOCOL` / `Unsupported URL Type "npm:"` (백엔드 설치 실패)

npm이 8.19 미만일 때 발생합니다. npm을 올린 뒤 다시 시도하세요.

```bash
npm install -g npm@latest
npm -v   # 8.19 이상인지 확인
cd /Users/oasis/dev/dong-shop && npm run install:all
```

### Next.js 보안 경고

프로젝트는 Next.js 14.2.35(보안 패치 적용 버전)를 사용합니다. 이전 버전으로 되어 있다면 `cd frontend && npm install next@14.2.35` 로 업데이트하세요.

## 라이선스

Private.

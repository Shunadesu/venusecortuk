# venusecort.uk

Monorepo cho venusecort.uk, gồm 3 phần:

| Thư mục | Mô tả | Stack |
| --- | --- | --- |
| `client/` | Trang khách hàng (frontend chính) | Next.js, Tailwind |
| `admin/` | Trang quản trị | Vite, Tailwind |
| `server/` | API backend | Node.js, Express |

Mỗi thư mục có `package.json` và `.env.example` riêng:

```powershell
# client
cd client; npm install; npm run dev

# admin
cd admin; npm install; npm run dev

# server
cd server; npm install; npm run dev
```

Copy `.env.example` thành `.env` trong từng thư mục trước khi chạy.

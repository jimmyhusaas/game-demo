# Express Demo v2 – Debit, Credit, Balance with Retry

這是進階版的 Express.js 練習專案，包含：
- Debit API（扣款，冪等處理 + Retry 模擬）
- Credit API（派彩，加錢，冪等處理）
- Balance API（查詢當前餘額）
- Middleware（logging + JWT auth）

## 安裝與啟動
```bash
npm install
npm start
```

Server 會在 http://localhost:3000 運行

## 產生 JWT Token
```bash
node -e "console.log(require('jsonwebtoken').sign({user: 'jimmy'}, 'mysecret'))"
```

## 測試 API

### Debit
```bash
curl -X POST http://localhost:3000/debit \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <你的JWT>" \\
  -d '{"transactionId":"tx1","amount":100}'
```

### Credit
```bash
curl -X POST http://localhost:3000/credit \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer <你的JWT>" \\
  -d '{"transactionId":"tx2","amount":50}'
```

### Balance
```bash
curl -X GET http://localhost:3000/balance \\
  -H "Authorization: Bearer <你的JWT>"
```

---

## Retry 模擬
- `/debit` 或 `/credit` 會隨機 50% 失敗，觸發 retry with backoff。
- Console log 會印出： `Retrying... attempt 1`。

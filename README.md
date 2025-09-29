# Express Demo – Idempotent Debit API

這是一個用 **Express.js** 寫的練習專案，展示了以下重點：
- **冪等性 (Idempotency)**：相同的 transactionId 重複呼叫不會重複扣款
- **Middleware**：包含簡單的 logging 與 JWT 驗證
- **API 範例**：模擬 debit API

## 環境需求
- Node.js 16+
- npm 8+

## 安裝與啟動
```bash
npm install
npm start
```

Server 會在 http://localhost:3000 運行

## 產生 JWT Token
使用 secret = `mysecret`，執行以下命令：
```bash
node -e "console.log(require('jsonwebtoken').sign({user: 'jimmy'}, 'mysecret'))"
```

## 測試 API
呼叫 `/debit` API：
```bash
curl -X POST http://localhost:3000/debit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <你的JWT>" \
  -d '{"transactionId":"tx123","amount":100}'
```

### 預期結果
- **第一次呼叫** → 回傳 `Processed`
```json
{
  "message": "Processed",
  "result": {
    "balance": 900,
    "status": "SUCCESS"
  }
}
```

- **第二次呼叫 (相同 transactionId)** → 回傳 `Already processed`
```json
{
  "message": "Already processed",
  "result": {
    "balance": 900,
    "status": "SUCCESS"
  }
}
```

---

## 專案結構
```
express-demo/
├── package.json
├── server.js
├── middlewares/
│   ├── logger.js   # logging middleware
│   └── auth.js     # JWT 驗證 middleware
```

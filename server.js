const express = require("express");
const bodyParser = require("body-parser");
const logger = require("./middlewares/logger");
const auth = require("./middlewares/auth");

const app = express();
app.use(bodyParser.json());
app.use(logger);

// 模擬交易紀錄 (冪等檢查用)
const transactions = new Map();

/**
 * Debit API
 * Body: { transactionId, amount }
 */
app.post("/debit", auth, (req, res) => {
  const { transactionId, amount } = req.body;

  if (!transactionId || !amount) {
    return res.status(400).json({ error: "transactionId and amount required" });
  }

  // 冪等性檢查
  if (transactions.has(transactionId)) {
    return res.json({
      message: "Already processed",
      result: transactions.get(transactionId),
    });
  }

  // 假裝扣款成功
  const result = { balance: 1000 - amount, status: "SUCCESS" };

  // 存入 Map
  transactions.set(transactionId, result);

  return res.json({ message: "Processed", result });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

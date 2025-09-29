const express = require("express");
const bodyParser = require("body-parser");
const logger = require("./middlewares/logger");
const auth = require("./middlewares/auth");
const { withRetry, callExternalAPI } = require("./services/externalApi");

const app = express();
app.use(bodyParser.json());
app.use(logger);

const transactions = new Map();
let balance = 1000; // 模擬玩家錢包餘額

// Debit API
app.post("/debit", auth, async (req, res) => {
  const { transactionId, amount } = req.body;
  if (!transactionId || !amount) {
    return res.status(400).json({ error: "transactionId and amount required" });
  }

  if (transactions.has(transactionId)) {
    return res.json({
      message: "Already processed",
      result: transactions.get(transactionId),
    });
  }

  try {
    // 模擬呼叫外部 API，帶有 retry
    await withRetry(callExternalAPI, { type: "debit", amount });

    balance -= amount;
    const result = { balance, status: "DEBIT_SUCCESS" };
    transactions.set(transactionId, result);
    return res.json({ message: "Processed", result });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Credit API
app.post("/credit", auth, async (req, res) => {
  const { transactionId, amount } = req.body;
  if (!transactionId || !amount) {
    return res.status(400).json({ error: "transactionId and amount required" });
  }

  if (transactions.has(transactionId)) {
    return res.json({
      message: "Already processed",
      result: transactions.get(transactionId),
    });
  }

  try {
    await withRetry(callExternalAPI, { type: "credit", amount });

    balance += amount;
    const result = { balance, status: "CREDIT_SUCCESS" };
    transactions.set(transactionId, result);
    return res.json({ message: "Processed", result });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Balance API
app.get("/balance", auth, (req, res) => {
  res.json({ balance });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

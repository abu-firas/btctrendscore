const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
// Render سيقوم بتحديد المنفذ تلقائياً
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));

// مسار لجلب بيانات Binance
app.get('/api/binance', async (req, res) => {
    try {
        const { symbol, interval, limit } = req.query;
        const url = `https://data-api.binance.vision/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
        
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error("Binance Error:", error.message);
        res.status(500).json({ error: 'خطأ في الاتصال بـ Binance' });
    }
});

// مسار لجلب بيانات OKX
app.get('/api/okx', async (req, res) => {
    try {
        const { instId, bar, limit, after } = req.query;
        let url = `https://www.okx.com/api/v5/market/candles?instId=${instId}&bar=${bar}&limit=${limit}`;
        if (after) url += `&after=${after}`;
        
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        console.error("OKX Error:", error.message);
        res.status(500).json({ error: 'خطأ في الاتصال بـ OKX' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 الخادم يعمل بنجاح على المنفذ ${PORT}`);
});

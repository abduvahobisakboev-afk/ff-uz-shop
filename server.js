const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const items = {
    '100dm': 12800,
    '310dm': 38500,
    '520dm': 64000,
    '5600dm': 551000
};

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));

app.post('/create-payment', (req, res) => {
    const { playerID, itemId } = req.body;
    const price = items[itemId];
    const amount = price * 100;
    const merchantId = "65f1a3b5"; // Test uchun ID
    const params = `m=${merchantId};ac.player_id=${playerID};a=${amount}`;
    const payLink = `https://checkout.payme.uz/${Buffer.from(params).toString('base64')}`;
    res.json({ url: payLink });
});

app.listen(process.env.PORT || 3000);
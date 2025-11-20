const express = require('express');
const app = express();
app.use(express.json());

app.post('/cart/total', (req, res) => {
    const { items } = req.body;

    let total = 0;
    for (let item of items) {
        total += item.price * item.qty;
    }

    res.json({ total });
});

app.listen(3000, () => console.log("Server running on 3000"));

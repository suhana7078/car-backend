require("dotenv").config();
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const twilio = require("twilio");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// ===== Twilio Setup using Environment Variables =====
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioNumber = process.env.TWILIO_PHONE_NUMBER;

// Only create Twilio client if credentials exist
let client = null;
if (accountSid && authToken) {
    client = twilio(accountSid, authToken);
} else {
    console.log("⚠️ Twilio credentials not found. SMS will not be sent.");
}

// ===== Connect to SQLite DB =====
const db = new sqlite3.Database("./orders.db", (err) => {
    if (err) return console.error("DB Connection Error:", err.message);
    console.log("Connected to SQLite DB ✅");
});

// ===== Create Orders Table =====
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        car TEXT,
        price TEXT,
        payment TEXT,
        date TEXT
    )`, (err) => {
        if (err) console.error("Table Creation Error:", err.message);
        else console.log("Orders table ready ✅");
    });
});

// ===== Root Route =====
app.get("/", (req, res) => {
    res.send("Backend running ✅");
});

// ===== Create New Order =====
app.post("/orders", (req, res) => {

    const { name, email, phone, car, price, payment, date } = req.body;

    if (!name || !phone || !car) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const sql = `INSERT INTO orders (name, email, phone, car, price, payment, date)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.run(sql, [name, email, phone, car, price, payment, date], function(err) {

        if (err) {
            console.error("Insert Error:", err.message);
            return res.status(500).json({ success: false, message: err.message });
        }

        console.log("New order stored:", { id: this.lastID, name, car, price });

        // ===== Send SMS if Twilio configured =====
        if (client) {
            client.messages.create({
                    body: `Hi ${name}, your purchase of ${car} for ${price} is successful! Thank you for booking with us.`,
                    from: twilioNumber,
                    to: phone // Must be in +countrycode format
                })
                .then(message => console.log("SMS sent:", message.sid))
                .catch(err => console.error("SMS error:", err.message));
        }

        res.json({
            success: true,
            message: "Order stored successfully!",
            orderId: this.lastID
        });
    });
});

// ===== Get All Orders =====
app.get("/orders", (req, res) => {
    db.all("SELECT * FROM orders ORDER BY id DESC", [], (err, rows) => {
        if (err) {
            console.error("Fetch Error:", err.message);
            return res.status(500).json({ success: false, message: err.message });
        }
        res.json(rows);
    });
});

// ===== Start Server =====
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
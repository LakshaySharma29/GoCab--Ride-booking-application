const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "gocab_db"
});

db.connect((err) => {
    if (err) {
        console.log("DB connection failed:", err.message);
    } else {
        console.log("DB connected successfully");
    }
});

app.get("/", (req, res) => {
    res.send("GoCab Backend is Running");
});

app.get("/bookings", (req, res) => {
    res.send("Booking API is working. Use POST request to create a booking.");
});

app.post("/bookings", (req, res) => {

    console.log("Booking received:", req.body);

    const {
        pickup,
        drop,
        rideDate,
        rideTime,
        rideType,
        passengerName,
        phone
    } = req.body;

    const sql = `
        INSERT INTO bookings
        (
            pickup_location,
            drop_location,
            booking_date,
            booking_time,
            ride_type,
            passenger_name,
            mobile_number
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        pickup,
        drop,
        rideDate,
        rideTime,
        rideType,
        passengerName,
        phone
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.log("MYSQL ERROR:", err.message);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        console.log("Booking saved. ID:", result.insertId);

        res.json({
            success: true,
            bookingId: result.insertId
        });
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

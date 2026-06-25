const express = require("express");
const cors = require("cors");
const pool = require("./db");

const uploadRoute = require("./routes/upload");

const app = express();

const { Parser } = require("json2csv");

app.get("/export", async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM sales"
        );

        const parser = new Parser();

        const csv = parser.parse(result.rows);

        res.header(
            "Content-Type",
            "text/csv"
        );

        res.attachment("sales_report.csv");

        return res.send(csv);

    } catch (err) {
        console.log(err);
    }

});

app.use(cors());
app.use(express.json());

// Upload CSV Route
app.use("/upload", uploadRoute);

// Home Route
app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});

// Get All Sales Data
app.get("/sales", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM sales"
        );

        res.json(result.rows);

    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
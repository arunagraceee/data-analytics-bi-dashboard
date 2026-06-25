const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const pool = require("../db");

const router = express.Router();

const upload = multer({
    dest: "uploads/"
});

router.post("/", upload.single("file"), (req, res) => {

    const results = [];

    fs.createReadStream(req.file.path)
        .pipe(csv())
        .on("data", (data) => {
            results.push(data);
        })
        .on("end", async () => {

            try {

                for (const row of results) {

                    await pool.query(
                        `INSERT INTO sales
                        (product,category,sales,profit,customer,sale_date)
                        VALUES($1,$2,$3,$4,$5,$6)`,

                        [
                            row.product,
                            row.category,
                            row.sales,
                            row.profit,
                            row.customer,
                            row.sale_date
                        ]
                    );
                }

                res.json({
                    message: "CSV Uploaded Successfully"
                });

            } catch (err) {
                console.log(err);
                res.status(500).send("Error");
            }

        });

});

module.exports = router;
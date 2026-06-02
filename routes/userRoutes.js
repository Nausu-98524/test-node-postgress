const express = require('express');
const pool = require('../db');
const router = express.Router();

//  CREATE USER
router.post("/", async (req, res) => {
    try {
        const { name, email } = req.body;

        const result = await pool.query(
            "INSERT INTO users(name, email) VALUES($1, $2) RETURNING *",
            [name, email]
        )
        res.status(201).json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// GET ALL USERS
router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users")
        res.status(200).json(result.rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// GET USER BY ID
router.get("/:id", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users WHERE id = $1", [req.params.id])

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "User not found" })
        }
        res.status(200).json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// UPDATE USER
router.put("/:id", async (req, res) => {
    try {
        const result = await pool.query("UPDATE users SET name = $1, email = $2 WHERE id = $3", [req.body.name, req.body.email, req.params.id])
        res.status(200).json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

// DELETE USER
router.delete("/:id", async (req, res) => {
    try {
        const result = await pool.query("DELETE FROM users WHERE id = $1", [req.params.id])
        res.status(200).json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})


module.exports = router;
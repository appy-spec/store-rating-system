require("dotenv").config();

const bcrypt = require("bcrypt");
const pool = require("./db");

const seedAdmin = async () => {
  try {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Missing ADMIN_EMAIL or ADMIN_PASSWORD in .env");
    }

    const [existing] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [ADMIN_EMAIL]
    );

    if (existing.length > 0) {
      console.log("Admin already exists. Skipping insertion.");
      return;
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    await pool.query(
      `INSERT INTO users (name, email, password, address, role)
       VALUES (?, ?, ?, ?, ?)`,
      [
        "Admin",
        ADMIN_EMAIL,
        hashedPassword,
        "Pune",
        "admin",
      ]
    );

    console.log("Admin created successfully!");

  } catch (error) {
    console.error("Admin seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

seedAdmin();
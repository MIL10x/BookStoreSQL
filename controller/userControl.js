const pool = require("../config/dbconnection");
const bcrypt = require("bcrypt");
require("dotenv").config();
const jwt = require("jsonwebtoken");

function generateAccessToken(user) {
  return jwt.sign({ username: user }, process.env.DB_SECRET_KEY, {
    expiresIn: "1h",
  });
}

function generateRefreshToken(user) {
  return jwt.sign({ username: user }, process.env.DB_SECRET_KEY, {
    expiresIn: "7d",
  });
}

const loginuserdata = async (req, res) => {
  try {
    const { username, password } = req.body;

    const response = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (response.rows.length === 0) {
      return res.status(404).send("No account found");
    }

    const userdata = response.rows[0];

    const isMatch = await bcrypt.compare(password, userdata.password);
    if (!isMatch) {
      return res.status(400).send("Invalid username or password");
    }

    const accesstoken = generateAccessToken(userdata.username);

    const Refreshtoken = generateRefreshToken(userdata.username);
    

    res.cookie("token", Refreshtoken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    res.status(200).json({ accesstoken });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).send("Server error");
  }
};

const authrefersh = async (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.sendStatus(401);
  try {
    const user = jwt.verify(token, process.env.DB_SECRET_KEY);
    const accessToken = generateAccessToken({ username: user });
    res.json({ accessToken });
  } catch {
    res.sendStatus(403);
  }
};

const signuserdata = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    const existing = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (existing.rows.length > 0) {
      return res.status(400).send("Username already exists");
    }

    const hashpassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (username, password, email) VALUES ($1, $2, $3)",
      [username, hashpassword, email]
    );

    res.status(200).send("Account created successfully");
  } catch (err) {
    console.error("Error in signuserdata:", err.message);
    res.status(500).send("Server error");
  }
};

module.exports = { loginuserdata, signuserdata, authrefersh };

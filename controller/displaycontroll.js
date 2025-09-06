const pool = require("../config/dbconnection");

const getallbooks = async (req, res) => {
  const response = await pool.query("select * from book ORDER BY id ASC");

  res.status(200).send(response.rows);
};

const getsinglebook = async (req, res) => {
  const id = req.params.id;

  const response = await pool.query("select * from book where id = $1", [id]);
  //  await db.execute("SELECT * FROM users WHERE id = ?", [id])  it will work if u install mysql12 it is major issue modules

  res.status(200).send(response.rows);
};

const getbytitle = async (req, res) => {
  const title = req.params.title;

  const response = await pool.query("select * from book where title = $1", [
    title,
  ]);

  res.status(200).send(response.rows);
};

module.exports = { getallbooks, getsinglebook, getbytitle };

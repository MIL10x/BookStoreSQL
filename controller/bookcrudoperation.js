const pool = require("../config/dbconnection");

const addbook = async (req, res) => {
  const {
    title,
    author,
    year,
    imageURL,
    description,
    rate,
    count,
    longdescription,
  } = req.body;
  await pool.query(
    "insert into book(title,author,year,imageURL,description,rate,count,longdescription) values($1,$2,$3,$4,$5,$6,$7,$8)",
    [title, author, year, imageURL, description, rate, count, longdescription]
  );
  res.status(200).send(`book is added`);
};

const updatebook = async (req, res) => {
  const id = req.params.id;

  const {
    title,
    author,
    year,
    imageURL,
    description,
    rate,
    count,
    longdescription,
  } = req.body;
  await pool.query(
    "UPDATE book SET title = $1 ,author=$2 ,year=$3 ,imageURL=$4 ,description=$5 ,rate=$6 ,count=$7 ,longdescription=$8  WHERE id = $9",
    [
      title,
      author,
      year,
      imageURL,
      description,
      rate,
      count,
      longdescription,
      id,
    ]
  );
  res.status(200).send(`book updated`);
};

const deletebook = async (req, res) => {
  const id = req.params.id;
  await pool.query("DELETE FROM book WHERE id = $1", [id]);
  res.status(200).send(`deleted book successfully`);
};

module.exports = { addbook, updatebook, deletebook };

import { getDBConnection } from "../db/db.js";

export async function getGenres(req, res) {
  const db = await getDBConnection();

  try {
    const genresData = await db.all("SELECT DISTINCT genre FROM products");

    const genres = genresData.map((item) => item.genre);

    res.json(genres);
    console.log(genres);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch genres", details: err.message });
  }
}

export async function getProducts(req, res) {
  try {
    const db = await getDBConnection();
    let sql = "SELECT * FROM products";
    let params = [];
    const { genre, search } = req.query;
    if (genre) {
      sql += " WHERE genre = ?";
      params.push(genre);
    } else if (search) {
      sql += " WHERE title LIKE ? OR artist LIKE ? OR genre LIKE ?";
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }
    const products = await db.all(sql, params);

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products", details: err.message });
  }
}

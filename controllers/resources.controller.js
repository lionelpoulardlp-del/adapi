import { pool } from "../db/client.js";

const VALID_TYPES = ["guide", "video", "exercice", "projet"];

export async function getAllResources(req, res) {
  try {
    const result = await pool.query("SELECT * FROM resources ORDER BY id");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function getResourceById(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM resources WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Resource introuvable" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function createResource(req, res) {
  try {
    const { title, url, description, type, is_ada, theme_id } = req.body;
    if (!title || !url || !type) {
      return res.status(400).json({ error: "Les champs title, url et type sont requis" });
    }
    if (!VALID_TYPES.includes(type)) {
      return res.status(400).json({ error: `Le type doit être : ${VALID_TYPES.join(", ")}` });
    }
    const result = await pool.query(
      "INSERT INTO resources (title, url, description, type, is_ada, theme_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [title, url, description ?? null, type, is_ada ?? false, theme_id ?? null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function updateResource(req, res) {
  try {
    const { id } = req.params;
    const { title, url, description, type, is_ada, theme_id } = req.body;
    if (type && !VALID_TYPES.includes(type)) {
      return res.status(400).json({ error: `Le type doit être : ${VALID_TYPES.join(", ")}` });
    }
    const current = await pool.query("SELECT * FROM resources WHERE id = $1", [id]);
    if (current.rowCount === 0) {
      return res.status(404).json({ error: "Resource introuvable" });
    }
    const row = current.rows[0];
    const result = await pool.query(
      "UPDATE resources SET title=$1, url=$2, description=$3, type=$4, is_ada=$5, theme_id=$6 WHERE id=$7 RETURNING *",
      [
        title ?? row.title,
        url ?? row.url,
        description ?? row.description,
        type ?? row.type,
        is_ada ?? row.is_ada,
        theme_id ?? row.theme_id,
        id,
      ]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

export async function deleteResource(req, res) {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM resources WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Resource introuvable" });
    }
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur serveur" });
  }
}

import express from "express";
import db from "#db/client";

const router = express.Router();

function isValidId(id) {
  const num = Number(id);
  return Number.isInteger(num) && num > 0;
}

router.get("/", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM employees");
  res.status(200).json(rows);
});

router.post("/", async (req, res) => {
  const { name, birthday, salary } = req.body || {};
  if (!req.body) return res.sendStatus(400);
  if (!name || !birthday || salary == null) return res.sendStatus(400);

  const { rows } = await db.query(
    `
    INSERT INTO employees (name, birthday, salary)
    VALUES ($1, $2, $3)
    RETURNING *;
    `,
    [name, birthday, salary]
  );

  res.status(201).json(rows[0]);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.sendStatus(400);

  const { rows } = await db.query(
    `
    SELECT *
    FROM employees
    WHERE id = $1;
    `,
    [id]
  );

  if (rows.length === 0) return res.sendStatus(404);
  res.status(200).json(rows[0]);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) return res.sendStatus(400);

  const { rows } = await db.query(
    `
    DELETE FROM employees
    WHERE id = $1
    RETURNING *;
    `,
    [id]
  );

  if (rows.length === 0) return res.sendStatus(404);
  res.sendStatus(204);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, birthday, salary } = req.body || {};
  if (!req.body) return res.sendStatus(400);
  if (!name || !birthday || salary == null) return res.sendStatus(400);
  if (!isValidId(id)) return res.sendStatus(400);

  const { rows } = await db.query(
    `
    UPDATE employees
    SET name = $2,
        birthday = $3,
        salary = $4
    WHERE id = $1
    RETURNING *;
    `,
    [id, name, birthday, salary]
  );

  if (rows.length === 0) return res.sendStatus(404);
  res.status(200).json(rows[0]);
});

export default router;

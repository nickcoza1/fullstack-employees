import "dotenv/config";
import db from "./client.js";

const employees = [
  { name: "Alice Johnson", birthday: "1990-01-05", salary: 65000 },
  { name: "Bob Smith", birthday: "1988-03-12", salary: 72000 },
  { name: "Carol Davis", birthday: "1995-07-22", salary: 58000 },
  { name: "David Lee", birthday: "1992-11-30", salary: 61000 },
  { name: "Emma Wilson", birthday: "1985-06-15", salary: 80000 },
  { name: "Frank Miller", birthday: "1993-09-09", salary: 59000 },
  { name: "Grace Taylor", birthday: "1991-04-18", salary: 67000 },
  { name: "Henry Brown", birthday: "1989-12-25", salary: 74000 },
  { name: "Ivy Martinez", birthday: "1994-02-28", salary: 62000 },
  { name: "Jack Thompson", birthday: "1987-08-03", salary: 83000 },
];

async function seed() {
  try {
    await db.connect();

    // drop + create table
    await db.query(`
      DROP TABLE IF EXISTS employees;
      CREATE TABLE employees (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        birthday DATE NOT NULL,
        salary INTEGER NOT NULL
      );
    `);

    // insert rows
    for (const emp of employees) {
      await db.query(
        `INSERT INTO employees (name, birthday, salary)
         VALUES ($1, $2, $3);`,
        [emp.name, emp.birthday, emp.salary]
      );
    }

    console.log("✅ Seeded employees table.");
  } catch (err) {
    console.error("❌ Error seeding:", err);
  } finally {
    await db.end();
  }
}

seed();

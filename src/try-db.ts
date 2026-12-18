import { pool } from "./db";

async function main() {
    const res = await pool.query("SELECT 1 AS ok");
    console.log(res.rows);
    await pool.end(); // close connections so the script can exit
}

main();
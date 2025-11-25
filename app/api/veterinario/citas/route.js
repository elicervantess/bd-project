import { pool } from "../../../../lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const vetId = searchParams.get("v");

  try {
    const res = await pool.query(
      `SELECT c.id_cita, c.fecha, c.motivo, c.estado, m.nombre AS mascota
       FROM cita c
       JOIN mascota m ON c.id_mascota = m.id_mascota
       WHERE c.id_veterinario = $1`,
      [Number(vetId)]
    );

    return new Response(JSON.stringify(res.rows), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response("Error al obtener citas", { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

// GET - Obtener todas las citas
export async function GET(request: NextRequest) {
  try {
    const result = await pool.query(`
      SELECT 
        c.id_cita,
        c.fecha,
        c.motivo,
        c.estado,
        c.id_veterinario,
        c.id_mascota,
        v.nombres as vet_nombres,
        v.apellidos as vet_apellidos,
        v.especialidad,
        m.nombre as mascota_nombre,
        m.especie,
        m.raza,
        d.nombres as dueno_nombres,
        d.apellidos as dueno_apellidos,
        d.telefono as dueno_telefono
      FROM cita c
      INNER JOIN veterinario v ON c.id_veterinario = v.id_veterinario
      INNER JOIN mascota m ON c.id_mascota = m.id_mascota
      INNER JOIN dueno d ON m.dni = d.dni
      ORDER BY c.fecha DESC
    `);

    const citas = result.rows.map((row: any) => ({
      id: row.id_cita,
      fecha: row.fecha,
      motivo: row.motivo,
      estado: row.estado,
      veterinario: {
        id: row.id_veterinario,
        nombres: row.vet_nombres,
        apellidos: row.vet_apellidos,
        especialidad: row.especialidad
      },
      mascota: {
        id: row.id_mascota,
        nombre: row.mascota_nombre,
        especie: row.especie,
        raza: row.raza
      },
      dueno: {
        nombres: row.dueno_nombres,
        apellidos: row.dueno_apellidos,
        telefono: row.dueno_telefono
      }
    }));

    return NextResponse.json({
      success: true,
      data: citas,
      total: citas.length,
    });
  } catch (error) {
    console.error('Error al obtener citas:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener citas' },
      { status: 500 }
    );
  }
}

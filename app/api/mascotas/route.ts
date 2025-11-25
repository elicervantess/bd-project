import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

// GET - Obtener todas las mascotas
export async function GET(request: NextRequest) {
  try {
    const result = await pool.query(`
      SELECT 
        m.id_mascota,
        m.nombre,
        m.especie,
        m.raza,
        m.color,
        m.sexo,
        m.fecha_nacimiento,
        d.dni,
        d.nombres as dueno_nombres,
        d.apellidos as dueno_apellidos,
        d.telefono as dueno_telefono,
        d.email as dueno_email
      FROM mascota m
      INNER JOIN dueno d ON m.dni = d.dni
      ORDER BY m.nombre
    `);

    const mascotas = result.rows.map((row: any) => ({
      id: row.id_mascota,
      nombre: row.nombre,
      especie: row.especie,
      raza: row.raza,
      color: row.color,
      sexo: row.sexo,
      fechaNacimiento: row.fecha_nacimiento,
      dueno: {
        dni: row.dni,
        nombres: row.dueno_nombres,
        apellidos: row.dueno_apellidos,
        telefono: row.dueno_telefono,
        email: row.dueno_email
      }
    }));

    return NextResponse.json({
      success: true,
      data: mascotas,
      total: mascotas.length,
    });
  } catch (error) {
    console.error('Error al obtener mascotas:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener mascotas' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

// GET - Obtener todos los veterinarios
export async function GET(request: NextRequest) {
  try {
    const result = await pool.query(`
      SELECT 
        id_veterinario,
        nombres,
        apellidos,
        telefono,
        especialidad
      FROM veterinario
      ORDER BY apellidos, nombres
    `);

    const veterinarios = result.rows.map((row: any) => ({
      id: row.id_veterinario,
      nombres: row.nombres,
      apellidos: row.apellidos,
      telefono: row.telefono,
      especialidad: row.especialidad
    }));

    return NextResponse.json({
      success: true,
      data: veterinarios,
      total: veterinarios.length,
    });
  } catch (error) {
    console.error('Error al obtener veterinarios:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener veterinarios' },
      { status: 500 }
    );
  }
}

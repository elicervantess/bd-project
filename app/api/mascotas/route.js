import { pool, query } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET - Obtener todas las mascotas
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const nombre = searchParams.get('nombre');
    
    let sql = 'SELECT * FROM mascotas';
    let params = [];
    
    if (nombre) {
      sql += ' WHERE nombre ILIKE $1';
      params = [`%${nombre}%`];
    }
    
    sql += ' ORDER BY id DESC';
    
    const result = await query(sql, params);
    
    return NextResponse.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
    
  } catch (error) {
    console.error('Error al obtener mascotas:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener mascotas' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva mascota
export async function POST(request) {
  try {
    const body = await request.json();
    const { nombre, especie, raza, edad, dueno } = body;
    
    // Validación
    if (!nombre || !especie || !dueno) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }
    
    const sql = `
      INSERT INTO mascotas (nombre, especie, raza, edad, dueno, fecha_registro)
      VALUES ($1, $2, $3, $4, $5, NOW())
      RETURNING *
    `;
    
    const result = await query(sql, [nombre, especie, raza, edad, dueno]);
    
    return NextResponse.json({
      success: true,
      data: result.rows[0]
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error al crear mascota:', error);
    return NextResponse.json(
      { success: false, error: 'Error al crear mascota' },
      { status: 500 }
    );
  }
}

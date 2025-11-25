import { pool, query } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET - Obtener mascota por ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    const sql = 'SELECT * FROM mascotas WHERE id = $1';
    const result = await query(sql, [id]);
    
    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Mascota no encontrada' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: result.rows[0]
    });
    
  } catch (error) {
    console.error('Error al obtener mascota:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener mascota' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar mascota
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { nombre, especie, raza, edad, dueno } = body;
    
    const sql = `
      UPDATE mascotas 
      SET nombre = $1, especie = $2, raza = $3, edad = $4, dueno = $5, updated_at = NOW()
      WHERE id = $6
      RETURNING *
    `;
    
    const result = await query(sql, [nombre, especie, raza, edad, dueno, id]);
    
    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Mascota no encontrada' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: result.rows[0]
    });
    
  } catch (error) {
    console.error('Error al actualizar mascota:', error);
    return NextResponse.json(
      { success: false, error: 'Error al actualizar mascota' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar mascota
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    
    const sql = 'DELETE FROM mascotas WHERE id = $1 RETURNING *';
    const result = await query(sql, [id]);
    
    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Mascota no encontrada' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Mascota eliminada correctamente'
    });
    
  } catch (error) {
    console.error('Error al eliminar mascota:', error);
    return NextResponse.json(
      { success: false, error: 'Error al eliminar mascota' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

// GET - Obtener todos los historiales médicos
export async function GET(request: NextRequest) {
  try {
    const result = await pool.query(`
      SELECT 
        h.id_historial,
        h.peso,
        h.observaciones,
        h.id_vacuna,
        h.id_cita,
        h.id_mascota,
        m.nombre as mascota_nombre,
        m.especie,
        m.raza,
        v.nombre as vacuna_nombre,
        c.fecha as fecha_cita,
        c.motivo as motivo_cita,
        d.nombres as dueno_nombres,
        d.apellidos as dueno_apellidos
      FROM historialmedico h
      INNER JOIN mascota m ON h.id_mascota = m.id_mascota
      LEFT JOIN vacuna v ON h.id_vacuna = v.id_vacuna
      LEFT JOIN cita c ON h.id_cita = c.id_cita
      INNER JOIN dueno d ON m.dni = d.dni
      ORDER BY h.id_historial DESC
    `);

    const historiales = result.rows.map((row: any) => ({
      id: row.id_historial,
      peso: row.peso,
      observaciones: row.observaciones,
      mascota: {
        id: row.id_mascota,
        nombre: row.mascota_nombre,
        especie: row.especie,
        raza: row.raza
      },
      vacuna: row.vacuna_nombre ? {
        id: row.id_vacuna,
        nombre: row.vacuna_nombre
      } : null,
      cita: row.fecha_cita ? {
        id: row.id_cita,
        fecha: row.fecha_cita,
        motivo: row.motivo_cita
      } : null,
      dueno: {
        nombres: row.dueno_nombres,
        apellidos: row.dueno_apellidos
      }
    }));

    return NextResponse.json({
      success: true,
      data: historiales,
      total: historiales.length,
    });
  } catch (error) {
    console.error('Error al obtener historiales médicos:', error);
    return NextResponse.json(
      { success: false, error: 'Error al obtener historiales médicos' },
      { status: 500 }
    );
  }
}

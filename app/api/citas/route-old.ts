import { NextRequest, NextResponse } from 'next/server';

// Mock database
let citas = [
  {
    id: 1,
    mascotaId: 1,
    mascota: 'Max',
    veterinarioId: 1,
    veterinario: 'Dr. García',
    fecha: '2024-11-25',
    hora: '10:00',
    tipo: 'consulta',
    motivo: 'Revisión general',
    estado: 'pendiente',
  },
  {
    id: 2,
    mascotaId: 2,
    mascota: 'Luna',
    veterinarioId: 2,
    veterinario: 'Dra. Martínez',
    fecha: '2024-11-26',
    hora: '14:30',
    tipo: 'vacunacion',
    motivo: 'Vacuna antirrábica',
    estado: 'confirmada',
  },
];

// GET - Obtener todas las citas
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const fecha = searchParams.get('fecha');
    const estado = searchParams.get('estado');
    const mascotaId = searchParams.get('mascotaId');

    let filtered = citas;

    if (fecha) {
      filtered = filtered.filter((c) => c.fecha === fecha);
    }

    if (estado) {
      filtered = filtered.filter(
        (c) => c.estado.toLowerCase() === estado.toLowerCase()
      );
    }

    if (mascotaId) {
      filtered = filtered.filter((c) => c.mascotaId === parseInt(mascotaId));
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      total: filtered.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al obtener citas' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva cita
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validación básica
    if (
      !body.mascotaId ||
      !body.veterinarioId ||
      !body.fecha ||
      !body.hora ||
      !body.motivo
    ) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Validar conflicto de horario
    const conflicto = citas.find(
      (c) =>
        c.fecha === body.fecha &&
        c.hora === body.hora &&
        c.veterinarioId === body.veterinarioId &&
        c.estado !== 'cancelada'
    );

    if (conflicto) {
      return NextResponse.json(
        {
          success: false,
          error: 'El veterinario ya tiene una cita en ese horario',
        },
        { status: 409 }
      );
    }

    const newCita = {
      id: citas.length + 1,
      ...body,
      estado: 'pendiente',
    };

    citas.push(newCita);

    return NextResponse.json(
      {
        success: true,
        data: newCita,
        message: 'Cita agendada exitosamente',
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al crear cita' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar cita
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    const index = citas.findIndex((c) => c.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, error: 'Cita no encontrada' },
        { status: 404 }
      );
    }

    citas[index] = { ...citas[index], ...updateData };

    return NextResponse.json({
      success: true,
      data: citas[index],
      message: 'Cita actualizada exitosamente',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al actualizar cita' },
      { status: 500 }
    );
  }
}

// DELETE - Cancelar/Eliminar cita
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = parseInt(searchParams.get('id') || '0');

    const index = citas.findIndex((c) => c.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, error: 'Cita no encontrada' },
        { status: 404 }
      );
    }

    // Marcar como cancelada en lugar de eliminar
    citas[index].estado = 'cancelada';

    return NextResponse.json({
      success: true,
      message: 'Cita cancelada exitosamente',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al cancelar cita' },
      { status: 500 }
    );
  }
}

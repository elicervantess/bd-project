import { NextRequest, NextResponse } from 'next/server';

// Mock database
let veterinarios = [
  {
    id: 1,
    nombre: 'García Rodríguez',
    especialidad: 'Cirugía General',
    telefono: '+52 123 456 7890',
    email: 'garcia@vetcare.com',
    experiencia: 12,
    disponible: true,
    horario: 'Lun-Vie 9:00-18:00',
  },
  {
    id: 2,
    nombre: 'Martínez López',
    especialidad: 'Medicina Interna',
    telefono: '+52 123 456 7891',
    email: 'martinez@vetcare.com',
    experiencia: 8,
    disponible: true,
    horario: 'Lun-Sáb 10:00-19:00',
  },
  {
    id: 3,
    nombre: 'López Fernández',
    especialidad: 'Animales Exóticos',
    telefono: '+52 123 456 7892',
    email: 'lopez@vetcare.com',
    experiencia: 15,
    disponible: false,
    horario: 'Mar-Vie 8:00-16:00',
  },
];

// GET - Obtener todos los veterinarios
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const especialidad = searchParams.get('especialidad');
    const disponible = searchParams.get('disponible');

    let filtered = veterinarios;

    if (especialidad) {
      filtered = filtered.filter((v) =>
        v.especialidad.toLowerCase().includes(especialidad.toLowerCase())
      );
    }

    if (disponible !== null) {
      filtered = filtered.filter(
        (v) => v.disponible === (disponible === 'true')
      );
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      total: filtered.length,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al obtener veterinarios' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo veterinario
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validación básica
    if (
      !body.nombre ||
      !body.especialidad ||
      !body.telefono ||
      !body.email
    ) {
      return NextResponse.json(
        { success: false, error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Validar email único
    const emailExiste = veterinarios.find((v) => v.email === body.email);
    if (emailExiste) {
      return NextResponse.json(
        { success: false, error: 'El email ya está registrado' },
        { status: 409 }
      );
    }

    const newVeterinario = {
      id: veterinarios.length + 1,
      ...body,
      disponible: true,
    };

    veterinarios.push(newVeterinario);

    return NextResponse.json(
      {
        success: true,
        data: newVeterinario,
        message: 'Veterinario registrado exitosamente',
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al crear veterinario' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar veterinario
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    const index = veterinarios.findIndex((v) => v.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, error: 'Veterinario no encontrado' },
        { status: 404 }
      );
    }

    veterinarios[index] = { ...veterinarios[index], ...updateData };

    return NextResponse.json({
      success: true,
      data: veterinarios[index],
      message: 'Veterinario actualizado exitosamente',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al actualizar veterinario' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar veterinario
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = parseInt(searchParams.get('id') || '0');

    const index = veterinarios.findIndex((v) => v.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, error: 'Veterinario no encontrado' },
        { status: 404 }
      );
    }

    veterinarios.splice(index, 1);

    return NextResponse.json({
      success: true,
      message: 'Veterinario eliminado exitosamente',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Error al eliminar veterinario' },
      { status: 500 }
    );
  }
}

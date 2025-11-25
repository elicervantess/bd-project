'use client';

interface Veterinario {
  id: number;
  nombre: string;
  especialidad: string;
  telefono: string;
  email: string;
  experiencia: number;
  disponible: boolean;
  foto?: string;
  horario?: string;
}

interface VeterinarioCardProps {
  veterinario: Veterinario;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onContact?: (id: number) => void;
}

export default function VeterinarioCard({
  veterinario,
  onEdit,
  onDelete,
  onContact,
}: VeterinarioCardProps) {
  return (
    <div className="card p-6 group animate-scale-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gradient-to-br from-vet-blue-500 to-vet-cyan-400 rounded-2xl flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform duration-300">
            👨‍⚕️
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              Dr. {veterinario.nombre}
            </h3>
            <p className="text-sm text-vet-blue-600 font-semibold">
              {veterinario.especialidad}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {veterinario.experiencia} años de experiencia
            </p>
          </div>
        </div>
        <span
          className={`badge ${
            veterinario.disponible
              ? 'badge-success'
              : 'badge-danger'
          }`}
        >
          {veterinario.disponible ? '✓ Disponible' : '⏸️ No Disponible'}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center text-gray-600">
          <span className="mr-2">📞</span>
          <span className="text-sm">
            <strong>Teléfono:</strong> {veterinario.telefono}
          </span>
        </div>
        <div className="flex items-center text-gray-600">
          <span className="mr-2">📧</span>
          <span className="text-sm truncate">
            <strong>Email:</strong> {veterinario.email}
          </span>
        </div>
        {veterinario.horario && (
          <div className="flex items-center text-gray-600">
            <span className="mr-2">🕐</span>
            <span className="text-sm">
              <strong>Horario:</strong> {veterinario.horario}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
        <button
          onClick={() => onContact?.(veterinario.id)}
          className="flex-1 py-2 px-4 bg-gradient-to-r from-vet-blue-600 to-vet-cyan-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
        >
          💬 Contactar
        </button>
        <button
          onClick={() => onEdit?.(veterinario.id)}
          className="py-2 px-4 bg-vet-cyan-50 text-vet-cyan-600 rounded-lg font-medium hover:bg-vet-cyan-100 transition-colors duration-200"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete?.(veterinario.id)}
          className="py-2 px-4 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors duration-200"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

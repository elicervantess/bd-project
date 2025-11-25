'use client';

interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  dueño: string;
  foto?: string;
  ultimaVisita?: string;
  estado?: 'saludable' | 'tratamiento' | 'revision';
}

interface MascotaCardProps {
  mascota: Mascota;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
  onViewHistory?: (id: number) => void;
}

export default function MascotaCard({
  mascota,
  onEdit,
  onDelete,
  onViewHistory,
}: MascotaCardProps) {
  const getEspecieEmoji = (especie: string) => {
    const especies: { [key: string]: string } = {
      perro: '🐕',
      gato: '🐈',
      conejo: '🐰',
      ave: '🦜',
      hamster: '🐹',
      pez: '🐠',
      reptil: '🦎',
    };
    return especies[especie.toLowerCase()] || '🐾';
  };

  const getEstadoBadge = (estado?: string) => {
    switch (estado) {
      case 'saludable':
        return <span className="badge badge-success">✓ Saludable</span>;
      case 'tratamiento':
        return <span className="badge badge-warning">⚕️ En Tratamiento</span>;
      case 'revision':
        return <span className="badge badge-info">🔍 Revisión</span>;
      default:
        return null;
    }
  };

  return (
    <div className="card p-6 group animate-scale-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-vet-blue-100 to-vet-cyan-100 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
            {getEspecieEmoji(mascota.especie)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              {mascota.nombre}
            </h3>
            <p className="text-sm text-gray-500">
              {mascota.raza} • {mascota.edad}{' '}
              {mascota.edad === 1 ? 'año' : 'años'}
            </p>
          </div>
        </div>
        {getEstadoBadge(mascota.estado)}
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center text-gray-600">
          <span className="mr-2">👤</span>
          <span className="text-sm">
            <strong>Dueño:</strong> {mascota.dueño}
          </span>
        </div>
        <div className="flex items-center text-gray-600">
          <span className="mr-2">🏥</span>
          <span className="text-sm">
            <strong>Especie:</strong> {mascota.especie}
          </span>
        </div>
        {mascota.ultimaVisita && (
          <div className="flex items-center text-gray-600">
            <span className="mr-2">📅</span>
            <span className="text-sm">
              <strong>Última visita:</strong> {mascota.ultimaVisita}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
        <button
          onClick={() => onViewHistory?.(mascota.id)}
          className="flex-1 py-2 px-4 bg-vet-blue-50 text-vet-blue-600 rounded-lg font-medium hover:bg-vet-blue-100 transition-colors duration-200"
        >
          📋 Historial
        </button>
        <button
          onClick={() => onEdit?.(mascota.id)}
          className="py-2 px-4 bg-vet-cyan-50 text-vet-cyan-600 rounded-lg font-medium hover:bg-vet-cyan-100 transition-colors duration-200"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete?.(mascota.id)}
          className="py-2 px-4 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors duration-200"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';

interface FormularioCitaProps {
  onSubmit: (data: CitaFormData) => void;
  onCancel: () => void;
  initialData?: Partial<CitaFormData>;
}

interface CitaFormData {
  mascotaId: string;
  veterinarioId: string;
  fecha: string;
  hora: string;
  motivo: string;
  tipo: 'consulta' | 'cirugia' | 'vacunacion' | 'revision' | 'emergencia';
  notas?: string;
}

export default function FormularioCita({
  onSubmit,
  onCancel,
  initialData,
}: FormularioCitaProps) {
  const [formData, setFormData] = useState<CitaFormData>({
    mascotaId: initialData?.mascotaId || '',
    veterinarioId: initialData?.veterinarioId || '',
    fecha: initialData?.fecha || '',
    hora: initialData?.hora || '',
    motivo: initialData?.motivo || '',
    tipo: initialData?.tipo || 'consulta',
    notas: initialData?.notas || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CitaFormData, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CitaFormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CitaFormData, string>> = {};

    if (!formData.mascotaId) newErrors.mascotaId = 'Selecciona una mascota';
    if (!formData.veterinarioId) newErrors.veterinarioId = 'Selecciona un veterinario';
    if (!formData.fecha) newErrors.fecha = 'La fecha es requerida';
    if (!formData.hora) newErrors.hora = 'La hora es requerida';
    if (!formData.motivo.trim()) newErrors.motivo = 'El motivo es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="card p-8 max-w-2xl mx-auto animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold gradient-text">
          {initialData ? '✏️ Editar Cita' : '📅 Nueva Cita'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Mascota */}
        <div>
          <label className="input-label">🐾 Mascota *</label>
          <select
            name="mascotaId"
            value={formData.mascotaId}
            onChange={handleChange}
            className={`input-field ${errors.mascotaId ? 'border-red-500' : ''}`}
          >
            <option value="">Seleccionar mascota...</option>
            <option value="1">Max (Perro)</option>
            <option value="2">Luna (Gato)</option>
            <option value="3">Rocky (Perro)</option>
          </select>
          {errors.mascotaId && (
            <p className="text-red-500 text-xs mt-1">{errors.mascotaId}</p>
          )}
        </div>

        {/* Veterinario */}
        <div>
          <label className="input-label">👨‍⚕️ Veterinario *</label>
          <select
            name="veterinarioId"
            value={formData.veterinarioId}
            onChange={handleChange}
            className={`input-field ${errors.veterinarioId ? 'border-red-500' : ''}`}
          >
            <option value="">Seleccionar veterinario...</option>
            <option value="1">Dr. García (Cirugía)</option>
            <option value="2">Dra. Martínez (General)</option>
            <option value="3">Dr. López (Exóticos)</option>
          </select>
          {errors.veterinarioId && (
            <p className="text-red-500 text-xs mt-1">{errors.veterinarioId}</p>
          )}
        </div>

        {/* Tipo de Cita */}
        <div>
          <label className="input-label">🏥 Tipo de Cita *</label>
          <select
            name="tipo"
            value={formData.tipo}
            onChange={handleChange}
            className="input-field"
          >
            <option value="consulta">🩺 Consulta General</option>
            <option value="cirugia">🔪 Cirugía</option>
            <option value="vacunacion">💉 Vacunación</option>
            <option value="revision">🔍 Revisión</option>
            <option value="emergencia">🚨 Emergencia</option>
          </select>
        </div>

        {/* Fecha y Hora */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="input-label">📅 Fecha *</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              className={`input-field ${errors.fecha ? 'border-red-500' : ''}`}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.fecha && (
              <p className="text-red-500 text-xs mt-1">{errors.fecha}</p>
            )}
          </div>

          <div>
            <label className="input-label">🕐 Hora *</label>
            <input
              type="time"
              name="hora"
              value={formData.hora}
              onChange={handleChange}
              className={`input-field ${errors.hora ? 'border-red-500' : ''}`}
            />
            {errors.hora && (
              <p className="text-red-500 text-xs mt-1">{errors.hora}</p>
            )}
          </div>
        </div>

        {/* Motivo */}
        <div>
          <label className="input-label">📝 Motivo de la Cita *</label>
          <input
            type="text"
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            className={`input-field ${errors.motivo ? 'border-red-500' : ''}`}
            placeholder="Ej: Vacunación anual"
          />
          {errors.motivo && (
            <p className="text-red-500 text-xs mt-1">{errors.motivo}</p>
          )}
        </div>

        {/* Notas */}
        <div>
          <label className="input-label">💬 Notas Adicionales</label>
          <textarea
            name="notas"
            value={formData.notas}
            onChange={handleChange}
            className="input-field"
            rows={3}
            placeholder="Información adicional sobre la cita..."
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
          >
            Cancelar
          </button>
          <button type="submit" className="btn-primary">
            {initialData ? '💾 Guardar Cambios' : '📅 Agendar Cita'}
          </button>
        </div>
      </form>
    </div>
  );
}

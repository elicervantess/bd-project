'use client';

import { useState } from 'react';

interface FormularioHistorialProps {
  onSubmit: (data: HistorialFormData) => void;
  onCancel: () => void;
  mascotaId: number;
  initialData?: Partial<HistorialFormData>;
}

interface HistorialFormData {
  fecha: string;
  tipo: 'consulta' | 'cirugia' | 'vacunacion' | 'analisis' | 'tratamiento';
  veterinario: string;
  diagnostico: string;
  tratamiento: string;
  medicamentos?: string;
  proximaCita?: string;
  peso?: number;
  temperatura?: number;
  notas?: string;
}

export default function FormularioHistorial({
  onSubmit,
  onCancel,
  mascotaId,
  initialData,
}: FormularioHistorialProps) {
  const [formData, setFormData] = useState<HistorialFormData>({
    fecha: initialData?.fecha || new Date().toISOString().split('T')[0],
    tipo: initialData?.tipo || 'consulta',
    veterinario: initialData?.veterinario || '',
    diagnostico: initialData?.diagnostico || '',
    tratamiento: initialData?.tratamiento || '',
    medicamentos: initialData?.medicamentos || '',
    proximaCita: initialData?.proximaCita || '',
    peso: initialData?.peso || undefined,
    temperatura: initialData?.temperatura || undefined,
    notas: initialData?.notas || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof HistorialFormData, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof HistorialFormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof HistorialFormData, string>> = {};

    if (!formData.fecha) newErrors.fecha = 'La fecha es requerida';
    if (!formData.veterinario.trim()) newErrors.veterinario = 'El veterinario es requerido';
    if (!formData.diagnostico.trim()) newErrors.diagnostico = 'El diagnóstico es requerido';
    if (!formData.tratamiento.trim()) newErrors.tratamiento = 'El tratamiento es requerido';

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
    <div className="card p-8 max-w-3xl mx-auto animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold gradient-text">
          {initialData ? '✏️ Editar Registro' : '📋 Nuevo Registro Médico'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Fecha y Tipo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="input-label">📅 Fecha *</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              className={`input-field ${errors.fecha ? 'border-red-500' : ''}`}
            />
            {errors.fecha && (
              <p className="text-red-500 text-xs mt-1">{errors.fecha}</p>
            )}
          </div>

          <div>
            <label className="input-label">🏥 Tipo de Visita *</label>
            <select
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              className="input-field"
            >
              <option value="consulta">🩺 Consulta</option>
              <option value="cirugia">🔪 Cirugía</option>
              <option value="vacunacion">💉 Vacunación</option>
              <option value="analisis">🔬 Análisis</option>
              <option value="tratamiento">💊 Tratamiento</option>
            </select>
          </div>
        </div>

        {/* Veterinario */}
        <div>
          <label className="input-label">👨‍⚕️ Veterinario *</label>
          <input
            type="text"
            name="veterinario"
            value={formData.veterinario}
            onChange={handleChange}
            className={`input-field ${errors.veterinario ? 'border-red-500' : ''}`}
            placeholder="Ej: Dr. García"
          />
          {errors.veterinario && (
            <p className="text-red-500 text-xs mt-1">{errors.veterinario}</p>
          )}
        </div>

        {/* Peso y Temperatura */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="input-label">⚖️ Peso (kg)</label>
            <input
              type="number"
              name="peso"
              value={formData.peso || ''}
              onChange={handleChange}
              className="input-field"
              min="0"
              step="0.1"
              placeholder="Ej: 5.5"
            />
          </div>

          <div>
            <label className="input-label">🌡️ Temperatura (°C)</label>
            <input
              type="number"
              name="temperatura"
              value={formData.temperatura || ''}
              onChange={handleChange}
              className="input-field"
              min="0"
              step="0.1"
              placeholder="Ej: 38.5"
            />
          </div>
        </div>

        {/* Diagnóstico */}
        <div>
          <label className="input-label">🔍 Diagnóstico *</label>
          <textarea
            name="diagnostico"
            value={formData.diagnostico}
            onChange={handleChange}
            className={`input-field ${errors.diagnostico ? 'border-red-500' : ''}`}
            rows={3}
            placeholder="Descripción del diagnóstico..."
          />
          {errors.diagnostico && (
            <p className="text-red-500 text-xs mt-1">{errors.diagnostico}</p>
          )}
        </div>

        {/* Tratamiento */}
        <div>
          <label className="input-label">💊 Tratamiento *</label>
          <textarea
            name="tratamiento"
            value={formData.tratamiento}
            onChange={handleChange}
            className={`input-field ${errors.tratamiento ? 'border-red-500' : ''}`}
            rows={3}
            placeholder="Descripción del tratamiento aplicado..."
          />
          {errors.tratamiento && (
            <p className="text-red-500 text-xs mt-1">{errors.tratamiento}</p>
          )}
        </div>

        {/* Medicamentos */}
        <div>
          <label className="input-label">💉 Medicamentos</label>
          <input
            type="text"
            name="medicamentos"
            value={formData.medicamentos}
            onChange={handleChange}
            className="input-field"
            placeholder="Ej: Amoxicilina 500mg, 2 veces al día"
          />
        </div>

        {/* Próxima Cita */}
        <div>
          <label className="input-label">📆 Próxima Cita</label>
          <input
            type="date"
            name="proximaCita"
            value={formData.proximaCita}
            onChange={handleChange}
            className="input-field"
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {/* Notas */}
        <div>
          <label className="input-label">📝 Notas Adicionales</label>
          <textarea
            name="notas"
            value={formData.notas}
            onChange={handleChange}
            className="input-field"
            rows={3}
            placeholder="Observaciones adicionales..."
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
            {initialData ? '💾 Guardar Cambios' : '📋 Guardar Registro'}
          </button>
        </div>
      </form>
    </div>
  );
}

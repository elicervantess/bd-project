'use client';

import { useState } from 'react';

interface FormularioMascotaProps {
  onSubmit: (data: MascotaFormData) => void;
  onCancel: () => void;
  initialData?: Partial<MascotaFormData>;
}

interface MascotaFormData {
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  dueño: string;
  telefono: string;
  email: string;
  peso?: number;
  alergias?: string;
  notas?: string;
}

export default function FormularioMascota({
  onSubmit,
  onCancel,
  initialData,
}: FormularioMascotaProps) {
  const [formData, setFormData] = useState<MascotaFormData>({
    nombre: initialData?.nombre || '',
    especie: initialData?.especie || '',
    raza: initialData?.raza || '',
    edad: initialData?.edad || 0,
    dueño: initialData?.dueño || '',
    telefono: initialData?.telefono || '',
    email: initialData?.email || '',
    peso: initialData?.peso || undefined,
    alergias: initialData?.alergias || '',
    notas: initialData?.notas || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof MascotaFormData, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof MascotaFormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof MascotaFormData, string>> = {};

    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!formData.especie) newErrors.especie = 'La especie es requerida';
    if (!formData.raza.trim()) newErrors.raza = 'La raza es requerida';
    if (formData.edad <= 0) newErrors.edad = 'La edad debe ser mayor a 0';
    if (!formData.dueño.trim()) newErrors.dueño = 'El nombre del dueño es requerido';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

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
          {initialData ? '✏️ Editar Mascota' : '➕ Nueva Mascota'}
        </h2>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nombre */}
          <div>
            <label className="input-label">
              🐾 Nombre de la Mascota *
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className={`input-field ${errors.nombre ? 'border-red-500' : ''}`}
              placeholder="Ej: Max"
            />
            {errors.nombre && (
              <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>
            )}
          </div>

          {/* Especie */}
          <div>
            <label className="input-label">🏥 Especie *</label>
            <select
              name="especie"
              value={formData.especie}
              onChange={handleChange}
              className={`input-field ${errors.especie ? 'border-red-500' : ''}`}
            >
              <option value="">Seleccionar...</option>
              <option value="Perro">🐕 Perro</option>
              <option value="Gato">🐈 Gato</option>
              <option value="Conejo">🐰 Conejo</option>
              <option value="Ave">🦜 Ave</option>
              <option value="Hamster">🐹 Hamster</option>
              <option value="Pez">🐠 Pez</option>
              <option value="Reptil">🦎 Reptil</option>
            </select>
            {errors.especie && (
              <p className="text-red-500 text-xs mt-1">{errors.especie}</p>
            )}
          </div>

          {/* Raza */}
          <div>
            <label className="input-label">📋 Raza *</label>
            <input
              type="text"
              name="raza"
              value={formData.raza}
              onChange={handleChange}
              className={`input-field ${errors.raza ? 'border-red-500' : ''}`}
              placeholder="Ej: Labrador"
            />
            {errors.raza && (
              <p className="text-red-500 text-xs mt-1">{errors.raza}</p>
            )}
          </div>

          {/* Edad */}
          <div>
            <label className="input-label">🎂 Edad (años) *</label>
            <input
              type="number"
              name="edad"
              value={formData.edad}
              onChange={handleChange}
              className={`input-field ${errors.edad ? 'border-red-500' : ''}`}
              min="0"
              step="1"
            />
            {errors.edad && (
              <p className="text-red-500 text-xs mt-1">{errors.edad}</p>
            )}
          </div>

          {/* Peso */}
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

          {/* Dueño */}
          <div>
            <label className="input-label">👤 Nombre del Dueño *</label>
            <input
              type="text"
              name="dueño"
              value={formData.dueño}
              onChange={handleChange}
              className={`input-field ${errors.dueño ? 'border-red-500' : ''}`}
              placeholder="Ej: Juan Pérez"
            />
            {errors.dueño && (
              <p className="text-red-500 text-xs mt-1">{errors.dueño}</p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label className="input-label">📞 Teléfono *</label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              className={`input-field ${errors.telefono ? 'border-red-500' : ''}`}
              placeholder="Ej: +52 123 456 7890"
            />
            {errors.telefono && (
              <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="input-label">📧 Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`input-field ${errors.email ? 'border-red-500' : ''}`}
              placeholder="Ej: ejemplo@mail.com"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Alergias */}
        <div>
          <label className="input-label">⚠️ Alergias</label>
          <input
            type="text"
            name="alergias"
            value={formData.alergias}
            onChange={handleChange}
            className="input-field"
            placeholder="Ej: Polen, lactosa"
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
            placeholder="Cualquier información adicional..."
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
            {initialData ? '💾 Guardar Cambios' : '➕ Agregar Mascota'}
          </button>
        </div>
      </form>
    </div>
  );
}

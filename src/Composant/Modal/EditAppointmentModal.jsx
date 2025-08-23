// src/components/Modal/EditAppointmentModal.jsx
import React, { useState } from "react";

const EditAppointmentModal = ({ appointment, onClose, onSave }) => {
  const [formData, setFormData] = useState(appointment);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow p-6 w-96">
        <h2 className="text-lg font-bold mb-4">Modifier rendez-vous</h2>

        <input
          name="client"
          value={formData.client}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
          placeholder="Nom du patient"
        />

        <input
          name="medecin"
          value={formData.medecin}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
          placeholder="Nom du médecin"
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
        >
          <option value="En attente">En attente</option>
          <option value="Confirmé">Confirmé</option>
          <option value="Annulé">Annulé</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Sauvegarder
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditAppointmentModal;

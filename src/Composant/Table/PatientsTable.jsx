// Table CRUD Patients

import React, { useState } from "react";
import AddPatientModal from "../Modal/AddPatientModal";
import PatientProfile from "../Profile/Profile";

const PatientsTable = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPatientProfile, setShowPatientProfile] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientsList, setPatientsList] = useState(users || []);

  // Filtrer les patients
  const filteredPatients = patientsList.filter((patient) =>
    patient.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setShowPatientProfile(true);
  };

  const handleDeletePatient = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce patient ?")) {
      setPatientsList((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleAddPatient = (newPatient) => {
    const patient = {
      ...newPatient,
      id: Date.now(),
    };
    setPatientsList((prev) => [...prev, patient]);
    setShowAddModal(false);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Liste des patients</h2>

        <div className="flex gap-4 items-center">
          {/* Barre de recherche */}
          <div className="relative">
            <input
              type="text"
              placeholder="Recherche"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="absolute right-2 top-2 text-white bg-blue-500 p-1 rounded">
              🔍
            </button>
          </div>

          {/* Bouton Ajouter */}
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
          >
            ➕ Ajouter un patient
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-black text-white">
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Nom</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient, index) => (
              <tr
                key={patient.id}
                className={`border-b ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-gray-100`}
              >
                <td className="px-4 py-3">{patient.id}</td>
                <td className="px-4 py-3">{patient.name}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {/* Voir profil */}
                    <button
                      onClick={() => handleViewPatient(patient)}
                      className="w-8 h-8 bg-blue-500 text-white rounded-full hover:bg-blue-600 flex items-center justify-center"
                      title="Voir le patient"
                    >
                      👁️
                    </button>

                    {/* Supprimer */}
                    <button
                      onClick={() => handleDeletePatient(patient.id)}
                      className="w-8 h-8 bg-red-500 text-white rounded-full hover:bg-red-600 flex items-center justify-center"
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredPatients.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun patient trouvé
          </div>
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddPatientModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddPatient}
        />
      )}

      {showPatientProfile && selectedPatient && (
        <PatientProfile
          patient={selectedPatient}
          onClose={() => {
            setShowPatientProfile(false);
            setSelectedPatient(null);
          }}
        />
      )}
    </div>
  );
};

export default PatientsTable;

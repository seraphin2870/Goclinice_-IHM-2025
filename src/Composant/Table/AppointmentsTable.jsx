import React, { useState } from "react";
import AddAppointmentModal from "../Modal/AddAppointmentModal";
import EditAppointmentModal from "../Modal/EditAppointmentModal";
// import PatientProfile from "../Profile/PatientsTable";
import PatientProfile from "../Profile/Profile";

const AppointmentsTable = ({ appointments }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(null);
  const [showPatientProfile, setShowPatientProfile] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [appointmentsList, setAppointmentsList] = useState(appointments || []);

  // 🔎 Filtrage
  const filteredAppointments = appointmentsList.filter(
    (appointment) =>
      appointment.client?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.medecin?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 👁️ Voir patient
  const handleViewPatient = (appointment) => {
    const [prenom, nom] = appointment.client.split(" ");
    const patientInfo = {
      id: appointment.id,
      prenom,
      nom,
      fullName: appointment.client,
      age: Math.floor(Math.random() * 50) + 20,
      sexe: Math.random() > 0.5 ? "Homme" : "Femme",
      cnie: `AB${Math.floor(Math.random() * 1000000)}`,
      mutuelle: "CNSS",
      mobile: `06${Math.floor(Math.random() * 100000000)}`,
      email: `${prenom.toLowerCase()}@email.com`,
      adresse: "123 Rue Example, Casablanca",
    };
    setSelectedPatient(patientInfo);
    setShowPatientProfile(true);
  };

  // ✏️ Modifier
  const handleEditAppointment = (updated) => {
    setAppointmentsList((prev) =>
      prev.map((apt) => (apt.id === updated.id ? updated : apt))
    );
    setShowEditModal(null);
  };

  // 🗑️ Supprimer
  const handleDeleteAppointment = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce rendez-vous ?")) {
      setAppointmentsList((prev) => prev.filter((apt) => apt.id !== id));
    }
  };

  // ➕ Ajouter
  const handleAddAppointment = (newAppointment) => {
    const appointment = {
      ...newAppointment,
      id: Date.now(),
      status: "En attente",
    };
    setAppointmentsList((prev) => [...prev, appointment]);
    setShowAddModal(false);
  };

  // 📊 Statistiques
  const stats = {
    total: appointmentsList.length,
    confirmes: appointmentsList.filter((a) => a.status === "Confirmé").length,
    enAttente: appointmentsList.filter((a) => a.status === "En attente").length,
    annules: appointmentsList.filter((a) => a.status === "Annulé").length,
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Liste des rendez-vous</h2>

        <div className="flex gap-4 items-center">
          {/* Recherche */}
          <input
            type="text"
            placeholder="Recherche"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-4 pr-10 py-2 border border-gray-300 rounded-lg"
          />

          {/* Bouton Ajouter */}
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
          >
            ➕ Ajouter
          </button>
        </div>
      </div>

      {/* 📊 Statistiques */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-gray-100 rounded text-center shadow">
          <p className="text-lg font-bold">{stats.total}</p>
          <p className="text-sm">Total</p>
        </div>
        <div className="p-4 bg-green-100 rounded text-center shadow">
          <p className="text-lg font-bold">{stats.confirmes}</p>
          <p className="text-sm">Confirmés</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded text-center shadow">
          <p className="text-lg font-bold">{stats.enAttente}</p>
          <p className="text-sm">En attente</p>
        </div>
        <div className="p-4 bg-red-100 rounded text-center shadow">
          <p className="text-lg font-bold">{stats.annules}</p>
          <p className="text-sm">Annulés</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-black text-white">
              <th className="px-4 py-3 text-left">Prénom</th>
              <th className="px-4 py-3 text-left">Nom</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Heure</th>
              <th className="px-4 py-3 text-left">Statut</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map((appointment, index) => {
              const [prenom, nom] = appointment.client.split(" ");
              return (
                <tr
                  key={appointment.id}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-gray-100`}
                >
                  <td className="px-4 py-3">{prenom}</td>
                  <td className="px-4 py-3">{nom}</td>
                  <td className="px-4 py-3">{appointment.date || "-"}</td>
                  <td className="px-4 py-3">{appointment.time || "-"}</td>
                  <td className="px-4 py-3">{appointment.status}</td>
                  <td className="px-4 py-3 flex gap-2">
                    {/* Voir */}
                    <button
                      onClick={() => handleViewPatient(appointment)}
                      className="w-8 h-8 bg-blue-500 text-white rounded-full hover:bg-blue-600"
                    >
                      👁️
                    </button>
                    {/* Modifier */}
                    <button
                      onClick={() => setShowEditModal(appointment)}
                      className="w-8 h-8 bg-orange-500 text-white rounded-full hover:bg-orange-600"
                    >
                      ✏️
                    </button>
                    {/* Supprimer */}
                    <button
                      onClick={() => handleDeleteAppointment(appointment.id)}
                      className="w-8 h-8 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredAppointments.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun rendez-vous trouvé
          </div>
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddAppointmentModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddAppointment}
        />
      )}
      {showEditModal && (
        <EditAppointmentModal
          appointment={showEditModal}
          onClose={() => setShowEditModal(null)}
          onSave={handleEditAppointment}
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

export default AppointmentsTable;

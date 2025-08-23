import React, { useState } from "react";

const PatientsTable = ({ appointments }) => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showPatientProfile, setShowPatientProfile] = useState(false);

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

  return (
    <div className="p-4">
      {/* Tableau des rendez-vous */}
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Client</th>
            <th className="p-2">Statut</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a.id} className="border-t">
              <td className="p-2">{a.id}</td>
              <td className="p-2">{a.client}</td>
              <td className="p-2">{a.status}</td>
              <td className="p-2">
                <button
                  className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
                  onClick={() => handleViewPatient(a)}
                >
                  Voir Patient
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Profil Patient */}
      {showPatientProfile && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white w-[400px] p-6 rounded-lg shadow-lg relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              onClick={() => setShowPatientProfile(false)}
            >
              ✖
            </button>
            <h2 className="text-xl font-bold mb-4">
              Profil de {selectedPatient.fullName}
            </h2>
            <ul className="space-y-2">
              <li><strong>ID:</strong> {selectedPatient.id}</li>
              <li><strong>Prénom:</strong> {selectedPatient.prenom}</li>
              <li><strong>Nom:</strong> {selectedPatient.nom}</li>
              <li><strong>Âge:</strong> {selectedPatient.age} ans</li>
              <li><strong>Sexe:</strong> {selectedPatient.sexe}</li>
              <li><strong>CNIE:</strong> {selectedPatient.cnie}</li>
              <li><strong>Mutuelle:</strong> {selectedPatient.mutuelle}</li>
              <li><strong>Mobile:</strong> {selectedPatient.mobile}</li>
              <li><strong>Email:</strong> {selectedPatient.email}</li>
              <li><strong>Adresse:</strong> {selectedPatient.adresse}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientsTable;

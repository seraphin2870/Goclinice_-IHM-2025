import React from "react";

const Stats = ({ role, users, appointments, calcPercentage }) => {
  // --- Calculs ---
  const totalAppointmentsAdmin = appointments.length;
  const confirmedAdmin = appointments.filter(a => a.status === "Confirmé").length;

  const totalAppointmentsClient = appointments.filter(a => a.client === "Alice Dupont").length;
  const confirmedClient = appointments.filter(a => a.client === "Alice Dupont" && a.status === "Confirmé").length;

  const totalAppointmentsMedecin = appointments.filter(a => a.medecin === "Dr. Martin").length;
  const confirmedMedecin = appointments.filter(a => a.medecin === "Dr. Martin" && a.status === "Confirmé").length;

  // --- Carte ---
  const renderCard = (title, value, percentage) => (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>

      {percentage !== undefined && (
        <>
          <div className="w-full bg-gray-200 h-2 rounded mt-2 relative">
            <div
              className="bg-green-500 h-2 rounded transition-all duration-500"
              style={{ width: `${percentage}%` }}
            ></div>
            <span className="absolute right-0 top-0 -mt-5 text-sm text-gray-500">
              {percentage.toFixed(1)}%
            </span>
          </div>
        </>
      )}
    </div>
  );

  // --- Rendu selon rôle ---
  if (role === "admin") {
    return (
      <div className="grid grid-cols-3 gap-4 mb-8">
        {renderCard("Total utilisateurs", users.length)}
        {renderCard(
          "Rendez-vous confirmés",
          confirmedAdmin,
          calcPercentage(totalAppointmentsAdmin, confirmedAdmin)
        )}
        {renderCard("Rendez-vous en attente", totalAppointmentsAdmin - confirmedAdmin)}
      </div>
    );
  }

  if (role === "client") {
    return (
      <div className="grid grid-cols-3 gap-4 mb-8">
        {renderCard("Mes rendez-vous", totalAppointmentsClient)}
        {renderCard(
          "Confirmés",
          confirmedClient,
          calcPercentage(totalAppointmentsClient, confirmedClient)
        )}
        {renderCard("En attente", totalAppointmentsClient - confirmedClient)}
      </div>
    );
  }

  if (role === "medecin") {
    return (
      <div className="grid grid-cols-3 gap-4 mb-8">
        {renderCard("Total consultations", totalAppointmentsMedecin)}
        {renderCard(
          "Confirmées",
          confirmedMedecin,
          calcPercentage(totalAppointmentsMedecin, confirmedMedecin)
        )}
        {renderCard("En attente", totalAppointmentsMedecin - confirmedMedecin)}
      </div>
    );
  }

  return null;
};

export default Stats;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Navbar/Sidebar.jsx";
import Stats from "../Stats/Stats.jsx";
import Profile from "../Profile/Profile.jsx";
// import Profile1 from "../Profile/Profile1.jsx";
import UsersTable from "../Table/UsersTable";
import AppointmentsTable from "../Table/AppointmentsTable";
import PaymentsTable from "../Table/PaymentsTable.jsx";
import SpecialistsTable from "../Table/SpecialistsTable"; // Ajoutez cette ligne
import PatientsTable from "../Table/PatientsTable";

const Dashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // "admin" | "client" | "medecin"
  const userName = localStorage.getItem("userName") || "Utilisateur"; // Get user name from localStorage

  const [activeSection, setActiveSection] = useState("dashboard");
  const [activePage, setActivePage] = useState("dashboard");

  if (!role) {
    navigate("/");
    return null;
  }

  // Exemples de données
  const users = [
    { id: 1, name: "Alice Dupont", role: "client", email: "alice@email.com" },
    { id: 2, name: "Dr. Martin", role: "medecin", email: "martin@clinic.com" },
    { id: 3, name: "Bob Durand", role: "client", email: "bob@email.com" },
    { id: 4, name: "Marie Claire", role: "client", email: "marie@email.com" },
  ];

  const appointments = [
    { 
      id: 1, 
      client: "Alice Dupont", 
      medecin: "Dr. Martin", 
      status: "Confirmé",
      date: "2024-08-22",
      time: "09:00",
      type: "Consultation générale"
    },
    { 
      id: 2, 
      client: "Bob Durand", 
      medecin: "Dr. Martin", 
      status: "En attente",
      date: "2024-08-22",
      time: "10:30",
      type: "Suivi"
    },
    { 
      id: 3, 
      client: "Marie Claire", 
      medecin: "Dr. Martin", 
      status: "Confirmé",
      date: "2024-08-22",
      time: "14:00",
      type: "Première consultation"
    },
  ];

  const payments = [
    { id: 1, client: "Alice Dupont", amount: 50, status: "Payé", date: "2024-08-20" },
    { id: 2, client: "Bob Durand", amount: 30, status: "En attente", date: "2024-08-21" },
    { id: 3, client: "Marie Claire", amount: 75, status: "Payé", date: "2024-08-22" },
  ];

  // Statistiques basées sur le rôle
  const getStats = () => {
    if (role === "admin") {
      return {
        totalUsers: users.length,
        totalAppointments: appointments.length,
        totalPayments: payments.length,
        pendingAppointments: appointments.filter(a => a.status === "En attente").length
      };
    } else if (role === "medecin") {
      const doctorAppointments = appointments.filter(a => a.medecin === userName);
      return {
        patientsEnAttente: 0, // Patients currently waiting
        deleguesMedicaux: 4, // Medical delegates
        patientsAvecRDV: 453, // Patients with appointments
        consultationsAujourdhui: doctorAppointments.filter(a => a.date === "2024-08-22").length
      };
    } else if (role === "client") {
      const clientAppointments = appointments.filter(a => a.client === userName);
      const clientPayments = payments.filter(p => p.client === userName);
      return {
        mesRendezVous: clientAppointments.length,
        rendezVousConfirmes: clientAppointments.filter(a => a.status === "Confirmé").length,
        paiementsPendants: clientPayments.filter(p => p.status === "En attente").length
      };
    }

  };

  const stats = getStats();

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const renderMainContent = () => {
    // Si aucune section n'est sélectionnée, afficher le tableau de bord par défaut
    if (activeSection === "dashboard" || !activeSection) {
      return (
        <div className="space-y-6">
          <Stats
            role={role}
            users={users}
            appointments={appointments}
            stats={stats}
            calcPercentage={(total, part) => (total ? Math.round((part / total) * 100) : 0)}
          />
          
          {/* Section spécifique au médecin - Salle d'attente et rendez-vous du jour */}
          {role === "medecin" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* Salle d'attente */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold">Salle d'attente</h2>
                  <span className="text-sm text-gray-500">mardi 13 septembre</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-gray-600">
                    <span>Heure d'arrivée</span>
                    <span>Patient</span>
                    <span>Action</span>
                  </div>
                  <div className="text-center text-gray-500 py-8">
                    Aucun patient en attente
                  </div>
                </div>
              </div>

              {/* Rendez-vous du jour */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold">Rendez-vous du jour</h2>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded">Voir</button>
                    <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded">Tout</button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-gray-600">
                    <span>Prénom</span>
                    <span>Nom</span>
                    <span>Date</span>
                  </div>
                  {appointments
                    .filter(a => a.medecin === "Dr. Martin" && a.date === "2024-08-22")
                    .map(appointment => {
                      const [firstName, lastName] = appointment.client.split(' ');
                      return (
                        <div key={appointment.id} className="flex justify-between text-sm py-2 border-b">
                          <span>{firstName}</span>
                          <span>{lastName}</span>
                          <span>Le {appointment.date} à {appointment.time}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    // Affichage conditionnel des tables selon le rôle et la section active
    if (role === "admin") {
      switch (activeSection) {
        case "users":
          return <UsersTable users={users} />;
        case "appointments":
          return <AppointmentsTable appointments={appointments} role={role} />;
        case "payments":
          return <PaymentsTable payments={payments} />;

        case "specialists":
          return <SpecialistsTable />;
        default:
          return null;
      }
    }

    if (role === "client") {
      switch (activeSection) {
        case "myAppointments":
          return <AppointmentsTable appointments={appointments.filter(a => a.client === userName)} role={role} />;
        case "payments":
          return <PaymentsTable payments={payments.filter(p => p.client === userName)} />;
        default:
          return null;
      }
    }

    if (role === "medecin") {
      switch (activeSection) {
        case "patients":
          return <PatientsTable users={users.filter(u => u.role === "client")} />;
        case "myConsultations":
          return <AppointmentsTable appointments={appointments.filter(a => a.medecin === userName)} role={role} />;
        case "waitingRoom":
          return (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Salle d'attente</h2>
              <div className="text-center text-gray-500 py-8">
                Aucun patient en attente actuellement
              </div>
            </div>
          );
        default:
          return null;
      }
    }

    return null;
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar
        role={role}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        activePage={activePage}
        setActivePage={setActivePage}
        handleLogout={handleLogout}

      />

      <main className="flex-1 p-6">
        {/* Header */}
        <header className="w-full flex justify-between items-center px-6 py-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {/* {role === "admin" && "Administration"}
            {role === "medecin" && "Espace Médecin"}
            {role === "client" && "Mon Espace"} */}
          </h1>

          {/* Profil en haut à droite */}
          <div className="flex items-center gap-3">
            <Profile role={role} />
            <div className="text-right">
              {/* <p className="text-sm font-semibold">{userName}</p> */}
              {/* <p className="text-xs text-gray-500 capitalize">{role}</p> */}
            </div>
            <button
              onClick={handleLogout}
              className="ml-4 px-3 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Deconnexion
            </button>
          </div>
        </header>

        {/* Contenu principal */}
        {renderMainContent()}
      </main>
    </div>
  );
};

export default Dashboard;
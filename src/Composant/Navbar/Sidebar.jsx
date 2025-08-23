import React, { useState } from "react";

const Sidebar = ({ role, activeSection, setActiveSection }) => {
  const [expandedSections, setExpandedSections] = useState({
    patients: false,
    rendezvous: false,
    consultations: false,
    parametres: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <aside className="w-64 bg-slate-800 text-white min-h-screen flex flex-col">
      {/* Logo et titre */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
         <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center overflow-hidden shadow-md">
            <img
                alt="Logo clinique"
                src="/src/image/clinique.png"
                className="w-full h-full object-cover"
            />
            </div>

          <div>
            <h1 className="text-lg font-bold text-blue-400">Goclinc</h1>
            <p className="text-xs text-gray-400">my clinic.ex</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {/* Accueil - Toujours visible */}
          <li>
            <button
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                activeSection === "dashboard" || !activeSection 
                  ? "bg-blue-600 text-white" 
                  : "text-gray-300 hover:bg-slate-700 hover:text-white"
              }`}
              onClick={() => setActiveSection("dashboard")}
            >
              <span className="text-lg">🏠</span>
              <span>Accueil</span>
            </button>
          </li>

          {/* Menu Admin */}
          {role === "admin" && (
            <>
              <li>
                <button
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === "users" 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-300 hover:bg-slate-700 hover:text-white"
                  }`}
                  onClick={() => setActiveSection("users")}
                >
                  <span className="text-lg">👥</span>
                  <span>Utilisateurs</span>
                </button>
              </li>
              <li>
                <button
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === "appointments" 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-300 hover:bg-slate-700 hover:text-white"
                  }`}
                  onClick={() => setActiveSection("appointments")}
                >
                  <span className="text-lg">📅</span>
                  <span>Rendez-vous</span>
                </button>
              </li>
              <li>
                <button 
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === "payments" 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-300 hover:bg-slate-700 hover:text-white"
                  }`}
                  onClick={() => setActiveSection("payments")}
                >
                  <span className="text-lg">💳</span>
                  <span>Paiements</span>
                </button>
              </li>
              <li>
                <button
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === "specialists" 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-300 hover:bg-slate-700 hover:text-white"
                  }`}
                  onClick={() => setActiveSection("specialists")}
                >
                  <span className="text-lg">👨‍⚕️</span>
                  <span>Spécialistes</span>
                </button>
              </li>
              <li>
                <button
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  <span className="text-lg">📊</span>
                  <span>Statistiques</span>
                </button>
              </li>
            </>
          )}

          {/* Menu Client */}
          {role === "client" && (
            <>
              <li>
                <button
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === "myAppointments" 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-300 hover:bg-slate-700 hover:text-white"
                  }`}
                  onClick={() => setActiveSection("myAppointments")}
                >
                  <span className="text-lg">📅</span>
                  <span>Mes rendez-vous</span>
                </button>
              </li>
              <li>
                <button
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeSection === "payments" 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-300 hover:bg-slate-700 hover:text-white"
                  }`}
                  onClick={() => setActiveSection("payments")}
                >
                  <span className="text-lg">💳</span>
                  <span>Paiements</span>
                </button>
              </li>
            </>
          )}

          {/* Menu Médecin - Comme dans l'image */}
          {role === "medecin" && (
            <>
              {/* Patients */}
              <li>
                <div>
                  <button
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
                    onClick={() => toggleSection("patients")}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">👥</span>
                      <span>Patients</span>
                    </div>
                    <span className={`transform transition-transform ${expandedSections.patients ? 'rotate-90' : ''}`}>
                      ▶
                    </span>
                  </button>
                  {expandedSections.patients && (
                    <ul className="ml-6 mt-1 space-y-1">
                      <li>
                        <button
                          className={`w-full text-left px-3 py-1 rounded text-sm transition-colors ${
                            activeSection === "patients" 
                              ? "bg-blue-600 text-white" 
                              : "text-gray-400 hover:text-white"
                          }`}
                          onClick={() => setActiveSection("patients")}
                        >
                          Liste des patients
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </li>

              {/* Rendez-vous */}
              <li>
                <div>
                  <button
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
                    onClick={() => toggleSection("rendezvous")}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">📅</span>
                      <span>Rendez-vous</span>
                    </div>
                    <span className={`transform transition-transform ${expandedSections.rendezvous ? 'rotate-90' : ''}`}>
                      ▶
                    </span>
                  </button>
                  {expandedSections.rendezvous && (
                    <ul className="ml-6 mt-1 space-y-1">
                      <li>
                        <button
                          className={`w-full text-left px-3 py-1 rounded text-sm transition-colors ${
                            activeSection === "waitingRoom" 
                              ? "bg-blue-600 text-white" 
                              : "text-gray-400 hover:text-white"
                          }`}
                          onClick={() => setActiveSection("waitingRoom")}
                        >
                          Salle d'attente
                        </button>
                      </li>
                      <li>
                        <button
                          className={`w-full text-left px-3 py-1 rounded text-sm transition-colors ${
                            activeSection === "myConsultations" 
                              ? "bg-blue-600 text-white" 
                              : "text-gray-400 hover:text-white"
                          }`}
                          onClick={() => setActiveSection("myConsultations")}
                        >
                          Mes consultations
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </li>

              {/* Consultations */}
              <li>
                <div>
                  <button
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
                    onClick={() => toggleSection("consultations")}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">📋</span>
                      <span>Consultations</span>
                    </div>
                    <span className={`transform transition-transform ${expandedSections.consultations ? 'rotate-90' : ''}`}>
                      ▶
                    </span>
                  </button>
                  {expandedSections.consultations && (
                    <ul className="ml-6 mt-1 space-y-1">
                      <li>
                        <button className="w-full text-left px-3 py-1 rounded text-sm text-gray-400 hover:text-white transition-colors">
                          Historique
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </li>

              {/* Paramètres */}
              <li>
                <div>
                  <button
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-gray-300 hover:bg-slate-700 hover:text-white transition-colors"
                    onClick={() => toggleSection("parametres")}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">⚙️</span>
                      <span>Paramètres</span>
                    </div>
                    <span className={`transform transition-transform ${expandedSections.parametres ? 'rotate-90' : ''}`}>
                      ▶
                    </span>
                  </button>
                  {expandedSections.parametres && (
                    <ul className="ml-6 mt-1 space-y-1">
                      <li>
                        <button className="w-full text-left px-3 py-1 rounded text-sm text-gray-400 hover:text-white transition-colors">
                          Configuration
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
              </li>

              {/* Statistiques */}
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left text-gray-300 hover:bg-slate-700 hover:text-white transition-colors">
                  <span className="text-lg">📊</span>
                  <span>Statistiques</span>
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      {/* Bouton de déconnexion
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
        >
          <span className="text-lg">🚪</span>
          <span>Déconnexion</span>
        </button>
      </div> */}
    </aside>
  );
};

export default Sidebar;
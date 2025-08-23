import React, { useState } from "react";
import AddPatientModal from "./AddPatientModal";

const AddAppointmentModal = ({ onClose, onAdd }) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPatient, setSelectedPatient] = useState("Mme. Nadira Merbouh (44 ans)");
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date(2022, 8)); // Septembre 2022

  // Générer les jours du calendrier
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Ajouter les jours vides du début
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Ajouter les jours du mois
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const monthNames = [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre"
  ];

  const weekDays = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"];

  const handleDateSelect = (day) => {
    if (day) {
      const dateString = `${day.toString().padStart(2, '0')}/${(currentMonth.getMonth() + 1).toString().padStart(2, '0')}/${currentMonth.getFullYear()}`;
      setSelectedDate(dateString);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedDate && selectedTime && selectedPatient) {
      onAdd({
        client: selectedPatient.replace(/\s*\([^)]*\)/, ''), // Enlever l'âge entre parenthèses
        date: selectedDate,
        time: selectedTime,
        medecin: "Dr. Martin"
      });
    }
  };

  const handleAddPatient = (newPatient) => {
    setSelectedPatient(`${newPatient.prenom} ${newPatient.nom} (${newPatient.age} ans)`);
    setShowAddPatient(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

      <div className="bg-white/80 backdrop-blur-md rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header  */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Ajouter un rendez-vous</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Section Nouveau rendez-vous */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Nouveau rendez-vous</h3>
            
            {/* Patient sélectionné */}
            <div className="mb-4 flex items-center gap-4">
              <div className="flex-1 p-3 border border-gray-300 rounded bg-gray-50">
                {selectedPatient}
              </div>
              <button
                type="button"
                onClick={() => setShowAddPatient(true)}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
              >
                👤 Ajouter un patient
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sélection de date */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Choisissez une date *
                </label>
                <div className="border border-gray-300 rounded p-2">
                  <input
                    type="text"
                    value={selectedDate || "Aucune date sélectionnée"}
                    readOnly
                    className="w-full p-2 bg-gray-50 rounded mb-2"
                  />
                  
                  {/* Calendrier */}
                  <div className="bg-slate-600 text-white rounded p-4">
                    {/* Header du calendrier */}
                    <div className="flex justify-between items-center mb-4">
                      <button
                        type="button"
                        onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                        className="text-white hover:text-gray-300"
                      >
                        ←
                      </button>
                      <span className="font-medium">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                        className="text-white hover:text-gray-300"
                      >
                        →
                      </button>
                    </div>

                    {/* Jours de la semaine */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {weekDays.map(day => (
                        <div key={day} className="text-center text-sm py-1">
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Jours du mois */}
                    <div className="grid grid-cols-7 gap-1">
                      {generateCalendarDays().map((day, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleDateSelect(day)}
                          className={`
                            p-2 text-sm rounded hover:bg-slate-500
                            ${day ? 'text-white' : 'text-transparent cursor-default'}
                            ${selectedDate?.startsWith(day?.toString().padStart(2, '0')) ? 'bg-blue-500' : ''}
                          `}
                          disabled={!day}
                        >
                          {day || ''}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sélection de temps */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Choisissez un temps *
                </label>
                <input
                  type="text"
                  value={selectedTime || "Aucune heure sélectionnée"}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded bg-gray-50 mb-2"
                />
                
                {/* Sélecteur d'heure */}
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {[
                    "08:00", "08:30", "09:00", "09:30", 
                    "10:00", "10:30", "11:00", "11:30",
                    "14:00", "14:30", "15:00", "15:30",
                    "16:00", "16:30", "17:00", "17:30"
                  ].map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`
                        p-2 text-sm border rounded hover:bg-blue-50
                        ${selectedTime === time ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}
                      `}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Boutons */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              disabled={!selectedDate || !selectedTime}
            >
              Ajouter
            </button>
          </div>
        </form>

        {/* Modal Ajouter Patient */}
        {showAddPatient && (
          <AddPatientModal
            onClose={() => setShowAddPatient(false)}
            onAdd={handleAddPatient}
          />
        )}
      </div>
    </div>
  );
};

export default AddAppointmentModal;
import React, { useState } from "react";

const AddPatientModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    anneeNaissance: "",
    sexe: "Homme",
    cnie: "",
    mutuelle: "",
    mobile: "",
    email: "",
    adresse: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation basique
    if (!formData.prenom || !formData.nom) {
      alert("Le prénom et le nom sont obligatoires");
      return;
    }

    // Calculer l'âge à partir de l'année de naissance
    const currentYear = new Date().getFullYear();
    const age = formData.anneeNaissance ? currentYear - parseInt(formData.anneeNaissance) : 0;

    const patientData = {
      ...formData,
      age,
      id: Date.now()
    };

    onAdd(patientData);
  };

  const mutuelles = [
    "CNSS",
    "CNOPS", 
    "RMED",
    "Assurance Privée",
    "Sans mutuelle"
  ];

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Ajouter un patient</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Prénom */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Prénom *
              </label>
              <input
                type="text"
                name="prenom"
                value={formData.prenom}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Nom */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Nom *
              </label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Année de naissance */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Année de naissance *
              </label>
              <input
                type="number"
                name="anneeNaissance"
                value={formData.anneeNaissance}
                onChange={handleInputChange}
                placeholder="ex. 1995"
                min="1920"
                max={new Date().getFullYear()}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Sexe */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Sexe *
              </label>
              <select
                name="sexe"
                value={formData.sexe}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Homme">Homme</option>
                <option value="Femme">Femme</option>
              </select>
            </div>

            {/* CNIE */}
            <div>
              <label className="block text-sm font-medium mb-1">
                CNIE
              </label>
              <input
                type="text"
                name="cnie"
                value={formData.cnie}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Mutuelle */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Mutuelle
              </label>
              <select
                name="mutuelle"
                value={formData.mutuelle}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Sélectionner une mutuelle</option>
                {mutuelles.map(mutuelle => (
                  <option key={mutuelle} value={mutuelle}>
                    {mutuelle}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                placeholder="06XXXXXXXX"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Adresse */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">
              Adresse
            </label>
            <textarea
              name="adresse"
              value={formData.adresse}
              onChange={handleInputChange}
              rows="3"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Adresse complète du patient"
            />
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
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPatientModal;
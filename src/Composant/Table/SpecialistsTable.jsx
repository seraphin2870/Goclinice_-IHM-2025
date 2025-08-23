import React, { useState } from "react";

const SpecialistsTable = ({ specialists: initialSpecialists = [] }) => {
  // État pour la liste des spécialistes
  const [specialists, setSpecialists] = useState(initialSpecialists.length > 0 ? initialSpecialists : [
    {
      id: 1,
      nom: "Dr. Martin",
      prenom: "Jean",
      specialite: "Cardiologie",
      telephone: "0123456789",
      email: "jean.martin@clinique.com",
      adresse: "123 Rue de la Santé, Paris",
      status: "Actif"
    },
    {
      id: 2,
      nom: "Dr. Dubois",
      prenom: "Marie",
      specialite: "Dermatologie",
      telephone: "0987654321",
      email: "marie.dubois@clinique.com",
      adresse: "456 Avenue Médicale, Lyon",
      status: "Actif"
    },
    {
      id: 3,
      nom: "Dr. Rousseau",
      prenom: "Pierre",
      specialite: "Orthopédie",
      telephone: "0147258369",
      email: "pierre.rousseau@clinique.com",
      adresse: "789 Boulevard des Soins, Marseille",
      status: "Inactif"
    }
  ]);

  // États pour la gestion du formulaire
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSpecialist, setEditingSpecialist] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    specialite: "",
    telephone: "",
    email: "",
    adresse: "",
    status: "Actif"
  });

  // Spécialités disponibles
  const specialites = [
    "Cardiologie",
    "Dermatologie", 
    "Orthopédie",
    "Neurologie",
    "Pédiatrie",
    "Gynécologie",
    "Ophtalmologie",
    "ORL",
    "Psychiatrie",
    "Radiologie",
    "Anesthésiologie",
    "Chirurgie générale"
  ];

  // Fonctions de gestion
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (specialist = null) => {
    if (specialist) {
      setEditingSpecialist(specialist);
      setFormData({
        nom: specialist.nom,
        prenom: specialist.prenom,
        specialite: specialist.specialite,
        telephone: specialist.telephone,
        email: specialist.email,
        adresse: specialist.adresse,
        status: specialist.status
      });
    } else {
      setEditingSpecialist(null);
      setFormData({
        nom: "",
        prenom: "",
        specialite: "",
        telephone: "",
        email: "",
        adresse: "",
        status: "Actif"
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSpecialist(null);
    setFormData({
      nom: "",
      prenom: "",
      specialite: "",
      telephone: "",
      email: "",
      adresse: "",
      status: "Actif"
    });
  };

  const handleSubmit = () => {
    // Validation simple
    if (!formData.nom || !formData.prenom || !formData.specialite || !formData.telephone || !formData.email) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (editingSpecialist) {
      // Modification
      setSpecialists(prev => prev.map(spec => 
        spec.id === editingSpecialist.id 
          ? { ...spec, ...formData }
          : spec
      ));
    } else {
      // Ajout
      const newSpecialist = {
        id: Math.max(...specialists.map(s => s.id), 0) + 1,
        ...formData
      };
      setSpecialists(prev => [...prev, newSpecialist]);
    }
    
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce spécialiste ?")) {
      setSpecialists(prev => prev.filter(spec => spec.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setSpecialists(prev => prev.map(spec => 
      spec.id === id 
        ? { ...spec, status: spec.status === "Actif" ? "Inactif" : "Actif" }
        : spec
    ));
  };

  // Filtrage des spécialistes
  const filteredSpecialists = specialists.filter(spec =>
    spec.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    spec.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    spec.specialite.toLowerCase().includes(searchTerm.toLowerCase()) ||
    spec.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* En-tête avec statistiques */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Gestion des Spécialistes</h1>
            <p className="text-gray-600">Gérez les spécialistes de votre clinique</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Total spécialistes</div>
            <div className="text-2xl font-bold text-blue-600">{specialists.length}</div>
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total</p>
                <p className="text-2xl font-bold text-blue-700">{specialists.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600">👨‍⚕️</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Actifs</p>
                <p className="text-2xl font-bold text-green-700">
                  {specialists.filter(s => s.status === "Actif").length}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600 font-medium">Spécialités</p>
                <p className="text-2xl font-bold text-yellow-700">
                  {new Set(specialists.map(s => s.specialite)).size}
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600">🏥</span>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Recherche</p>
                <p className="text-2xl font-bold text-purple-700">{filteredSpecialists.length}</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600">🔍</span>
              </div>
            </div>
          </div>
        </div>

        {/* Barre d'actions */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Rechercher un spécialiste..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button
            onClick={() => openModal()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <span>➕</span>
            Ajouter un spécialiste
          </button>
        </div>
      </div>

      {/* Table des spécialistes */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Spécialiste
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Spécialité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSpecialists.map((specialist) => (
                <tr key={specialist.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white font-semibold text-sm">
                          {specialist.prenom.charAt(0)}{specialist.nom.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">
                          Dr. {specialist.prenom} {specialist.nom}
                        </div>
                        <div className="text-xs text-gray-500">
                          ID: #{specialist.id.toString().padStart(3, '0')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-200">
                      {specialist.specialite}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-gray-900">
                        <span className="mr-2">📞</span>
                        {specialist.telephone}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="mr-2">✉️</span>
                        {specialist.email}
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <span className="mr-2">📍</span>
                        <span className="truncate max-w-xs">{specialist.adresse}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => toggleStatus(specialist.id)}
                      className={`inline-flex px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                        specialist.status === "Actif"
                          ? "bg-green-100 text-green-800 hover:bg-green-200"
                          : "bg-red-100 text-red-800 hover:bg-red-200"
                      }`}
                    >
                      {specialist.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openModal(specialist)}
                        className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                        title="Modifier"
                      >
                        <span className="text-lg">✏️</span>
                      </button>
                      <button
                        onClick={() => handleDelete(specialist.id)}
                        className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                        title="Supprimer"
                      >
                        <span className="text-lg">🗑️</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredSpecialists.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">👨‍⚕️</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucun spécialiste trouvé
              </h3>
              <p className="text-gray-500">
                {searchTerm ? "Essayez de modifier vos critères de recherche." : "Commencez par ajouter un spécialiste."}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal d'ajout/modification */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[95vh] overflow-y-auto shadow-2xl">
            {/* En-tête du modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-blue-100">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingSpecialist ? "Modifier le spécialiste" : "Ajouter un spécialiste"}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {editingSpecialist ? "Modifiez les informations du spécialiste" : "Ajoutez un nouveau spécialiste à votre clinique"}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-white transition-colors"
              >
                <span className="text-xl">❌</span>
              </button>
            </div>

            {/* Corps du modal */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Nom du spécialiste"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Prénom du spécialiste"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Spécialité <span className="text-red-500">*</span>
                </label>
                <select
                  name="specialite"
                  value={formData.specialite}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="">Sélectionner une spécialité</option>
                  {specialites.map(spec => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="0123456789"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="email@clinique.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
                  placeholder="Adresse complète du cabinet"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                >
                  <option value="Actif">Actif</option>
                  <option value="Inactif">Inactif</option>
                </select>
              </div>
            </div>

            {/* Pied du modal */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <span>💾</span>
                {editingSpecialist ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecialistsTable;
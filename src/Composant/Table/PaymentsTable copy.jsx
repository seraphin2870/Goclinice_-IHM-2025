import React, { useState } from "react";

const PaymentsTable = ({ payments: initialPayments = [] }) => {
  // État pour la liste des paiements
  const [payments, setPayments] = useState(initialPayments.length > 0 ? initialPayments : [
    {
      id: 1,
      patientNom: "Rakoto",
      patientPrenom: "Jean",
      montant: 150000,
      typePaiement: "Consultation",
      methodePaiement: "Carte bancaire",
      datePayment: "2024-08-20",
      status: "Payé",
      reference: "PAY-001",
      description: "Consultation cardiologie"
    },
    {
      id: 2,
      patientNom: "Rabe",
      patientPrenom: "Marie",
      montant: 75000,
      typePaiement: "Examen",
      methodePaiement: "Espèces",
      datePayment: "2024-08-22",
      status: "En attente",
      reference: "PAY-002",
      description: "Radiographie thoracique"
    },
    {
      id: 3,
      patientNom: "Andry",
      patientPrenom: "Paul",
      montant: 200000,
      typePaiement: "Intervention",
      methodePaiement: "Virement",
      datePayment: "2024-08-18",
      status: "Remboursé",
      reference: "PAY-003",
      description: "Intervention chirurgicale"
    }
  ]);

  // États pour la gestion du formulaire
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    patientNom: "",
    patientPrenom: "",
    montant: "",
    typePaiement: "",
    methodePaiement: "",
    datePayment: new Date().toISOString().split('T')[0],
    status: "En attente",
    reference: "",
    description: ""
  });

  // Options disponibles
  const typesPaiement = [
    "Consultation",
    "Examen",
    "Intervention",
    "Hospitalisation",
    "Médicaments",
    "Analyses",
    "Radiologie"
  ];

  const methodesPaiement = [
    "Espèces",
    "Carte bancaire",
    "Virement",
    "Chèque",
    "Mobile Money"
  ];

  const statusOptions = ["En attente", "Payé", "Remboursé", "Annulé"];

  // Fonctions de gestion
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateReference = () => {
    const lastId = Math.max(...payments.map(p => p.id), 0);
    return `PAY-${(lastId + 1).toString().padStart(3, '0')}`;
  };

  const openModal = (payment = null) => {
    if (payment) {
      setEditingPayment(payment);
      setFormData({
        patientNom: payment.patientNom,
        patientPrenom: payment.patientPrenom,
        montant: payment.montant.toString(),
        typePaiement: payment.typePaiement,
        methodePaiement: payment.methodePaiement,
        datePayment: payment.datePayment,
        status: payment.status,
        reference: payment.reference,
        description: payment.description
      });
    } else {
      setEditingPayment(null);
      setFormData({
        patientNom: "",
        patientPrenom: "",
        montant: "",
        typePaiement: "",
        methodePaiement: "",
        datePayment: new Date().toISOString().split('T')[0],
        status: "En attente",
        reference: generateReference(),
        description: ""
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPayment(null);
    setFormData({
      patientNom: "",
      patientPrenom: "",
      montant: "",
      typePaiement: "",
      methodePaiement: "",
      datePayment: new Date().toISOString().split('T')[0],
      status: "En attente",
      reference: "",
      description: ""
    });
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.patientNom || !formData.patientPrenom || !formData.montant || !formData.typePaiement || !formData.methodePaiement) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (isNaN(formData.montant) || parseFloat(formData.montant) <= 0) {
      alert("Veuillez saisir un montant valide");
      return;
    }

    const paymentData = {
      ...formData,
      montant: parseFloat(formData.montant)
    };

    if (editingPayment) {
      // Modification
      setPayments(prev => prev.map(payment => 
        payment.id === editingPayment.id 
          ? { ...payment, ...paymentData }
          : payment
      ));
    } else {
      // Ajout
      const newPayment = {
        id: Math.max(...payments.map(p => p.id), 0) + 1,
        ...paymentData
      };
      setPayments(prev => [...prev, newPayment]);
    }
    
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce paiement ?")) {
      setPayments(prev => prev.filter(payment => payment.id !== id));
    }
  };

  const toggleStatus = (id) => {
    const statusCycle = ["En attente", "Payé", "Remboursé", "Annulé"];
    setPayments(prev => prev.map(payment => {
      if (payment.id === id) {
        const currentIndex = statusCycle.indexOf(payment.status);
        const nextIndex = (currentIndex + 1) % statusCycle.length;
        return { ...payment, status: statusCycle[nextIndex] };
      }
      return payment;
    }));
  };

  // Filtrage des paiements
  const filteredPayments = payments.filter(payment =>
    payment.patientNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.patientPrenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.typePaiement.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculs des statistiques
  const totalMontant = payments.reduce((sum, payment) => sum + payment.montant, 0);
  const montantPaye = payments.filter(p => p.status === "Payé").reduce((sum, payment) => sum + payment.montant, 0);
  const montantEnAttente = payments.filter(p => p.status === "En attente").reduce((sum, payment) => sum + payment.montant, 0);

  const getStatusColor = (status) => {
    switch (status) {
      case "Payé": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "En attente": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      case "Remboursé": return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "Annulé": return "bg-red-100 text-red-800 hover:bg-red-200";
      default: return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec statistiques */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Gestion des Paiements</h1>
            <p className="text-gray-600">Gérez les paiements et facturations de votre clinique</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Total paiements</div>
            <div className="text-2xl font-bold text-blue-600">{payments.length}</div>
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total</p>
                <p className="text-2xl font-bold text-blue-700">{totalMontant.toLocaleString()} Ar</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600">💳</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Payé</p>
                <p className="text-2xl font-bold text-green-700">{montantPaye.toLocaleString()} Ar</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600">✅</span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600 font-medium">En attente</p>
                <p className="text-2xl font-bold text-yellow-700">{montantEnAttente.toLocaleString()} Ar</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600">⏳</span>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Recherche</p>
                <p className="text-2xl font-bold text-purple-700">{filteredPayments.length}</p>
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
              placeholder="Rechercher un paiement..."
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
            Ajouter un paiement
          </button>
        </div>
      </div>

      {/* Table des paiements */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Paiement
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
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
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white font-semibold text-sm">
                          {payment.patientPrenom.charAt(0)}{payment.patientNom.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">
                          {payment.patientPrenom} {payment.patientNom}
                        </div>
                        <div className="text-xs text-gray-500">
                          Réf: {payment.reference}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-200">
                        {payment.typePaiement}
                      </span>
                      <div className="text-xs text-gray-600">
                        📅 {new Date(payment.datePayment).toLocaleDateString('fr-FR')}
                      </div>
                      <div className="text-xs text-gray-600">
                        💳 {payment.methodePaiement}
                      </div>
                      {payment.description && (
                        <div className="text-xs text-gray-500 truncate max-w-xs">
                          📝 {payment.description}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-900">
                      {payment.montant.toLocaleString()} Ar
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => toggleStatus(payment.id)}
                      className={`inline-flex px-3 py-1 text-xs font-medium rounded-full transition-colors ${getStatusColor(payment.status)}`}
                    >
                      {payment.status}
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openModal(payment)}
                        className="text-blue-600 hover:text-blue-900 p-2 rounded-full hover:bg-blue-50 transition-colors"
                        title="Modifier"
                      >
                        <span className="text-lg">✏️</span>
                      </button>
                      <button
                        onClick={() => handleDelete(payment.id)}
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
          
          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">💳</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucun paiement trouvé
              </h3>
              <p className="text-gray-500">
                {searchTerm ? "Essayez de modifier vos critères de recherche." : "Commencez par ajouter un paiement."}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal d'ajout/modification */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* En-tête du modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-green-100">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingPayment ? "Modifier le paiement" : "Ajouter un paiement"}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {editingPayment ? "Modifiez les informations du paiement" : "Ajoutez un nouveau paiement à votre système"}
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
                    Nom du patient <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="patientNom"
                    value={formData.patientNom}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Nom du patient"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom du patient <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="patientPrenom"
                    value={formData.patientPrenom}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Prénom du patient"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Montant (Ar) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="montant"
                    value={formData.montant}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="0"
                    min="0"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date de paiement <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="datePayment"
                    value={formData.datePayment}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de paiement <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="typePaiement"
                    value={formData.typePaiement}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Sélectionner un type</option>
                    {typesPaiement.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Méthode de paiement <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="methodePaiement"
                    value={formData.methodePaiement}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Sélectionner une méthode</option>
                    {methodesPaiement.map(methode => (
                      <option key={methode} value={methode}>{methode}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Référence
                  </label>
                  <input
                    type="text"
                    name="reference"
                    value={formData.reference}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="PAY-001"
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
                    {statusOptions.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
                  placeholder="Description du paiement..."
                />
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
                {editingPayment ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsTable;
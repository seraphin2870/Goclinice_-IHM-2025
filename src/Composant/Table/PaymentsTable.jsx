import React, { useState } from "react";

const PaymentsTable = ({ payments: initialPayments }) => {
  const [payments, setPayments] = useState(initialPayments || []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [formData, setFormData] = useState({ amount: "", status: "En attente" });

  // Statistiques
  const stats = {
    total: payments.length,
    payes: payments.filter(p => p.status === "Payé").length,
    enAttente: payments.filter(p => p.status === "En attente").length,
    rembourses: payments.filter(p => p.status === "Remboursé").length,
  };

  // Ouvrir le modal
  const openModal = (payment = null) => {
    setEditingPayment(payment);
    setFormData(payment ? { ...payment } : { amount: "", status: "En attente" });
    setIsModalOpen(true);
  };

  // Fermer le modal
  const closeModal = () => {
    setEditingPayment(null);
    setFormData({ amount: "", status: "En attente" });
    setIsModalOpen(false);
  };

  // Sauvegarder (Ajouter ou Modifier)
  const handleSave = () => {
    if (editingPayment) {
      setPayments(payments.map(p => p.id === editingPayment.id ? { ...formData } : p));
    } else {
      const newPayment = { ...formData, id: Date.now() };
      setPayments([...payments, newPayment]);
    }
    closeModal();
  };

  // Supprimer
  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce paiement ?")) {
      setPayments(payments.filter(p => p.id !== id));
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Paiements </h2>

      {/* Statistiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-100 text-blue-800 p-3 rounded-lg text-center">
          <p className="text-sm">Total</p>
          <p className="text-lg font-bold">{stats.total}</p>
        </div>
        <div className="bg-green-100 text-green-800 p-3 rounded-lg text-center">
          <p className="text-sm">Payés</p>
          <p className="text-lg font-bold">{stats.payes}</p>
        </div>
        <div className="bg-yellow-100 text-yellow-800 p-3 rounded-lg text-center">
          <p className="text-sm">En attente</p>
          <p className="text-lg font-bold">{stats.enAttente}</p>
        </div>
        <div className="bg-red-100 text-red-800 p-3 rounded-lg text-center">
          <p className="text-sm">Remboursés</p>
          <p className="text-lg font-bold">{stats.rembourses}</p>
        </div>
      </div>

      {/* Bouton ajouter */}
      <div className="mb-4">
        <button
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          onClick={() => openModal()}
        >
          ➕ Ajouter un paiement
        </button>
      </div>

      {/* Tableau */}
      <table className="min-w-full border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Montant</th>
            <th className="px-4 py-2 border">Statut</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((pay) => (
            <tr key={pay.id} className="text-center">
              <td className="px-4 py-2 border">{pay.id}</td>
              <td className="px-4 py-2 border">{pay.amount} Ar</td>
              <td className="px-4 py-2 border">{pay.status}</td>
              <td className="px-4 py-2 border space-x-2">
                <button
                  className="bg-yellow-400 px-2 py-1 rounded hover:bg-yellow-500"
                  onClick={() => openModal(pay)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="bg-red-500 px-2 py-1 rounded text-white hover:bg-red-600"
                  onClick={() => handleDelete(pay.id)}
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/80 bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-bold mb-4">
              {editingPayment ? "Modifier le paiement" : "Ajouter un paiement"}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Montant</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Statut</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border px-3 py-2 rounded"
                >
                  <option>En attente</option>
                  <option>Payé</option>
                  <option>Remboursé</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentsTable;

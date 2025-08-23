import React, { useState } from "react";
import AddUserModal from "../Modal/AddUserModal";
import EditUserModal from "../Modal/EditUserModal";

const UsersTable = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [usersList, setUsersList] = useState(users || []);

  // 🔎 Filtrer
  const filteredUsers = usersList.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🗑️ Supprimer
  const handleDeleteUser = (id) => {
    if (window.confirm("Êtes-vous sûr ?")) {
      setUsersList((prev) => prev.filter((u) => u.id !== id));
    }
  };

  // ➕ Ajouter
  const handleAddUser = (newUser) => {
    const user = { ...newUser, id: Date.now() };
    setUsersList((prev) => [...prev, user]);
    setShowAddModal(false);
  };

  // ✏️ Modifier
  const handleEditUser = (updatedUser) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setEditUser(null);
  };

  // 📊 Stats
  const stats = usersList.reduce(
    (acc, u) => {
      acc[u.role] = (acc[u.role] || 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          Gestion des utilisateurs
        </h2>

        <div className="flex gap-4 items-center">
          {/* Barre de recherche */}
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
      <div className="grid grid-cols-3 gap-4 mb-6">
        {Object.entries(stats).map(([role, count]) => (
          <div
            key={role}
            className="p-4 bg-gray-100 rounded-lg text-center shadow"
          >
            <p className="text-lg font-bold">{count}</p>
            <p className="text-sm text-gray-600">{role}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-black text-white">
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Nom</th>
              <th className="px-4 py-3 text-left">Rôle</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user.id}
                className={`border-b ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-gray-100`}
              >
                <td className="px-4 py-3">{user.id}</td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.role}</td>
                <td className="px-4 py-3 flex gap-2">
                  {/* Modifier */}
                  <button
                    onClick={() => setEditUser(user)}
                    className="w-8 h-8 bg-yellow-400 text-white rounded-full hover:bg-yellow-500"
                  >
                    ✏️
                  </button>

                  {/* Supprimer */}
                  <button
                    onClick={() => handleDeleteUser(user.id)}
                    className="w-8 h-8 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucun utilisateur trouvé
          </div>
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddUserModal onClose={() => setShowAddModal(false)} onAdd={handleAddUser} />
      )}
      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onSave={handleEditUser}
        />
      )}
    </div>
  );
};

export default UsersTable;

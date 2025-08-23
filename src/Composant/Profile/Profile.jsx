// profil user
import React from "react";
// assets import
import adminImg from "../../assets/admin.png";
import clientImg from "../../assets/client.png";
import medecinImg from "../../assets/medecin.png";

const profileImages = {
  admin: adminImg,
  client: clientImg,
  medecin: medecinImg,
};
const Profile = ({ role }) => {
  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md">
      <img
        src={profileImages[role]}
        alt={role}
        className="w-12 h-12 rounded-full border"
      />
      <div>
        <p className="font-semibold capitalize">{role}</p>
        <p className="text-sm text-gray-500">Connecté</p>
      </div>
    </div>
  );
};

export default Profile;


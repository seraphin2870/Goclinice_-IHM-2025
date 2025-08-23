import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");

  // fonction de connexion
  const connecter = (e) => {
    e.preventDefault();

    // Ici tu feras l'appel backend (fetch/axios vers Django)
    console.log("Connexion avec :", { email, role, password });

    if (role === "admin") {
      localStorage.setItem("role", "admin");
      window.location.href = "/dashboard"; // redirige vers dashboard admin
    } else if (role === "client") {
      localStorage.setItem("role", "client");
      window.location.href = "/dashboard"; // redirige vers dashboard client
    } else if (role === "medecin") {
      localStorage.setItem("role", "medecin");
      window.location.href = "/dashboard"; // redirige vers dashboard medecin
    }
  };

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 items-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-3">Se connecter</h2>

        <img
          alt="Logo clinique"
          src="/src/image/clinique.png"
          className="mx-auto h-25 w-80"
        />

        <form className="space-y-6" onSubmit={connecter}>
          {/* Email */}
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">
              Email
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.94 4.44A2 2 0 0 1 4.4 4h11.2a2 2 0 0 1 1.46.44L10 10.06 2.94 4.44ZM2 5.68V14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5.68l-7.29 5.74a1 1 0 0 1-1.42 0L2 5.68Z" />
                </svg>
              </span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@flowbite.com"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
            </div>
          </div>

          {/* Role */}
          <div>
            <label htmlFor="role" className="block mb-2 text-sm font-medium text-gray-900">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Selectionnez votre role</option>
              <option value="admin">Administrateur</option>
              <option value="client">Client</option>
              <option value="medecin">Medecin</option>
            </select>
          </div>

          {/* Mot de passe */}
          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
              Mot de passe
            </label>
            <div className="flex mb-2">
              <span className="inline-flex items-center px-3 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2V6a5 5 0 0 0-5-5Zm3 8H9V6a3 3 0 1 1 6 0v3Z" />
                </svg>
              </span>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
            </div>
            <div className="text-sm text-right">
              <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Mot de passe oublié ?
              </a>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
          >
            Se connecter
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Pas encore membre ?{" "}
          <Link to="/formCreer" className="font-semibold text-indigo-600 hover:text-indigo-500">
            Créez votre compte
          </Link>
        </p>
      </div>
    </div>
  );
}

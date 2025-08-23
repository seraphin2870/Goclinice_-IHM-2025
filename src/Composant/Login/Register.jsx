import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const inscrire = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    // 👉 Ici tu feras ton appel backend Django pour l’inscription
    console.log("Nouvel utilisateur :", { email, password });

    // Après succès
    alert("Inscription réussie !");
    window.location.href = "/"; // redirige vers la page login
  };

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 items-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Inscription</h2>

        <img
          alt="Logo clinique"
          src="/src/image/clinique.png"
          className="mx-auto h-25 w-80"
        />

        <form className="space-y-6 w-full" onSubmit={inscrire}>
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
                placeholder="name@exemple.com"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900">
              Mot de passe
            </label>
            <div className="flex">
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
          </div>

          {/* Confirmation */}
          <div>
            <label htmlFor="confirm" className="block mb-2 text-sm font-medium text-gray-900">
              Confirmer le mot de passe
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2V6a5 5 0 0 0-5-5Zm3 8H9V6a3 3 0 1 1 6 0v3Z" />
                </svg>
              </span>
              <input
                type="password"
                id="confirm"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirmer mot de passe"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
          >
            Créer un compte
          </button>

          <p className="text-center text-sm text-gray-500">
            Vous avez déjà un compte ?{" "}
            <Link to="/" className="font-semibold text-indigo-600 hover:text-indigo-500">
              Se connecter
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

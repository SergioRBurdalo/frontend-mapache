import { getGoogleLoginUrl } from "../api/auth";
import logoMapache from "../assets/mapache.svg";
import googleDriveIcon from "../assets/google-drive.svg";

export default function Login() {
  const handleLogin = async () => {
    const url = await getGoogleLoginUrl();
    window.location.href = url;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1b1b1b] to-[#2a2a2a] p-6">
      {/* CARD */}
      <div className="bg-[#F4F2ED] w-full max-w-sm rounded-2xl shadow-xl p-10 flex flex-col items-center animate-fadeIn">

        {/* LOGO */}
        <img
          src={logoMapache}
          alt="Logo Mapache"
          className="w-24 h-24 mb-6"
        />

        {/* TÍTULO */}
        <h1 className="text-2xl font-bold text-[#2A2A2A] mb-2">
          ¡Bienvenido!
        </h1>

        <p className="text-sm text-gray-600 mb-8 text-center">
          Conéctate para gestionar tus ciudades NFC en tu Google Drive.
        </p>

        {/* BOTÓN GOOGLE DRIVE */}
        <button
          onClick={handleLogin}
          className="w-full flex items-center justify-center gap-3 
                     bg-white border border-gray-300 rounded-xl py-3 px-4
                     shadow-md hover:bg-gray-50 
                     active:scale-95 transition-all duration-150"
        >
          <img src={googleDriveIcon} className="w-6 h-6" alt="Google Drive" />
          <span className="font-semibold text-[#2A2A2A]">
            Conectar con Google Drive
          </span>
        </button>

        {/* PIE */}
        <p className="text-xs text-gray-500 mt-6 text-center leading-tight">
          Solo utilizamos tu Google Drive para guardar tus fotos. <br />
          No compartimos ni guardamos nada.
        </p>

      </div>
    </div>
  );
}

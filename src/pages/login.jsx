
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/config";

function Login() {
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(
        auth,
        googleProvider
      );

      console.log("User:", result.user);
      alert("Մուտքը հաջողվեց!");
    } catch (error) {
      console.error("Login Error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-blue-950 mb-6">
          Evoca Bank
        </h1>

        <p className="mb-6 text-gray-500">
          Մուտք գործիր քո հաշիվ
        </p>

        <button
          onClick={handleGoogleLogin}
          className="w-full bg-blue-950 text-white p-3 rounded-lg hover:bg-blue-800"
        >
          Continue with Google
        </button>

      </div>
    </div>
  );
}

export default Login;

import Login from "./Login";
import Register2 from "./Register2";

export default function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-white rounded-xl shadow-xl max-w-5xl w-full">
        {/* Login Form */}
        <div className="px-4 border-r md:border-r md:pr-8">
          <h2 className="text-xl font-bold text-center mb-4">Login</h2>
          <Login />
        </div>

        {/* Register Form */}
        <div className="px-4 md:pl-8">
          <h2 className="text-xl font-bold text-center mb-4">Register</h2>
          <Register2 />
        </div>
      </div>
    </div>
  );
}

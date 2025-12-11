export default function CreateAccount({ newName, setNewName, register }) {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
      <div className="p-6 bg-gray-800 rounded-2xl shadow-xl w-96">
        <h1 className="text-xl font-bold mb-4">Create Account</h1>

        <input
          type="text"
          placeholder="Enter your username"
          className="w-full mb-3 px-3 py-2 bg-gray-700 rounded-lg"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />

        <button
          onClick={register}
          className="w-full bg-blue-500 py-2 rounded-lg font-semibold"
        >
          Register
        </button>
      </div>
    </div>
  );
}

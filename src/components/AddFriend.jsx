export default function AddFriend({
  friendAddress,
  friendName,
  setFriendAddress,
  setFriendName,
  addFriend
}) {
  return (
    <div className="p-4 border-t border-gray-700">
      <h3 className="text-sm font-semibold mb-2 text-white">Add Friend</h3>

      <input
        type="text"
        placeholder="Friend address"
        className="w-full px-3 py-2 bg-gray-700 rounded mb-2"
        value={friendAddress}
        onChange={(e) => setFriendAddress(e.target.value)}
      />

      <input
        type="text"
        placeholder="Friend name"
        className="w-full px-3 py-2 bg-gray-700 rounded mb-2"
        value={friendName}
        onChange={(e) => setFriendName(e.target.value)}
      />

      <button
        className="w-full bg-blue-500 py-2 rounded-lg"
        onClick={addFriend}
      >
        Add Friend
      </button>
    </div>
  );
}

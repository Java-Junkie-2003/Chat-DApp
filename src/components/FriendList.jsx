export default function FriendList({ friends, selected, setSelected }) {
  return (
    <div className="flex-1 overflow-y-auto">
      {friends.map((fr, idx) => (
        <button
          key={idx}
          onClick={() => setSelected(fr.pubkey)}
          className={`w-full px-4 py-3 border-b border-gray-700 hover:bg-gray-700 ${
            selected === fr.pubkey ? "bg-gray-700" : ""
          }`}
        >
          <div className="flex gap-3 items-center">
            <div className="w-10 h-10 bg-purple-500 rounded-full text-xl flex justify-center items-center">
              👤
            </div>
            <div>
              <p className="text-white font-semibold">{fr.name}</p>
              <p className="text-gray-400 text-xs">{fr.pubkey.slice(0, 10)}...</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

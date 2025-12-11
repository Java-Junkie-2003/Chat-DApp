export default function UserInfoPanel({ selectedFriend, friends }) {
    const friend = friends.find(
        f => String(f.pubkey).toLowerCase() === String(selectedFriend).toLowerCase()
    );
    if (!selectedFriend) {
        return (
            <div className="flex items-center justify-center h-full text-gray-300">
                No user selected
            </div>
        );
    }

    return (
        <div className="text-white p-6 flex flex-col gap-6">

            {/* Avatar */}
            <div className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl shadow-lg">
                    👤
                </div>

                <h3 className="mt-4 text-xl font-semibold">{friend?.name}</h3>
                <p className="text-gray-400 text-sm">{selectedFriend.slice(0, 18)}...</p>
            </div>

            {/* Options */}
            <div className="space-y-4">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xl">
                    <p>Notification</p>
                </div>

                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xl">
                    <p>Shared media</p>
                </div>

                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xl text-red-300 cursor-pointer">
                    Block user
                </div>
            </div>
        </div>
    );
}

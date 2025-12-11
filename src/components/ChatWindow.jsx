import MessageBubble from "./MessageBubble";

export default function ChatWindow({
    selectedFriend,
    messages,
    current,
    setCurrent,
    sendMsg,
    account,
    friends
}) {
    const friend = friends.find(
        f => String(f.pubkey).toLowerCase() === String(selectedFriend).toLowerCase()
    );
    if (!selectedFriend) {
        return (
            <div className="flex h-full items-center justify-center text-gray-300">
                Select a conversation
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">

            {/* TITLE BAR */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center backdrop-blur-xl bg-white/10">
                <div>
                    <h2 className="text-xl font-semibold">{friend?.name}</h2>
                    <p className="text-xs text-gray-300">{selectedFriend.slice(0, 12)}...</p>
                </div>
            </div>

            {/* MESSAGE LIST */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, idx) => (
                    <MessageBubble key={idx} msg={msg} account={account} />
                ))}
            </div>

            {/* INPUT BAR */}
            <div className="p-4 border-t border-white/10 flex gap-3 backdrop-blur-xl bg-white/10">
                <input
                    type="text"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                    placeholder="iMessage"
                    className="flex-1 px-4 py-3 bg-white/20 rounded-xl text-white placeholder-gray-400"
                />
                <button
                    onClick={sendMsg}
                    className="px-5 py-3 bg-blue-600 rounded-xl text-white shadow-md"
                >
                    Send
                </button>
            </div>

        </div>
    );
}

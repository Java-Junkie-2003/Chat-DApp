export default function MessageBubble({ msg, account }) {
  const mine = msg.sender.toLowerCase() === account.toLowerCase();

  return (
    <div className={`flex w-full ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs px-4 py-2 rounded-2xl shadow ${
          mine
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-white/20 text-white backdrop-blur-xl border border-white/10 rounded-bl-none"
        }`}
      >
        {msg.msg}
      </div>
    </div>
  );
}

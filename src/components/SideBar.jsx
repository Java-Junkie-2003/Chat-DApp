import FriendList from "./FriendList";
import AddFriend from "./AddFriend";
import CreateAccount from "./CreateAccount";

export default function Sidebar({
  isRegistered,
  isCheckingUser,
  newName,
  setNewName,
  registerUser,
  friends,
  selectedFriend,
  setSelectedFriend,
  friendAddress,
  setFriendAddress,
  friendName,
  setFriendName,
  addFriend,
  account,
  connectWallet,
  goToRegister
}) {
  return (
    <div className="flex flex-col h-full text-white">

      {/* HEADER */}
      <div className="p-6 border-b border-white/10">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">Messages</h2>

          {isRegistered && (
            <button
              className="text-sm text-blue-300 underline"
              onClick={goToRegister}
            >
              Logout
            </button>
          )}
        </div>

        {!account ? (
          <button
            className="w-full mt-4 bg-blue-600 py-2 rounded-xl"
            onClick={connectWallet}
          >
            Connect Wallet
          </button>
        ) : (
          <p className="text-xs text-green-400 mt-2 truncate">
            {account}
          </p>
        )}
      </div>


      {!account && (
        <div className="flex-1 flex items-center justify-center text-gray-300">
          Please connect wallet
        </div>
      )}

      {account && isCheckingUser && (
        <div className="flex-1 flex items-center justify-center text-gray-300">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            <p>Checking account...</p>
          </div>
        </div>
      )}

      {account && !isCheckingUser && !isRegistered && (
        <div className="p-4">
          <CreateAccount
            newName={newName}
            setNewName={setNewName}
            register={registerUser}
          />
        </div>
      )}

      {account && !isCheckingUser && isRegistered && (
        <>
          <FriendList
            friends={friends}
            selected={selectedFriend}
            setSelected={setSelectedFriend}
          />


          <AddFriend
            friendAddress={friendAddress}
            friendName={friendName}
            setFriendAddress={setFriendAddress}
            setFriendName={setFriendName}
            addFriend={addFriend}
          />
        </>
      )}
    </div>
  );
}

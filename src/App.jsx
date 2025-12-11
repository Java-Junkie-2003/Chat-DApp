import { useEffect, useState } from "react";
import useChatContract from "./hooks/useChatContract";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import UserInfoPanel from "./components/UserInfoPanel";
import { parseEthersError } from "./utils/errorParser";
export default function App() {
  const { contract, account, connectWallet } = useChatContract();

  const [isRegistered, setIsRegistered] = useState(false);
  const [isCheckingUser, setIsCheckingUser] = useState(false);
  const [newName, setNewName] = useState("");

  const [friends, setFriends] = useState([]);
  const [friendAddress, setFriendAddress] = useState("");
  const [friendName, setFriendName] = useState("");

  const [selectedFriend, setSelectedFriend] = useState(null);
  const [messages, setMessages] = useState([]);
  const [current, setCurrent] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // check user exists
  const checkUser = async () => {
    if (!contract || !account) return;
    setIsCheckingUser(true);
    try {
      const exists = await contract.checkUserExists(account);
      setIsRegistered(exists);
    } catch (e) {
      console.error("Error checking user:", e);
      setIsRegistered(false);
    } finally {
      setIsCheckingUser(false);
    }
  };

  // register new user

  const registerUser = async () => {
    try {
      const tx = await contract.createAccount(newName);
      console.log("tx", tx);
      await tx.wait();
      setIsRegistered(true);
    } catch (e) {
      setErrorMsg(parseEthersError(e));
      setTimeout(() => setErrorMsg(""), 4000); // tự tắt sau 4s
    }
  };


  // load friend list
  const loadFriends = async () => {
    if (!contract || !account) return;
    const list = await contract.getMyFriendList();
    setFriends(list);
  };

  // add friend
  const addFriend = async () => {
    try {
      const tx = await contract.addFriend(friendAddress, friendName);
      await tx.wait();
      loadFriends();
    } catch (e) {
      setErrorMsg(parseEthersError(e));
      setTimeout(() => setErrorMsg(""), 4000);
    }
  };


  // load messages
  const loadMessages = async () => {
    if (!contract || !selectedFriend) return;
    const msgs = await contract.readMessage(selectedFriend);
    setMessages(msgs);
  };

  // send message
  const sendMsg = async () => {
    try {
      const tx = await contract.sendMessage(selectedFriend, current);
      await tx.wait();
      loadMessages();
    } catch (e) {
      setErrorMsg(parseEthersError(e));
      setTimeout(() => setErrorMsg(""), 4000);
    }
  };


  useEffect(() => {
    if (contract && account) {
      console.log("Account changed, rechecking registration");
      setSelectedFriend(null);
      setMessages([]);
      checkUser();
      loadFriends();
    }
  }, [contract, account]);

  useEffect(() => {
    loadMessages();
  }, [selectedFriend]);

  return (
    <>
      {errorMsg && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          {errorMsg}
        </div>
      )}

      <div className="h-screen w-screen flex bg-cover bg-center relative">

        <div className="absolute inset-0 bg-black/30 backdrop-blur-xl"></div>

        <div className="relative flex w-full h-full p-4 gap-4">

          <div className="w-80 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden flex flex-col">
            <Sidebar
              isRegistered={isRegistered}
              isCheckingUser={isCheckingUser}
              newName={newName}
              setNewName={setNewName}
              registerUser={registerUser}
              friends={friends}
              selectedFriend={selectedFriend}
              setSelectedFriend={setSelectedFriend}
              friendAddress={friendAddress}
              setFriendAddress={setFriendAddress}
              friendName={friendName}
              setFriendName={setFriendName}
              addFriend={addFriend}
              account={account}
              connectWallet={connectWallet}
              goToRegister={() => window.location.reload()}
            />
          </div>

          <div className="flex-1 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
            <ChatWindow
              selectedFriend={selectedFriend}
              messages={messages}
              current={current}
              setCurrent={setCurrent}
              sendMsg={sendMsg}
              account={account}
              friends={friends}
            />
          </div>

          <div className="w-80 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
            <UserInfoPanel selectedFriend={selectedFriend}
              friends={friends} />
          </div>

        </div>
      </div>
    </>

  );

}

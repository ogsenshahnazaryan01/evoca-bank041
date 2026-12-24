
import { useEffect, useState } from "react";

import {
  collection,
  onSnapshot,
  query,
  orderBy,
  addDoc,
  serverTimestamp,
  doc,
  updateDoc
} from "firebase/firestore";

import { db } from "../firebase/config";

import {
  Send,
  MessageCircle,
  Search,
  User,
  ArrowLeft
} from "lucide-react";

function AdminChat() {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Get all customer chats
  useEffect(() => {
    const q = query(
      collection(db, "chats"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setChats(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
      },
      (error) => {
        console.error("Chats Error:", error);
      }
    );

    return unsubscribe;
  }, []);

  // Get selected customer's messages
  useEffect(() => {
    if (!selectedChat) {
      setMessages([]);
      return;
    }

    const q = query(
      collection(
        db,
        "chats",
        selectedChat.id,
        "messages"
      ),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setMessages(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data()
          }))
        );
      },
      (error) => {
        console.error("Messages Error:", error);
      }
    );

    return unsubscribe;
  }, [selectedChat?.id]);

  // Send admin reply
  const sendReply = async (e) => {
    e.preventDefault();

    if (!reply.trim() || !selectedChat || loading) return;

    setLoading(true);

    const text = reply.trim();

    try {
      await addDoc(
        collection(
          db,
          "chats",
          selectedChat.id,
          "messages"
        ),
        {
          text,
          senderId: "admin",
          senderRole: "admin",
          senderName: "Evoca Support",
          createdAt: serverTimestamp()
        }
      );

      await updateDoc(
        doc(db, "chats", selectedChat.id),
        {
          lastMessage: text,
          lastMessageAt: serverTimestamp()
        }
      );

      setReply("");

    } catch (error) {
      console.error("Reply Error:", error);
      alert("Պատասխանը չուղարկվեց։ Ստուգիր Firebase Rules-ը։");

    } finally {
      setLoading(false);
    }
  };

  const filteredChats = chats.filter((chat) => {
    const value = search.toLowerCase();

    return (
      (chat.name || "").toLowerCase().includes(value) ||
      (chat.email || "").toLowerCase().includes(value)
    );
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <h1 className="text-3xl font-bold text-blue-950 mb-6">
        Evoca Bank Support
      </h1>

      <div className="grid md:grid-cols-3 gap-5">

        {/* Customers */}

        <div className={`bg-white rounded-2xl shadow p-4 ${
          selectedChat ? "hidden md:block" : ""
        }`}>

          <h2 className="font-bold text-xl mb-4">
            Customer Chats
          </h2>

          <div className="flex items-center gap-2 border rounded-xl px-3 mb-4">
            <Search size={19} className="text-gray-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Փնտրել հաճախորդին..."
              className="w-full p-3 outline-none"
            />
          </div>

          {filteredChats.length === 0 && (
            <p className="text-gray-400 text-center py-8">
              Հաճախորդներ դեռ չկան
            </p>
          )}

          {filteredChats.map((chat) => (

            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`w-full text-left p-3 mb-2 rounded-xl transition ${
                selectedChat?.id === chat.id
                  ? "bg-purple-100 border border-purple-300"
                  : "bg-gray-50 hover:bg-purple-50"
              }`}
            >

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
                  <User size={22} />
                </div>

                <div className="min-w-0 flex-1">

                  <p className="font-semibold truncate">
                    {chat.name || "Customer"}
                  </p>

                  <p className="text-sm text-gray-500 truncate">
                    {chat.email}
                  </p>

                  <p className="text-xs text-gray-400 truncate mt-1">
                    {chat.lastMessage || "Նոր զրույց"}
                  </p>

                </div>

              </div>

            </button>

          ))}

        </div>

        {/* Chat Area */}

        <div className={`md:col-span-2 bg-white rounded-2xl shadow p-4 ${
          !selectedChat ? "hidden md:flex" : "flex"
        } flex-col min-h-[600px]`}>

          {selectedChat ? (
            <>

              {/* Header */}

              <div className="flex items-center gap-3 border-b pb-4 mb-4">

                <button
                  onClick={() => setSelectedChat(null)}
                  className="md:hidden"
                >
                  <ArrowLeft />
                </button>

                <div className="w-11 h-11 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
                  <User />
                </div>

                <div>
                  <h2 className="font-bold">
                    {selectedChat.name || "Customer"}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {selectedChat.email}
                  </p>
                </div>

              </div>

              {/* Messages */}

              <div className="flex-1 min-h-[350px] max-h-[500px] overflow-y-auto space-y-3 mb-4">

                {messages.map((msg) => (

                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.senderId === "admin"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`p-3 rounded-2xl max-w-[80%] break-words ${
                        msg.senderId === "admin"
                          ? "bg-purple-700 text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >

                      <p className="text-xs opacity-70 mb-1">
                        {msg.senderId === "admin"
                          ? "Evoca Support"
                          : msg.senderName || "Customer"}
                      </p>

                      <p>{msg.text}</p>

                    </div>

                  </div>

                ))}

                {messages.length === 0 && (
                  <p className="text-center text-gray-400 py-10">
                    Հաղորդագրություններ դեռ չկան։
                  </p>
                )}

              </div>

              {/* Reply */}

              <form
                onSubmit={sendReply}
                className="flex gap-2 border-t pt-4"
              >

                <input
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Գրել պատասխան..."
                  className="flex-1 min-w-0 border rounded-xl p-3 outline-none focus:border-purple-500"
                />

                <button
                  type="submit"
                  disabled={loading || !reply.trim()}
                  className="bg-purple-700 text-white px-5 rounded-xl hover:bg-purple-800 disabled:opacity-50"
                >
                  <Send size={21} />
                </button>

              </form>

            </>
          ) : (

            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">

              <MessageCircle size={55} />

              <p className="mt-4">
                Ընտրիր հաճախորդին՝ զրույցը բացելու համար։
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default AdminChat;

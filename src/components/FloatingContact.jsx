
import { useEffect, useState } from "react";

import {
  signInWithPopup,
  onAuthStateChanged
} from "firebase/auth";

import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  setDoc,
  updateDoc
} from "firebase/firestore";

import {
  PhoneCall,
  MessageCircle,
  Send,
  Mail,
  X
} from "lucide-react";

import {
  auth,
  db,
  googleProvider
} from "../firebase/config";

function FloatingContact() {
  const [user, setUser] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);

  // Check logged-in user
  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  // Open Chat + Google Login
  const openChat = async () => {
    try {
      if (loginLoading) return;

      setLoginLoading(true);

      let currentUser = auth.currentUser;

      if (!currentUser) {
        const result = await signInWithPopup(
          auth,
          googleProvider
        );

        currentUser = result.user;
      }

      await setDoc(
        doc(db, "users", currentUser.uid),
        {
          uid: currentUser.uid,
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          photoURL: currentUser.photoURL || "",
          lastLogin: serverTimestamp()
        },
        { merge: true }
      );

      await setDoc(
        doc(db, "chats", currentUser.uid),
        {
          uid: currentUser.uid,
          name: currentUser.displayName || "",
          email: currentUser.email || "",
          lastMessage: "",
          createdAt: serverTimestamp()
        },
        { merge: true }
      );

      setUser(currentUser);
      setChatOpen(true);

    } catch (error) {
      console.error("Google Login Error:", error);
      alert(error.message);

    } finally {
      setLoginLoading(false);
    }
  };

  // Real-time messages
  useEffect(() => {
    if (!user || !chatOpen) return;

    const messagesRef = collection(
      db,
      "chats",
      user.uid,
      "messages"
    );

    const q = query(
      messagesRef,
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
        console.error("Chat Error:", error);
      }
    );

    return unsubscribe;
  }, [user, chatOpen]);

  // Send Message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || !user || loading) return;

    setLoading(true);

    const text = message.trim();

    try {
      await addDoc(
        collection(db, "chats", user.uid, "messages"),
        {
          text,
          senderId: user.uid,
          senderRole: "customer",
          senderName: user.displayName || "User",
          createdAt: serverTimestamp()
        }
      );

      await updateDoc(
        doc(db, "chats", user.uid),
        {
          lastMessage: text,
          lastMessageAt: serverTimestamp()
        }
      );

      setMessage("");

    } catch (error) {
      console.error("Message Error:", error);
      alert("Հաղորդագրությունը չուղարկվեց։ Ստուգիր Firebase-ը։");

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Contact Bar */}

      <div className="fixed right-6 top-20 z-[9999]">

        <div className="bg-white rounded-full shadow-xl p-3 flex flex-col items-center gap-5">

          <a
            href="viber://chat?number=%2B374XXXXXXXX"
            aria-label="Viber"
            className="text-gray-800 hover:text-purple-600 transition"
          >
            <PhoneCall size={25} />
          </a>

          <a
            href="https://wa.me/374XXXXXXXX"
            aria-label="WhatsApp"
            className="text-gray-800 hover:text-green-500 transition"
          >
            <MessageCircle size={25} />
          </a>

          <a
            href="https://t.me/YOUR_USERNAME"
            aria-label="Telegram"
            className="text-gray-800 hover:text-blue-500 transition"
          >
            <Send size={25} />
          </a>

          <a
            href="mailto:info@example.com"
            aria-label="Email"
            className="text-gray-800 hover:text-purple-600 transition"
          >
            <Mail size={25} />
          </a>

        </div>

        {/* Chat Button */}

        <button
          onClick={openChat}
          disabled={loginLoading}
className="w-16 h-16 rounded-full bg-purple-700 text-white shadow-2xl fixed right-3 top-[300px] z-[9999] hover:bg-purple-800 transition-all disabled:opacity-60"          aria-label="Open online chat"
        >
          {loginLoading ? (
            <span className="animate-spin text-2xl">◌</span>
          ) : (
            <MessageCircle size={30} />
          )}
        </button>

      </div>

      {/* Chat Window */}

      {chatOpen && (

        <div className="fixed bottom-24 right-5 z-[60] w-[360px] max-w-[calc(100vw-40px)] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">

          {/* Header */}

          <div className="bg-purple-700 text-white p-4 flex justify-between items-center">

            <div>
              <h3 className="font-bold text-lg">
                Evoca Bank
              </h3>

              <p className="text-sm text-purple-100">
                Online Support
              </p>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              className="hover:bg-purple-600 rounded-full p-1 transition"
              aria-label="Close chat"
            >
              <X size={23} />
            </button>

          </div>

          {/* Messages */}

          <div className="h-80 overflow-y-auto p-4 bg-gray-50">

            <div className="mb-4 text-center text-sm text-gray-500">
              Բարի գալուստ Evoca Bank։
              Ինչո՞վ կարող ենք օգնել։
            </div>

            {messages.map((item) => (

              <div
                key={item.id}
                className={`mb-3 flex ${
                  item.senderId === user?.uid
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`p-3 rounded-xl max-w-[85%] text-sm break-words ${
                    item.senderId === user?.uid
                      ? "bg-purple-600 text-white"
                      : "bg-white border text-gray-800"
                  }`}
                >

                  {item.text}

                </div>

              </div>

            ))}

          </div>

          {/* Send Message */}

          <form
            onSubmit={sendMessage}
            className="p-3 flex gap-2 border-t bg-white"
          >

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Գրեք հաղորդագրություն..."
              className="flex-1 min-w-0 border rounded-full px-4 py-2 outline-none focus:border-purple-500"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="bg-purple-700 text-white rounded-full p-3 hover:bg-purple-800 disabled:opacity-50 transition"
              aria-label="Send message"
            >
              <Send size={19} />
            </button>

          </form>

          <div className="text-center text-xs text-gray-400 py-2">
            Evoca Bank Support
          </div>

        </div>

      )}

    </>
  );
}

export default FloatingContact;

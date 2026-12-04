
import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

import {
  Typography,
  TextField,
  Button,
  Paper,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";

import { getConnections } from "../../APIs/User";

const SOCKET_URL = "http://localhost:8080";

// Both users must generate exactly the same room ID.
const getRoomId = (user1, user2) => {
  return `private_${[String(user1), String(user2)].sort().join("_")}`;
};

const ChatRoom = () => {
  const [connections, setConnections] = useState([]);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);

  const socketRef = useRef(null);
  const selectedRoomRef = useRef(null);

  const userId = localStorage.getItem("crUserId");
  const currentUsername =
    localStorage.getItem("crUserName") || "User";

  // Initialize Socket.IO
  useEffect(() => {
    if (!userId) {
      console.error("User ID not found in localStorage");
      return;
    }

    const socket = io(SOCKET_URL);

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      setIsConnected(true);

      // Rejoin selected room after reconnection.
      if (selectedRoomRef.current) {
        socket.emit("join_room", selectedRoomRef.current);
        console.log("Rejoined room:", selectedRoomRef.current);
      }
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
      setIsConnected(false);
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
      setIsConnected(false);
    });

    // Receive messages
    socket.on("receive_message", (data) => {
      console.log("Received message:", data);

      if (data.room === selectedRoomRef.current) {
        setMessages((prev) => [...prev, data]);
      }
    });

    socket.on("display_typing", (username) => {
      console.log(`${username} is typing...`);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.off("receive_message");
      socket.off("display_typing");
      socket.disconnect();

      socketRef.current = null;
    };
  }, [userId]);

  // Fetch connected users
  useEffect(() => {
    const fetchConnections = async () => {
      try {
        if (!userId) return;

        const response = await getConnections(userId);

        const fetchedConnections =
          response?.data?.connections || [];

        setConnections(fetchedConnections);

        console.log("Connections:", fetchedConnections);
      } catch (error) {
        console.error("Fetching connections failed:", error);
      }
    };

    fetchConnections();
  }, [userId]);

  // Select a user and join their private room
  const handleSelectConnection = (connection) => {
    if (!userId) return;

    const connectionId = connection?._id;

    if (!connectionId) {
      console.error("Connection ID missing:", connection);
      return;
    }

    if (String(connectionId) === String(userId)) {
      console.error("Cannot chat with yourself");
      return;
    }

    const room = getRoomId(userId, connectionId);

    selectedRoomRef.current = room;

    setSelectedConnection(connection);
    setMessages([]);
    setMessage("");

    console.log("Selected user:", connection);
    console.log("Room ID:", room);

    const socket = socketRef.current;

    if (socket?.connected) {
      socket.emit("join_room", room);
      console.log("Joined room:", room);
    } else {
      console.log("Socket not connected yet. Room will be joined on connection.");
    }
  };

  // Send message
  const handleSendMessage = () => {
    const socket = socketRef.current;

    if (!message.trim()) return;

    if (!selectedConnection || !selectedRoomRef.current) {
      console.error("Please select a connection first");
      return;
    }

    if (!socket?.connected) {
      console.error("Socket is not connected");
      return;
    }

    const newMessage = {
      senderId: String(userId),
      receiverId: String(selectedConnection._id),
      username: currentUsername,
      text: message.trim(),
      time: new Date().toLocaleTimeString(),
      room: selectedRoomRef.current,
    };

    console.log("Sending message:", newMessage);

    socket.emit("send_message", newMessage);

    setMessage("");
  };

  return (
    <div className="flex h-screen justify-center bg-[#F4F1EA]">

      <div className="flex h-full max-w-4xl w-full bg-[#F4F1EA]">

        {/* Connections */}
        <div className="w-1/3 bg-[#F4F1EA] shadow-lg p-4 overflow-y-auto">

          <Typography
            variant="h5"
            className="font-bold text-orange-700 mb-4 p-4"
          >
            Connections
          </Typography>

          <Typography
            variant="caption"
            className="block px-4 mb-3"
          >
            {isConnected ? "🟢 Chat server connected" : "🔴 Connecting to chat server..."}
          </Typography>

          <List>
            {connections.length > 0 ? (
              connections.map((connection) => (
                <ListItem
                  key={connection._id}
                  button
                  selected={
                    selectedConnection?._id === connection._id
                  }
                  onClick={() => handleSelectConnection(connection)}
                  className="border mb-2 hover:bg-orange-50/60 hover:border-orange-700 rounded-md transition duration-200"
                >
                  <ListItemAvatar>
                    <Avatar className="bg-orange-700 text-white">
                      {connection.name?.[0]?.toUpperCase() || "U"}
                    </Avatar>
                  </ListItemAvatar>

                  <ListItemText
                    primary={connection.name || "User"}
                  />
                </ListItem>
              ))
            ) : (
              <Typography
                variant="body2"
                className="text-gray-500"
              >
                No connections available.
              </Typography>
            )}
          </List>
        </div>

        {/* Chat Section */}
        <div className="w-2/3 p-4 m-4 flex flex-col bg-white shadow-lg rounded-tl-lg">

          {selectedConnection ? (
            <>
              <Typography
                variant="h5"
                className="font-bold text-orange-700 mb-4 p-4"
              >
                Chatting with {selectedConnection.name}
              </Typography>

              {/* Messages */}
              <Paper
                elevation={3}
                className="flex-1 border border-gray-200 rounded-lg p-4 overflow-y-auto mb-4"
              >
                {messages.length > 0 ? (
                  messages.map((msg, index) => {
                    const isMine =
                      String(msg.senderId) === String(userId);

                    return (
                      <div
                        key={index}
                        className={`flex items-center space-x-3 mb-3 ${
                          isMine ? "flex-row-reverse" : ""
                        }`}
                      >
                        <Avatar className="bg-orange-700 text-white">
                          {(isMine ? "You" : msg.username || "U")
                            [0]
                            .toUpperCase()}
                        </Avatar>

                        <div className="flex flex-col">
                          <Typography
                            variant="subtitle2"
                            className="font-semibold text-orange-700"
                          >
                            {isMine ? "You" : msg.username || "User"}

                            <span className="text-gray-400 text-xs ml-2">
                              {msg.time}
                            </span>
                          </Typography>

                          <Typography
                            variant="body2"
                            className="text-gray-700"
                          >
                            {msg.text}
                          </Typography>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <Typography
                    variant="body1"
                    className="text-gray-500 text-center"
                  >
                    No messages yet. Start the conversation!
                  </Typography>
                )}
              </Paper>

              {/* Message Input */}
              <div className="flex items-center space-x-3">

                <TextField
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder={`Message ${selectedConnection.name}...`}
                  variant="outlined"
                  fullWidth
                  className="bg-white rounded-lg"
                />

                <Button
                  onClick={handleSendMessage}
                  variant="contained"
                  disabled={!message.trim() || !isConnected}
                  className="h-12 w-24 bg-[#0B1220] hover:bg-orange-700 transition duration-200"
                >
                  Send
                </Button>

              </div>
            </>
          ) : (
            <Typography
              variant="h6"
              className="text-gray-600 self-center mt-10"
            >
              Select a connection to start chatting.
            </Typography>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;

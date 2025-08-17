import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { ChatArea } from "./ChatArea";
import { UserProfile } from "./UserProfile";

export interface ChatRoom {
  id: string;
  name: string;
  type: "channel" | "direct";
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount?: number;
  isOnline?: boolean;
  avatar?: string;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  timestamp: Date;
  type: "text" | "image" | "file";
  isOwn?: boolean;
}

export const ChatLayout = () => {
  const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null);
  const [currentUser] = useState({
    id: "user1",
    name: "John Doe",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    status: "online" as const
  });

  // Mock data - in real app this would come from Supabase
  const mockRooms: ChatRoom[] = [
    {
      id: "general",
      name: "# general",
      type: "channel",
      lastMessage: "Hey everyone! How's it going?",
      lastMessageTime: new Date(Date.now() - 5 * 60 * 1000),
      unreadCount: 3
    },
    {
      id: "random",
      name: "# random",
      type: "channel",
      lastMessage: "Check out this cool article!",
      lastMessageTime: new Date(Date.now() - 30 * 60 * 1000)
    },
    {
      id: "user2",
      name: "Sarah Wilson",
      type: "direct",
      lastMessage: "Thanks for the help earlier!",
      lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      unreadCount: 1,
      isOnline: true,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5e0?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: "user3",
      name: "Mike Johnson",
      type: "direct",
      lastMessage: "Let's catch up tomorrow",
      lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isOnline: false,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <div className="flex h-screen bg-gradient-chat">
      <Sidebar 
        rooms={mockRooms}
        selectedRoom={selectedRoom}
        onRoomSelect={setSelectedRoom}
      />
      
      <div className="flex-1 flex flex-col">
        {selectedRoom ? (
          <ChatArea 
            room={selectedRoom}
            currentUser={currentUser}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h2 className="text-xl font-semibold mb-2">Welcome to Chat</h2>
              <p className="text-muted-foreground">Select a channel or direct message to start chatting</p>
            </div>
          </div>
        )}
      </div>

      <UserProfile user={currentUser} />
    </div>
  );
};
import { useState, useEffect, useRef } from "react";
import { Send, Paperclip, Smile, Hash, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ChatRoom, Message } from "./ChatLayout";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

interface ChatAreaProps {
  room: ChatRoom;
  currentUser: {
    id: string;
    name: string;
    avatar?: string;
    status: string;
  };
}

export const ChatArea = ({ room, currentUser, onStartCall }: ChatAreaProps) => {
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock messages - in real app this would come from Supabase
  useEffect(() => {
    const mockMessages: Message[] = [
      {
        id: "1",
        content: "Hey everyone! Welcome to the chat room 👋",
        senderId: "user2",
        senderName: "Sarah Wilson",
        senderAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5e0?w=100&h=100&fit=crop&crop=face",
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        type: "text"
      },
      {
        id: "2",
        content: "Thanks for setting this up! This looks really clean and modern.",
        senderId: "user3",
        senderName: "Mike Johnson",
        senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        type: "text"
      },
      {
        id: "3",
        content: "I love the real-time messaging! The UI is super responsive.",
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderAvatar: currentUser.avatar,
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        type: "text",
        isOwn: true
      },
      {
        id: "4",
        content: "The design reminds me of Discord but with a modern twist. Great work! 🎉",
        senderId: "user2",
        senderName: "Sarah Wilson",
        senderAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5e0?w=100&h=100&fit=crop&crop=face",
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        type: "text"
      }
    ];
    setMessages(mockMessages);
  }, [room.id, currentUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      timestamp: new Date(),
      type: "text",
      isOwn: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage("");

    // Simulate typing response
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const responses = [
          "That's awesome!",
          "I totally agree!",
          "Thanks for sharing!",
          "Interesting point!",
          "Let me think about that...",
          "Great idea! 💡"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const responseMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: randomResponse,
          senderId: "user2",
          senderName: "Sarah Wilson",
          senderAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5e0?w=100&h=100&fit=crop&crop=face",
          timestamp: new Date(),
          type: "text"
        };
        
        setMessages(prev => [...prev, responseMessage]);
      }, 2000);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="h-16 border-b border-border bg-card px-6 flex items-center gap-4">
        <div className="flex items-center gap-3">
          {room.type === "channel" ? (
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
              <Hash className="w-4 h-4 text-primary" />
            </div>
          ) : (
            <div className="relative">
              <Avatar className="w-8 h-8">
                <AvatarImage src={room.avatar} />
                <AvatarFallback>{room.name[0]}</AvatarFallback>
              </Avatar>
              {room.isOnline && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-online rounded-full border-2 border-card"></div>
              )}
            </div>
          )}
          <div>
            <h2 className="font-semibold">{room.name}</h2>
            {room.type === "direct" && (
              <p className="text-xs text-muted-foreground">
                {room.isOnline ? "Active now" : "Last seen recently"}
              </p>
            )}
            {room.type === "channel" && (
              <p className="text-xs text-muted-foreground">
                4 members
              </p>
            )}
          </div>
        </div>
        
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {room.type === "channel" ? "Public" : "Private"}
          </Badge>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => {
          const showAvatar = index === 0 || messages[index - 1].senderId !== message.senderId;
          const isLastFromSender = index === messages.length - 1 || messages[index + 1].senderId !== message.senderId;
          
          return (
            <MessageBubble
              key={message.id}
              message={message}
              showAvatar={showAvatar}
              isLastFromSender={isLastFromSender}
            />
          );
        })}
        
        {isTyping && (
          <TypingIndicator 
            userName="Sarah Wilson"
            userAvatar="https://images.unsplash.com/photo-1494790108755-2616b612b5e0?w=100&h=100&fit=crop&crop=face"
          />
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-center gap-3">
          <Button size="sm" variant="ghost" className="h-9 w-9 p-0">
            <Paperclip className="w-4 h-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Input
              placeholder={`Message ${room.name}...`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-20 bg-chat-input border-border focus:border-primary"
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
              <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                <Smile className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <Button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
import { Search, Hash, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ChatRoom } from "./ChatLayout";
import { useState } from "react";

interface SidebarProps {
  rooms: ChatRoom[];
  selectedRoom: ChatRoom | null;
  onRoomSelect: (room: ChatRoom) => void;
}

export const Sidebar = ({ rooms, selectedRoom, onRoomSelect }: SidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRooms = rooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const channels = filteredRooms.filter(room => room.type === "channel");
  const directMessages = filteredRooms.filter(room => room.type === "direct");

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  return (
    <div className="w-64 bg-chat-sidebar border-r border-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          ChatApp
        </h1>
        <div className="mt-3 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-chat-input border-border"
          />
        </div>
      </div>

      {/* Room Lists */}
      <div className="flex-1 overflow-y-auto">
        {/* Channels */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Channels
            </h2>
            <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-1">
            {channels.map((room) => (
              <div
                key={room.id}
                onClick={() => onRoomSelect(room)}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all hover:bg-secondary ${
                  selectedRoom?.id === room.id ? "bg-primary/20 border border-primary/30" : ""
                }`}
              >
                <Hash className="w-4 h-4 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">
                      {room.name.replace("# ", "")}
                    </span>
                    {room.unreadCount && (
                      <Badge variant="secondary" className="text-xs px-1.5 py-0.5 min-w-[20px] h-5">
                        {room.unreadCount}
                      </Badge>
                    )}
                  </div>
                  {room.lastMessage && (
                    <p className="text-xs text-muted-foreground truncate">
                      {room.lastMessage}
                    </p>
                  )}
                </div>
                {room.lastMessageTime && (
                  <span className="text-xs text-muted-foreground">
                    {formatTime(room.lastMessageTime)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Direct Messages */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Direct Messages
            </h2>
            <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-1">
            {directMessages.map((room) => (
              <div
                key={room.id}
                onClick={() => onRoomSelect(room)}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all hover:bg-secondary ${
                  selectedRoom?.id === room.id ? "bg-primary/20 border border-primary/30" : ""
                }`}
              >
                <div className="relative">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={room.avatar} />
                    <AvatarFallback>{room.name[0]}</AvatarFallback>
                  </Avatar>
                  {room.isOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-online rounded-full border-2 border-chat-sidebar"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">
                      {room.name}
                    </span>
                    {room.unreadCount && (
                      <Badge variant="secondary" className="text-xs px-1.5 py-0.5 min-w-[20px] h-5">
                        {room.unreadCount}
                      </Badge>
                    )}
                  </div>
                  {room.lastMessage && (
                    <p className="text-xs text-muted-foreground truncate">
                      {room.lastMessage}
                    </p>
                  )}
                </div>
                {room.lastMessageTime && (
                  <span className="text-xs text-muted-foreground">
                    {formatTime(room.lastMessageTime)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
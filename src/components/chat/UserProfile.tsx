import { Settings, Mic, MicOff, Headphones, LogOut } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface UserProfileProps {
  user: {
    id: string;
    name: string;
    avatar?: string;
    status: string;
  };
  onSignOut: () => Promise<void>;
}

export const UserProfile = ({ user, onSignOut }: UserProfileProps) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);

  return (
    <div className="w-60 bg-chat-sidebar border-l border-border flex flex-col">
      {/* User Info */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-online rounded-full border-2 border-chat-sidebar"></div>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">{user.name}</h3>
            <Badge variant="secondary" className="text-xs">
              {user.status}
            </Badge>
          </div>
        </div>
        
        {/* Voice Controls */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={isMuted ? "destructive" : "secondary"}
            onClick={() => setIsMuted(!isMuted)}
            className="flex-1"
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button>
          <Button
            size="sm"
            variant={isDeafened ? "destructive" : "secondary"}
            onClick={() => setIsDeafened(!isDeafened)}
            className="flex-1"
          >
            <Headphones className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="secondary">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Online Users */}
      <div className="flex-1 p-4">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Online — 3
        </h4>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b5e0?w=100&h=100&fit=crop&crop=face" />
                <AvatarFallback>SW</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-online rounded-full border-2 border-chat-sidebar"></div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Sarah Wilson</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" />
                <AvatarFallback>MJ</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-muted rounded-full border-2 border-chat-sidebar"></div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Mike Johnson</p>
              <p className="text-xs text-muted-foreground">Away</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-online rounded-full border-2 border-chat-sidebar"></div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{user.name} (You)</p>
              <p className="text-xs text-muted-foreground">Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-border">
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onSignOut}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );
};
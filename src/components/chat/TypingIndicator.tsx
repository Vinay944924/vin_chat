import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface TypingIndicatorProps {
  userName: string;
  userAvatar?: string;
}

export const TypingIndicator = ({ userName, userAvatar }: TypingIndicatorProps) => {
  return (
    <div className="flex gap-3 mt-4 opacity-70">
      <Avatar className="w-8 h-8">
        <AvatarImage src={userAvatar} />
        <AvatarFallback>{userName[0]}</AvatarFallback>
      </Avatar>
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium">{userName}</span>
          <span className="text-xs text-typing">is typing...</span>
        </div>
        
        <div className="bg-chat-bubble-received px-4 py-3 rounded-2xl rounded-bl-md w-16 flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-muted-foreground rounded-full typing-dots"></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full typing-dots" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full typing-dots" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};
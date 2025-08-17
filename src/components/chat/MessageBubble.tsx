import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Message } from "./ChatLayout";

interface MessageBubbleProps {
  message: Message;
  showAvatar: boolean;
  isLastFromSender: boolean;
}

export const MessageBubble = ({ message, showAvatar, isLastFromSender }: MessageBubbleProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (message.isOwn) {
    return (
      <div className={`flex justify-end ${showAvatar ? 'mt-4' : 'mt-1'} message-enter`}>
        <div className="max-w-xs lg:max-w-md">
          <div 
            className={`bg-chat-bubble-sent text-white px-4 py-2 shadow-message ${
              showAvatar && isLastFromSender 
                ? 'rounded-2xl' 
                : showAvatar 
                ? 'rounded-2xl rounded-br-md'
                : isLastFromSender
                ? 'rounded-2xl rounded-tr-md rounded-br-2xl'
                : 'rounded-2xl rounded-tr-md rounded-br-md'
            }`}
          >
            <p className="text-sm break-words">{message.content}</p>
          </div>
          {isLastFromSender && (
            <div className="flex justify-end mt-1">
              <span className="text-xs text-muted-foreground">
                {formatTime(message.timestamp)}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex gap-3 ${showAvatar ? 'mt-4' : 'mt-1'} message-enter`}>
      <div className="w-8 h-8 flex-shrink-0">
        {showAvatar ? (
          <Avatar className="w-8 h-8">
            <AvatarImage src={message.senderAvatar} />
            <AvatarFallback>{message.senderName[0]}</AvatarFallback>
          </Avatar>
        ) : null}
      </div>
      
      <div className="flex-1 max-w-xs lg:max-w-md">
        {showAvatar && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium">{message.senderName}</span>
            <span className="text-xs text-muted-foreground">
              {formatTime(message.timestamp)}
            </span>
          </div>
        )}
        
        <div 
          className={`bg-chat-bubble-received px-4 py-2 shadow-message ${
            showAvatar && isLastFromSender 
              ? 'rounded-2xl' 
              : showAvatar 
              ? 'rounded-2xl rounded-bl-md'
              : isLastFromSender
              ? 'rounded-2xl rounded-tl-md rounded-bl-2xl'
              : 'rounded-2xl rounded-tl-md rounded-bl-md'
          }`}
        >
          <p className="text-sm break-words">{message.content}</p>
        </div>
        
        {isLastFromSender && !showAvatar && (
          <div className="mt-1">
            <span className="text-xs text-muted-foreground">
              {formatTime(message.timestamp)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
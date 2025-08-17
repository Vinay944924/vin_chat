import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { AuthForm } from "@/components/auth/AuthForm";
import { ChatLayout } from "@/components/chat/ChatLayout";
import { CallInterface } from "@/components/call/CallInterface";

const Index = () => {
  const { user, isLoading } = useAuth();
  const [currentCall, setCurrentCall] = useState<{
    id: string;
    caller: { id: string; name: string; avatar?: string };
    type: 'audio' | 'video';
    isIncoming: boolean;
  } | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background/90 to-primary/5">
        <div className="animate-pulse text-center">
          <div className="w-12 h-12 bg-primary/20 rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading VinChat...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm onAuthSuccess={() => {}} />;
  }

  return (
    <>
      <ChatLayout 
        onStartCall={(contactId, callType) => {
          setCurrentCall({
            id: `call-${Date.now()}`,
            caller: { id: contactId, name: "Contact Name" },
            type: callType,
            isIncoming: false,
          });
        }}
      />
      
      {currentCall && (
        <CallInterface
          callId={currentCall.id}
          caller={currentCall.caller}
          callType={currentCall.type}
          isIncoming={currentCall.isIncoming}
          onEndCall={() => setCurrentCall(null)}
          onAcceptCall={() => {}}
          onDeclineCall={() => setCurrentCall(null)}
        />
      )}
    </>
  );
};

export default Index;

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useWebRTC } from '@/hooks/useWebRTC';
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CallInterfaceProps {
  callId: string;
  caller: {
    id: string;
    name: string;
    avatar?: string;
  };
  isIncoming?: boolean;
  callType: 'audio' | 'video';
  onEndCall: () => void;
  onAcceptCall?: () => void;
  onDeclineCall?: () => void;
}

export const CallInterface = ({
  callId,
  caller,
  isIncoming = false,
  callType,
  onEndCall,
  onAcceptCall,
  onDeclineCall,
}: CallInterfaceProps) => {
  const [isVideoEnabled, setIsVideoEnabled] = useState(callType === 'video');
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [callAccepted, setCallAccepted] = useState(!isIncoming);

  const {
    isConnecting,
    isConnected,
    localVideoRef,
    remoteVideoRef,
    startCall,
    answerCall,
    endCall,
    toggleVideo,
    toggleAudio,
  } = useWebRTC({
    onConnectionStateChange: (state) => {
      if (state === 'connected') {
        setCallAccepted(true);
      }
    },
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isConnected]);

  useEffect(() => {
    if (!isIncoming) {
      startCall(callType === 'video');
    }
  }, [isIncoming, callType, startCall]);

  const handleAcceptCall = async () => {
    if (onAcceptCall) {
      onAcceptCall();
    }
    // In a real implementation, you would receive the offer from the signaling server
    // For demo purposes, we'll simulate accepting the call
    setCallAccepted(true);
  };

  const handleDeclineCall = () => {
    if (onDeclineCall) {
      onDeclineCall();
    }
    onEndCall();
  };

  const handleEndCall = () => {
    endCall();
    onEndCall();
  };

  const handleToggleVideo = () => {
    toggleVideo();
    setIsVideoEnabled(!isVideoEnabled);
  };

  const handleToggleAudio = () => {
    toggleAudio();
    setIsAudioEnabled(!isAudioEnabled);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl h-full max-h-[80vh] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={caller.avatar} />
              <AvatarFallback>{caller.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{caller.name}</h3>
              <div className="flex items-center gap-2">
                <Badge variant={isConnected ? "default" : "secondary"}>
                  {isConnecting ? "Connecting..." : isConnected ? "Connected" : isIncoming ? "Incoming call" : "Calling..."}
                </Badge>
                {callType === 'video' && <Video className="w-4 h-4" />}
                {callType === 'audio' && <Phone className="w-4 h-4" />}
              </div>
            </div>
          </div>
          
          {isConnected && (
            <div className="text-sm text-muted-foreground">
              {formatDuration(callDuration)}
            </div>
          )}
        </div>

        {/* Video Area */}
        <div className="flex-1 relative bg-muted rounded-lg overflow-hidden mb-6">
          {callType === 'video' ? (
            <>
              {/* Remote Video */}
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              
              {/* Local Video (Picture-in-Picture) */}
              <div className="absolute top-4 right-4 w-48 h-36 bg-muted-foreground/20 rounded-lg overflow-hidden">
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              </div>
            </>
          ) : (
            /* Audio Call Display */
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Avatar className="w-32 h-32 mx-auto mb-4">
                  <AvatarImage src={caller.avatar} />
                  <AvatarFallback className="text-4xl">{caller.name[0]}</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-semibold mb-2">{caller.name}</h3>
                <p className="text-muted-foreground">
                  {isConnected ? "Audio call in progress" : "Connecting..."}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          {isIncoming && !callAccepted ? (
            /* Incoming Call Controls */
            <div className="flex gap-4">
              <Button
                size="lg"
                variant="destructive"
                onClick={handleDeclineCall}
                className="rounded-full w-16 h-16"
              >
                <PhoneOff className="w-6 h-6" />
              </Button>
              <Button
                size="lg"
                onClick={handleAcceptCall}
                className="rounded-full w-16 h-16 bg-green-600 hover:bg-green-700"
              >
                <Phone className="w-6 h-6" />
              </Button>
            </div>
          ) : (
            /* Active Call Controls */
            <div className="flex gap-4">
              {callType === 'video' && (
                <Button
                  size="lg"
                  variant={isVideoEnabled ? "secondary" : "destructive"}
                  onClick={handleToggleVideo}
                  className="rounded-full w-14 h-14"
                >
                  {isVideoEnabled ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
              )}
              
              <Button
                size="lg"
                variant={isAudioEnabled ? "secondary" : "destructive"}
                onClick={handleToggleAudio}
                className="rounded-full w-14 h-14"
              >
                {isAudioEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </Button>

              <Button
                size="lg"
                variant="secondary"
                className="rounded-full w-14 h-14"
              >
                <Monitor className="w-5 h-5" />
              </Button>

              <Button
                size="lg"
                variant="destructive"
                onClick={handleEndCall}
                className="rounded-full w-16 h-16"
              >
                <PhoneOff className="w-6 h-6" />
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
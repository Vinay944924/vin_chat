import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { Search, UserPlus, Phone, Video, MessageSquare } from 'lucide-react';

interface Contact {
  id: string;
  user_id: string;
  contact_user_id: string;
  status: 'pending' | 'accepted' | 'blocked';
  profiles: {
    id: string;
    username: string;
    display_name: string;
    avatar_url?: string;
    status: 'online' | 'away' | 'busy' | 'offline';
  };
}

interface ContactsListProps {
  onStartCall: (contactId: string, callType: 'audio' | 'video') => void;
  onStartChat: (contactId: string) => void;
}

export const ContactsList = ({ onStartCall, onStartChat }: ContactsListProps) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchContacts();
    }
  }, [user]);

  const fetchContacts = async () => {
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select(`
          *,
          profiles!contacts_contact_user_id_fkey (
            id,
            username,
            display_name,
            avatar_url,
            status
          )
        `)
        .eq('user_id', user?.id)
        .eq('status', 'accepted');

      if (error) throw error;
      setContacts((data as Contact[]) || []);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      toast({
        title: "Error",
        description: "Failed to load contacts",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addContact = async (email: string) => {
    try {
      // First, find the user by email
      const { data: profiles, error: profileError } = await supabase
        .from('profiles')
        .select('id')
        .ilike('username', email)
        .single();

      if (profileError || !profiles) {
        toast({
          title: "User not found",
          description: "No user found with that email/username",
          variant: "destructive",
        });
        return;
      }

      // Add contact request
      const { error } = await supabase
        .from('contacts')
        .insert({
          user_id: user?.id,
          contact_user_id: profiles.id,
          status: 'pending'
        });

      if (error) throw error;

      toast({
        title: "Contact request sent",
        description: "Your contact request has been sent",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.profiles.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.profiles.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'busy': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (isLoading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-muted rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-1/3" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-lg font-semibold">Contacts</h2>
          <Badge variant="secondary">{contacts.length}</Badge>
        </div>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Add Contact */}
        <div className="flex gap-2">
          <Input
            placeholder="Enter email or username"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                addContact(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
          />
          <Button size="sm" variant="outline">
            <UserPlus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Contacts List */}
      <div className="flex-1 overflow-y-auto">
        {filteredContacts.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            <UserPlus className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No contacts yet</p>
            <p className="text-sm">Add friends to start chatting and calling</p>
          </div>
        ) : (
          <div className="p-2">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors group"
              >
                {/* Avatar with status */}
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={contact.profiles.avatar_url} />
                    <AvatarFallback>
                      {contact.profiles.display_name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${getStatusColor(contact.profiles.status)}`}
                  />
                </div>

                {/* Contact Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {contact.profiles.display_name}
                  </p>
                  <p className="text-sm text-muted-foreground truncate">
                    @{contact.profiles.username}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onStartChat(contact.profiles.id)}
                    className="w-8 h-8 p-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onStartCall(contact.profiles.id, 'audio')}
                    className="w-8 h-8 p-0"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onStartCall(contact.profiles.id, 'video')}
                    className="w-8 h-8 p-0"
                  >
                    <Video className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
"use client";

import { useState, useRef, useEffect } from "react";
import {
    Send, Paperclip, MoreVertical, Phone, Video, ArrowLeft,
    Search, Users, User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { messages, teamMessages, events, bookingRequests } from "@/lib/dummy-data";

// Mock conversation list for photographer
const clientConversations = [
    {
        id: 1,
        clientName: "Rahul Sharma",
        clientAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
        lastMessage: "Yes please! That would be great.",
        timestamp: "11:20 AM",
        unread: 0,
        eventName: "Rahul & Anjali Wedding"
    },
    {
        id: 2,
        clientName: "Deepak Menon",
        clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
        lastMessage: "Looking for a photographer...",
        timestamp: "2 hrs ago",
        unread: 1,
        eventName: "Birthday Celebration"
    },
    {
        id: 3,
        clientName: "Sita Krishnan",
        clientAvatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100",
        lastMessage: "Can you share more details?",
        timestamp: "Yesterday",
        unread: 3,
        eventName: "Engagement"
    }
];

const teamConversations = [
    {
        id: 1,
        eventName: "Rahul & Anjali Wedding",
        memberCount: 3,
        lastMessage: "I've shared the schedule in the drive folder.",
        timestamp: "9:45 AM",
        unread: 2
    },
    {
        id: 2,
        eventName: "Corporate Annual Meet",
        memberCount: 2,
        lastMessage: "Equipment is ready for tomorrow.",
        timestamp: "Yesterday",
        unread: 0
    }
];

export default function PhotographerChatPage() {
    const [chatType, setChatType] = useState<"clients" | "team">("clients");
    const [selectedChat, setSelectedChat] = useState<number | null>(null);
    const [newMessage, setNewMessage] = useState("");
    const [chatMessages, setChatMessages] = useState(messages);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const selectedClientConv = chatType === "clients"
        ? clientConversations.find(c => c.id === selectedChat)
        : null;
    const selectedTeamConv = chatType === "team"
        ? teamConversations.find(t => t.id === selectedChat)
        : null;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatMessages, selectedChat]);

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;

        const newMsg = {
            id: chatMessages.length + 1,
            from: "photographer" as const,
            senderName: "Arjun Photography",
            senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
            text: newMessage,
            timestamp: new Date().toISOString()
        };

        setChatMessages([...chatMessages, newMsg]);
        setNewMessage("");
    };

    return (
        <div className="h-[calc(100vh-3.5rem-4rem)] md:h-[calc(100vh-0rem)] flex">
            {/* Conversation List */}
            <div className={`w-full md:w-80 lg:w-96 border-r border-border flex flex-col ${selectedChat ? "hidden md:flex" : "flex"
                }`}>
                {/* Search & Tabs */}
                <div className="p-4 border-b border-border space-y-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Search conversations..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Tabs value={chatType} onValueChange={(v) => {
                        setChatType(v as "clients" | "team");
                        setSelectedChat(null);
                    }}>
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="clients" className="gap-2">
                                <User className="w-4 h-4" />
                                Clients
                            </TabsTrigger>
                            <TabsTrigger value="team" className="gap-2">
                                <Users className="w-4 h-4" />
                                Team
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                {/* Conversations */}
                <ScrollArea className="flex-1">
                    {chatType === "clients" ? (
                        <div className="divide-y divide-border">
                            {clientConversations.map((conv) => (
                                <button
                                    key={conv.id}
                                    onClick={() => setSelectedChat(conv.id)}
                                    className={`w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors text-left ${selectedChat === conv.id ? "bg-muted" : ""
                                        }`}
                                >
                                    <div className="relative">
                                        <Avatar className="w-12 h-12">
                                            <AvatarImage src={conv.clientAvatar} />
                                            <AvatarFallback>{conv.clientName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium truncate">{conv.clientName}</p>
                                            <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                                        </div>
                                        <p className="text-xs text-primary truncate">{conv.eventName}</p>
                                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                                            {conv.lastMessage}
                                        </p>
                                    </div>
                                    {conv.unread > 0 && (
                                        <Badge className="bg-primary text-primary-foreground rounded-full h-5 min-w-5">
                                            {conv.unread}
                                        </Badge>
                                    )}
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="divide-y divide-border">
                            {teamConversations.map((conv) => (
                                <button
                                    key={conv.id}
                                    onClick={() => setSelectedChat(conv.id)}
                                    className={`w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors text-left ${selectedChat === conv.id ? "bg-muted" : ""
                                        }`}
                                >
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Users className="w-6 h-6 text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium truncate">{conv.eventName}</p>
                                            <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground">{conv.memberCount} members</p>
                                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                                            {conv.lastMessage}
                                        </p>
                                    </div>
                                    {conv.unread > 0 && (
                                        <Badge className="bg-primary text-primary-foreground rounded-full h-5 min-w-5">
                                            {conv.unread}
                                        </Badge>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 flex flex-col ${selectedChat ? "flex" : "hidden md:flex"
                }`}>
                {selectedChat ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 px-4 border-b border-border flex items-center justify-between bg-background">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedChat(null)}
                                    className="md:hidden text-muted-foreground hover:text-foreground"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                {chatType === "clients" && selectedClientConv && (
                                    <>
                                        <Avatar className="w-10 h-10">
                                            <AvatarImage src={selectedClientConv.clientAvatar} />
                                            <AvatarFallback>{selectedClientConv.clientName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{selectedClientConv.clientName}</p>
                                            <p className="text-xs text-primary">{selectedClientConv.eventName}</p>
                                        </div>
                                    </>
                                )}
                                {chatType === "team" && selectedTeamConv && (
                                    <>
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Users className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-medium">{selectedTeamConv.eventName}</p>
                                            <p className="text-xs text-muted-foreground">{selectedTeamConv.memberCount} members</p>
                                        </div>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-1">
                                {chatType === "clients" && (
                                    <>
                                        <Button variant="ghost" size="icon">
                                            <Phone className="w-5 h-5" />
                                        </Button>
                                        <Button variant="ghost" size="icon">
                                            <Video className="w-5 h-5" />
                                        </Button>
                                    </>
                                )}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="w-5 h-5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>View Event</DropdownMenuItem>
                                        {chatType === "team" && <DropdownMenuItem>Manage Members</DropdownMenuItem>}
                                        <DropdownMenuItem>Mute Notifications</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        {/* Messages */}
                        <ScrollArea className="flex-1 p-4">
                            <div className="space-y-4">
                                {(chatType === "clients" ? chatMessages : teamMessages).map((msg) => {
                                    const isMe = msg.from === "photographer" || (chatType === "team" && msg.senderName === "Arjun Mehta");
                                    return (
                                        <div
                                            key={msg.id}
                                            className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : ""}`}
                                        >
                                            {!isMe && (
                                                <Avatar className="w-8 h-8">
                                                    <AvatarImage src={msg.senderAvatar} />
                                                    <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                            )}
                                            <div className={`max-w-[70%] ${isMe ? "items-end" : "items-start"}`}>
                                                {chatType === "team" && !isMe && (
                                                    <p className="text-xs text-muted-foreground mb-1 ml-1">{msg.senderName}</p>
                                                )}
                                                <div className={`rounded-2xl px-4 py-2.5 ${isMe
                                                        ? "bg-primary text-primary-foreground rounded-br-md"
                                                        : "bg-muted rounded-bl-md"
                                                    }`}>
                                                    <p className="text-sm">{msg.text}</p>
                                                    <p className={`text-xs mt-1 ${isMe ? "text-primary-foreground/70" : "text-muted-foreground"
                                                        }`}>
                                                        {new Date(msg.timestamp).toLocaleTimeString([], {
                                                            hour: "2-digit",
                                                            minute: "2-digit"
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                                <div ref={messagesEndRef} />
                            </div>
                        </ScrollArea>

                        {/* Message Input */}
                        <div className="p-4 border-t border-border bg-background">
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" className="shrink-0">
                                    <Paperclip className="w-5 h-5" />
                                </Button>
                                <Input
                                    placeholder="Type a message..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                                    className="flex-1"
                                />
                                <Button
                                    size="icon"
                                    onClick={handleSendMessage}
                                    disabled={!newMessage.trim()}
                                    className="shrink-0"
                                >
                                    <Send className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    /* Empty State */
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                                <Send className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium">Select a conversation</h3>
                            <p className="text-muted-foreground mt-1">Choose a chat to start messaging</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

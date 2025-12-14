"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Paperclip, MoreVertical, Phone, Video, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { messages, photographers } from "@/lib/dummy-data";

// Mock conversation list
const conversations = [
    {
        id: 1,
        photographerId: 1,
        lastMessage: "Yes, I'm available on that date.",
        timestamp: "10:45 AM",
        unread: 2
    },
    {
        id: 2,
        photographerId: 2,
        lastMessage: "I'll send you the quote shortly.",
        timestamp: "Yesterday",
        unread: 0
    },
    {
        id: 3,
        photographerId: 3,
        lastMessage: "Looking forward to the shoot!",
        timestamp: "Dec 10",
        unread: 0
    }
];

export default function ChatPage() {
    const [selectedConversation, setSelectedConversation] = useState<number | null>(null);
    const [newMessage, setNewMessage] = useState("");
    const [chatMessages, setChatMessages] = useState(messages);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const selectedPhotographer = selectedConversation
        ? photographers.find(p => p.id === conversations.find(c => c.id === selectedConversation)?.photographerId)
        : null;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [chatMessages, selectedConversation]);

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;

        const newMsg = {
            id: chatMessages.length + 1,
            from: "user" as const,
            senderName: "Rahul Sharma",
            senderAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
            text: newMessage,
            timestamp: new Date().toISOString()
        };

        setChatMessages([...chatMessages, newMsg]);
        setNewMessage("");
    };

    // Mobile: Show conversation list when none selected
    // Desktop: Show split view
    return (
        <div className="h-[calc(100vh-3.5rem-4rem)] md:h-[calc(100vh-0rem)] flex">
            {/* Conversation List */}
            <div className={`w-full md:w-80 lg:w-96 border-r border-border flex flex-col ${selectedConversation ? "hidden md:flex" : "flex"
                }`}>
                {/* Search */}
                <div className="p-4 border-b border-border">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Search conversations..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>

                {/* Conversations */}
                <ScrollArea className="flex-1">
                    <div className="divide-y divide-border">
                        {conversations.map((conv) => {
                            const photographer = photographers.find(p => p.id === conv.photographerId);
                            if (!photographer) return null;

                            return (
                                <button
                                    key={conv.id}
                                    onClick={() => setSelectedConversation(conv.id)}
                                    className={`w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors text-left ${selectedConversation === conv.id ? "bg-muted" : ""
                                        }`}
                                >
                                    <div className="relative">
                                        <Avatar className="w-12 h-12">
                                            <AvatarImage src={photographer.avatar} />
                                            <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium truncate">{photographer.businessName}</p>
                                            <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate mt-0.5">
                                            {conv.lastMessage}
                                        </p>
                                    </div>
                                    {conv.unread > 0 && (
                                        <Badge className="bg-primary text-primary-foreground rounded-full h-5 min-w-5 flex items-center justify-center">
                                            {conv.unread}
                                        </Badge>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 flex flex-col ${selectedConversation ? "flex" : "hidden md:flex"
                }`}>
                {selectedConversation && selectedPhotographer ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 px-4 border-b border-border flex items-center justify-between bg-background">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedConversation(null)}
                                    className="md:hidden text-muted-foreground hover:text-foreground"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <Avatar className="w-10 h-10">
                                    <AvatarImage src={selectedPhotographer.avatar} />
                                    <AvatarFallback>{selectedPhotographer.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">{selectedPhotographer.businessName}</p>
                                    <p className="text-xs text-green-600">Online</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <Button variant="ghost" size="icon">
                                    <Phone className="w-5 h-5" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                    <Video className="w-5 h-5" />
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="w-5 h-5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                                        <DropdownMenuItem>View Booking</DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">Block</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        {/* Messages */}
                        <ScrollArea className="flex-1 p-4">
                            <div className="space-y-4">
                                {chatMessages.map((msg) => {
                                    const isUser = msg.from === "user";
                                    return (
                                        <div
                                            key={msg.id}
                                            className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : ""}`}
                                        >
                                            {!isUser && (
                                                <Avatar className="w-8 h-8">
                                                    <AvatarImage src={msg.senderAvatar} />
                                                    <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                            )}
                                            <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${isUser
                                                    ? "bg-primary text-primary-foreground rounded-br-md"
                                                    : "bg-muted rounded-bl-md"
                                                }`}>
                                                <p className="text-sm">{msg.text}</p>
                                                <p className={`text-xs mt-1 ${isUser ? "text-primary-foreground/70" : "text-muted-foreground"
                                                    }`}>
                                                    {new Date(msg.timestamp).toLocaleTimeString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit"
                                                    })}
                                                </p>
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
                            <p className="text-muted-foreground mt-1">Choose a photographer to start chatting</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

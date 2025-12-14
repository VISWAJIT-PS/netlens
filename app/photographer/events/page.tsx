"use client";

import { useState } from "react";
import {
    Plus, Search, Calendar, MapPin, Users, MessageCircle,
    Image as ImageIcon, Star, ChevronRight, MoreVertical,
    Trash2, Edit2, UserPlus, Receipt
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { events, teamMessages, getStatusColor } from "@/lib/dummy-data";
import Link from "next/link";

export default function PhotographerEventsPage() {
    const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
    const [eventFilter, setEventFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
    const [newMessage, setNewMessage] = useState("");

    const filteredEvents = events.filter(event => {
        if (eventFilter !== "all" && event.status !== eventFilter) return false;
        if (searchQuery && !event.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    return (
        <div className="pb-20 md:pb-8 h-[calc(100vh-3.5rem)] flex flex-col md:flex-row">
            {/* Events List */}
            <div className={`w-full md:w-96 lg:w-[400px] border-r border-border flex flex-col ${selectedEvent ? "hidden md:flex" : "flex"
                }`}>
                {/* Header */}
                <div className="p-4 border-b border-border space-y-3">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg font-semibold">Events</h1>
                        <Button size="sm">
                            <Plus className="w-4 h-4 mr-2" />
                            New Event
                        </Button>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Search events..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Select value={eventFilter} onValueChange={setEventFilter}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Events</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="approved">Approved</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Event List */}
                <ScrollArea className="flex-1">
                    <div className="divide-y divide-border">
                        {filteredEvents.map((event) => (
                            <button
                                key={event.id}
                                onClick={() => setSelectedEvent(event)}
                                className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${selectedEvent?.id === event.id ? "bg-muted" : ""
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center shrink-0">
                                        <span className="text-lg font-bold text-primary">
                                            {new Date(event.date).getDate()}
                                        </span>
                                        <span className="text-[10px] text-primary uppercase">
                                            {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-medium truncate">{event.name}</p>
                                            <Badge className={getStatusColor(event.status)} variant="secondary">
                                                {event.status}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground truncate mt-0.5">{event.eventType}</p>
                                        <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
                                            <MapPin className="w-3 h-3" />
                                            <span className="truncate">{event.location}</span>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            {/* Event Details */}
            <div className={`flex-1 flex flex-col ${selectedEvent ? "flex" : "hidden md:flex"
                }`}>
                {selectedEvent ? (
                    <>
                        {/* Event Header */}
                        <div className="p-4 border-b border-border bg-background">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setSelectedEvent(null)}
                                        className="md:hidden text-muted-foreground"
                                    >
                                        <ChevronRight className="w-5 h-5 rotate-180" />
                                    </button>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-xl font-semibold">{selectedEvent.name}</h2>
                                            <Badge className={getStatusColor(selectedEvent.status)}>
                                                {selectedEvent.status}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{selectedEvent.eventType}</p>
                                    </div>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="w-5 h-5" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>
                                            <Edit2 className="w-4 h-4 mr-2" />
                                            Edit Event
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Receipt className="w-4 h-4 mr-2" />
                                            Create Invoice
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="text-destructive">
                                            <Trash2 className="w-4 h-4 mr-2" />
                                            Delete Event
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        {/* Event Tabs */}
                        <Tabs defaultValue="details" className="flex-1 flex flex-col">
                            <TabsList className="mx-4 mt-2 grid grid-cols-4">
                                <TabsTrigger value="details">Details</TabsTrigger>
                                <TabsTrigger value="chat">Chat</TabsTrigger>
                                <TabsTrigger value="gallery">Gallery</TabsTrigger>
                                <TabsTrigger value="team">Team</TabsTrigger>
                            </TabsList>

                            {/* Details Tab */}
                            <TabsContent value="details" className="flex-1 overflow-auto p-4 space-y-4">
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-base">Event Information</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex items-start gap-3">
                                            <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">
                                                    {new Date(selectedEvent.date).toLocaleDateString("en-IN", {
                                                        weekday: "long", year: "numeric", month: "long", day: "numeric"
                                                    })}
                                                </p>
                                                <p className="text-sm text-muted-foreground">{selectedEvent.eventType}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">{selectedEvent.venue}</p>
                                                <p className="text-sm text-muted-foreground">{selectedEvent.location}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-base">Client</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Avatar>
                                                    <AvatarImage src={selectedEvent.clientAvatar} />
                                                    <AvatarFallback>{selectedEvent.clientName.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{selectedEvent.clientName}</p>
                                                    <p className="text-sm text-muted-foreground">Client</p>
                                                </div>
                                            </div>
                                            <Button variant="outline" size="sm">
                                                <MessageCircle className="w-4 h-4 mr-2" />
                                                Message
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-base">Notes</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">{selectedEvent.notes}</p>
                                    </CardContent>
                                </Card>

                                {selectedEvent.rating && (
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-base">Client Rating</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <Star key={i} className={`w-5 h-5 ${i <= selectedEvent.rating! ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                                                ))}
                                                <span className="ml-2 font-medium">{selectedEvent.rating}/5</span>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}
                            </TabsContent>

                            {/* Chat Tab */}
                            <TabsContent value="chat" className="flex-1 flex flex-col m-0 p-0">
                                <ScrollArea className="flex-1 p-4">
                                    <div className="space-y-4">
                                        {teamMessages.map((msg) => (
                                            <div key={msg.id} className="flex items-start gap-3">
                                                <Avatar className="w-8 h-8">
                                                    <AvatarImage src={msg.senderAvatar} />
                                                    <AvatarFallback>{msg.senderName.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <p className="font-medium text-sm">{msg.senderName}</p>
                                                        <span className="text-xs text-muted-foreground">
                                                            {new Date(msg.timestamp).toLocaleTimeString([], {
                                                                hour: "2-digit", minute: "2-digit"
                                                            })}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm mt-1">{msg.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </ScrollArea>
                                <div className="p-4 border-t">
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="Type a message..."
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                        />
                                        <Button>Send</Button>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Gallery Tab */}
                            <TabsContent value="gallery" className="flex-1 overflow-auto p-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-medium">Event Gallery</h3>
                                    <Button size="sm">
                                        <Plus className="w-4 h-4 mr-2" />
                                        Upload Photos
                                    </Button>
                                </div>
                                {selectedEvent.gallery.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {selectedEvent.gallery.map((img, i) => (
                                            <div key={i} className="aspect-square rounded-lg overflow-hidden relative group">
                                                <img src={img} alt="" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <Button size="icon" variant="secondary" className="h-8 w-8">
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 border-2 border-dashed rounded-xl">
                                        <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                                        <p className="text-muted-foreground">No photos uploaded yet</p>
                                        <Button variant="outline" className="mt-4">Upload Photos</Button>
                                    </div>
                                )}
                            </TabsContent>

                            {/* Team Tab */}
                            <TabsContent value="team" className="flex-1 overflow-auto p-4">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-medium">Team Members</h3>
                                    <Dialog open={showAddMemberDialog} onOpenChange={setShowAddMemberDialog}>
                                        <DialogTrigger asChild>
                                            <Button size="sm">
                                                <UserPlus className="w-4 h-4 mr-2" />
                                                Add Member
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Add Team Member</DialogTitle>
                                                <DialogDescription>Add a team member to this event</DialogDescription>
                                            </DialogHeader>
                                            <div className="space-y-4 py-4">
                                                <div className="space-y-2">
                                                    <Label>Name</Label>
                                                    <Input placeholder="Team member name" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Role</Label>
                                                    <Select>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select role" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="assistant">Assistant Photographer</SelectItem>
                                                            <SelectItem value="videographer">Videographer</SelectItem>
                                                            <SelectItem value="editor">Photo Editor</SelectItem>
                                                            <SelectItem value="other">Other</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Email/Phone</Label>
                                                    <Input placeholder="Contact information" />
                                                </div>
                                            </div>
                                            <DialogFooter>
                                                <Button variant="outline" onClick={() => setShowAddMemberDialog(false)}>Cancel</Button>
                                                <Button onClick={() => setShowAddMemberDialog(false)}>Add Member</Button>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                                <div className="space-y-3">
                                    {selectedEvent.teamMembers.length > 0 ? (
                                        selectedEvent.teamMembers.map((member) => (
                                            <Card key={member.id}>
                                                <CardContent className="p-4">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-3">
                                                            <Avatar>
                                                                <AvatarImage src={member.avatar} />
                                                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <p className="font-medium">{member.name}</p>
                                                                <p className="text-sm text-muted-foreground">{member.role}</p>
                                                            </div>
                                                        </div>
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon">
                                                                    <MoreVertical className="w-4 h-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem>
                                                                    <MessageCircle className="w-4 h-4 mr-2" />
                                                                    Message
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem className="text-destructive">
                                                                    <Trash2 className="w-4 h-4 mr-2" />
                                                                    Remove
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))
                                    ) : (
                                        <div className="text-center py-12 border-2 border-dashed rounded-xl">
                                            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                                            <p className="text-muted-foreground">No team members added</p>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>
                        </Tabs>
                    </>
                ) : (
                    /* Empty State */
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                                <Calendar className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-lg font-medium">Select an event</h3>
                            <p className="text-muted-foreground mt-1">Choose an event to view details</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

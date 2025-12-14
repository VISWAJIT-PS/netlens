"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, MapPin, Star, MessageCircle, Image as ImageIcon, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { events, photographers, getStatusColor } from "@/lib/dummy-data";
import { useRouter } from "next/navigation";

export default function UserEventsPage() {
    const router = useRouter();
    const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
    const [userRating, setUserRating] = useState(0);

    // Filter events for the current user
    const userEvents = events;

    const upcomingEvents = userEvents.filter(e => e.status === "approved");
    const pendingEvents = userEvents.filter(e => e.status === "pending");
    const completedEvents = userEvents.filter(e => e.status === "completed");

    const getPhotographerForEvent = (eventId: number) => {
        // In real app, would be linked to event
        return photographers[0];
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="px-4 h-14 flex items-center max-w-4xl mx-auto">
                    <h1 className="text-lg font-semibold">My Events</h1>
                </div>
            </div>

            <div className="px-4 py-6 max-w-4xl mx-auto">
                <Tabs defaultValue="upcoming">
                    <TabsList className="grid w-full grid-cols-3 mb-6">
                        <TabsTrigger value="upcoming" className="gap-2">
                            Upcoming
                            {upcomingEvents.length > 0 && (
                                <Badge variant="secondary" className="ml-1">{upcomingEvents.length}</Badge>
                            )}
                        </TabsTrigger>
                        <TabsTrigger value="pending" className="gap-2">
                            Pending
                            {pendingEvents.length > 0 && (
                                <Badge variant="secondary" className="ml-1">{pendingEvents.length}</Badge>
                            )}
                        </TabsTrigger>
                        <TabsTrigger value="completed" className="gap-2">
                            Completed
                        </TabsTrigger>
                    </TabsList>

                    {/* Upcoming Events */}
                    <TabsContent value="upcoming" className="space-y-4">
                        {upcomingEvents.length === 0 ? (
                            <EmptyState message="No upcoming events" />
                        ) : (
                            upcomingEvents.map((event) => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    photographer={getPhotographerForEvent(event.id)}
                                    onClick={() => setSelectedEvent(event)}
                                />
                            ))
                        )}
                    </TabsContent>

                    {/* Pending Events */}
                    <TabsContent value="pending" className="space-y-4">
                        {pendingEvents.length === 0 ? (
                            <EmptyState message="No pending requests" />
                        ) : (
                            pendingEvents.map((event) => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    photographer={getPhotographerForEvent(event.id)}
                                    onClick={() => setSelectedEvent(event)}
                                />
                            ))
                        )}
                    </TabsContent>

                    {/* Completed Events */}
                    <TabsContent value="completed" className="space-y-4">
                        {completedEvents.length === 0 ? (
                            <EmptyState message="No completed events yet" />
                        ) : (
                            completedEvents.map((event) => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    photographer={getPhotographerForEvent(event.id)}
                                    onClick={() => setSelectedEvent(event)}
                                    showRating
                                />
                            ))
                        )}
                    </TabsContent>
                </Tabs>
            </div>

            {/* Event Details Dialog */}
            <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
                <DialogContent className="sm:max-w-lg max-h-[90vh]">
                    {selectedEvent && (
                        <>
                            <DialogHeader>
                                <DialogTitle>{selectedEvent.name}</DialogTitle>
                            </DialogHeader>
                            <ScrollArea className="max-h-[60vh]">
                                <div className="space-y-4 pr-4">
                                    {/* Status */}
                                    <div className="flex items-center gap-2">
                                        <Badge className={getStatusColor(selectedEvent.status)}>
                                            {selectedEvent.status.charAt(0).toUpperCase() + selectedEvent.status.slice(1)}
                                        </Badge>
                                        <span className="text-sm text-muted-foreground">
                                            {new Date(selectedEvent.date).toLocaleDateString("en-IN", {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            })}
                                        </span>
                                    </div>

                                    {/* Photographer */}
                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="flex items-center gap-3">
                                                <Avatar>
                                                    <AvatarImage src={photographers[0].avatar} />
                                                    <AvatarFallback>P</AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1">
                                                    <p className="font-medium">{photographers[0].businessName}</p>
                                                    <p className="text-sm text-muted-foreground">{photographers[0].title}</p>
                                                </div>
                                                <Button size="sm" variant="outline" onClick={() => {
                                                    setSelectedEvent(null);
                                                    router.push("/user/chat");
                                                }}>
                                                    <MessageCircle className="w-4 h-4 mr-1" />
                                                    Chat
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Details */}
                                    <div className="space-y-3">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">{selectedEvent.venue}</p>
                                                <p className="text-sm text-muted-foreground">{selectedEvent.location}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <CalendarIcon className="w-5 h-5 text-muted-foreground mt-0.5" />
                                            <div>
                                                <p className="font-medium">{selectedEvent.eventType}</p>
                                                <p className="text-sm text-muted-foreground">{selectedEvent.notes}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Gallery (for completed events) */}
                                    {selectedEvent.status === "completed" && selectedEvent.gallery.length > 0 && (
                                        <>
                                            <Separator />
                                            <div>
                                                <h4 className="font-medium mb-3 flex items-center gap-2">
                                                    <ImageIcon className="w-4 h-4" />
                                                    Event Gallery
                                                </h4>
                                                <div className="grid grid-cols-3 gap-2">
                                                    {selectedEvent.gallery.map((img, i) => (
                                                        <div key={i} className="aspect-square rounded-lg overflow-hidden">
                                                            <img src={img} alt="" className="w-full h-full object-cover" />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Rating (for completed events) */}
                                    {selectedEvent.status === "completed" && (
                                        <>
                                            <Separator />
                                            <div>
                                                <h4 className="font-medium mb-3">Rate Your Experience</h4>
                                                <div className="flex items-center gap-1">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <button
                                                            key={star}
                                                            onClick={() => setUserRating(star)}
                                                            className="p-1"
                                                        >
                                                            <Star
                                                                className={`w-8 h-8 ${star <= (userRating || selectedEvent.rating || 0)
                                                                        ? "fill-yellow-400 text-yellow-400"
                                                                        : "text-muted"
                                                                    }`}
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </ScrollArea>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}

function EventCard({
    event,
    photographer,
    onClick,
    showRating = false
}: {
    event: typeof events[0];
    photographer: typeof photographers[0];
    onClick: () => void;
    showRating?: boolean;
}) {
    return (
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
            <CardContent className="p-4">
                <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex flex-col items-center justify-center shrink-0">
                        <span className="text-2xl font-bold text-primary">
                            {new Date(event.date).getDate()}
                        </span>
                        <span className="text-xs text-primary uppercase">
                            {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <h3 className="font-semibold truncate">{event.name}</h3>
                                <p className="text-sm text-muted-foreground">{event.eventType}</p>
                            </div>
                            <Badge className={getStatusColor(event.status)}>
                                {event.status}
                            </Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {event.location}
                            </div>
                            {showRating && event.rating && (
                                <div className="flex items-center gap-1">
                                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                                    {event.rating}
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                            <Avatar className="w-6 h-6">
                                <AvatarImage src={photographer.avatar} />
                                <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">{photographer.businessName}</span>
                        </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                </div>
            </CardContent>
        </Card>
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <CalendarIcon className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">{message}</p>
        </div>
    );
}

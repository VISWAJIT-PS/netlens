"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar as CalendarIcon, MapPin, Clock, FileText, CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { photographers, locations, formatPrice } from "@/lib/dummy-data";

const eventTypes = [
    "Wedding",
    "Pre-wedding",
    "Engagement",
    "Birthday",
    "Corporate Event",
    "Product Shoot",
    "Portrait Session",
    "Other"
];

export default function BookingPage() {
    const router = useRouter();
    const [selectedDate, setSelectedDate] = useState<Date>();
    const [selectedPhotographer, setSelectedPhotographer] = useState<string>("");
    const [eventType, setEventType] = useState<string>("");
    const [location, setLocation] = useState<string>("");
    const [venue, setVenue] = useState("");
    const [notes, setNotes] = useState("");
    const [showConfirmation, setShowConfirmation] = useState(false);

    const photographer = photographers.find(p => p.id.toString() === selectedPhotographer);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowConfirmation(true);
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="flex items-center gap-4 px-4 h-14 max-w-3xl mx-auto">
                    <button onClick={() => router.back()} className="text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="text-lg font-semibold">Book a Photographer</h1>
                </div>
            </div>

            <div className="px-4 py-6 max-w-3xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Select Photographer */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="text-primary font-medium text-sm">1</span>
                                </div>
                                Select Photographer
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Select value={selectedPhotographer} onValueChange={setSelectedPhotographer}>
                                <SelectTrigger className="h-12">
                                    <SelectValue placeholder="Choose a photographer" />
                                </SelectTrigger>
                                <SelectContent>
                                    {photographers.filter(p => p.available).map(p => (
                                        <SelectItem key={p.id} value={p.id.toString()}>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="w-8 h-8">
                                                    <AvatarImage src={p.avatar} />
                                                    <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{p.businessName}</p>
                                                    <p className="text-xs text-muted-foreground">{p.location} • {formatPrice(p.startingPrice)}</p>
                                                </div>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {photographer && (
                                <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="w-12 h-12">
                                            <AvatarImage src={photographer.avatar} />
                                            <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <p className="font-medium">{photographer.businessName}</p>
                                            <p className="text-sm text-muted-foreground">{photographer.title}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-primary">{formatPrice(photographer.startingPrice)}</p>
                                            <p className="text-xs text-muted-foreground">starting</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Event Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="text-primary font-medium text-sm">2</span>
                                </div>
                                Event Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Event Type</Label>
                                <Select value={eventType} onValueChange={setEventType}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select event type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {eventTypes.map(type => (
                                            <SelectItem key={type} value={type}>{type}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Event Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button variant="outline" className="w-full h-11 justify-start text-left font-normal">
                                            <CalendarIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                                            {selectedDate ? selectedDate.toLocaleDateString("en-IN", {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric"
                                            }) : "Select date"}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={setSelectedDate}
                                            disabled={(date) => date < new Date()}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>City</Label>
                                    <Select value={location} onValueChange={setLocation}>
                                        <SelectTrigger>
                                            <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                                            <SelectValue placeholder="Select city" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {locations.map(loc => (
                                                <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Venue Name</Label>
                                    <Input
                                        placeholder="e.g., Taj Hotel, Beach Resort"
                                        value={venue}
                                        onChange={(e) => setVenue(e.target.value)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Additional Notes */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="text-primary font-medium text-sm">3</span>
                                </div>
                                Additional Information
                            </CardTitle>
                            <CardDescription>Share any specific requirements or preferences</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                placeholder="Tell the photographer about your event, special requirements, number of guests, specific shots you want, etc."
                                className="min-h-[120px] resize-none"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </CardContent>
                    </Card>

                    {/* Submit Button */}
                    <Button type="submit" className="w-full h-12 text-base shadow-lg shadow-primary/25">
                        Send Booking Request
                    </Button>
                </form>
            </div>

            {/* Confirmation Dialog */}
            <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader className="text-center">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <DialogTitle>Booking Request Sent!</DialogTitle>
                        <DialogDescription>
                            Your booking request has been sent to the photographer. They will respond within 24 hours.
                        </DialogDescription>
                    </DialogHeader>

                    {photographer && (
                        <div className="my-4 p-4 bg-muted/50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={photographer.avatar} />
                                    <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="font-medium">{photographer.businessName}</p>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CalendarIcon className="w-3.5 h-3.5" />
                                        {selectedDate?.toLocaleDateString()}
                                    </div>
                                </div>
                                <Badge variant="secondary">Pending</Badge>
                            </div>
                        </div>
                    )}

                    <Separator />

                    <div className="flex flex-col gap-2 mt-2">
                        <Button onClick={() => router.push("/user/chat")}>
                            Chat with Photographer
                        </Button>
                        <Button variant="outline" onClick={() => router.push("/user/discover")}>
                            Browse More Photographers
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}

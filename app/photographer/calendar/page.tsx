"use client";

import { useState, useMemo } from "react";
import {
    ChevronLeft, ChevronRight, Plus, X, Check,
    Clock, MapPin, User, Calendar as CalendarIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { calendarDates, events, bookingRequests, getStatusColor } from "@/lib/dummy-data";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export default function CalendarPage() {
    const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 1)); // December 2024
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [viewMode, setViewMode] = useState<"month" | "week">("month");
    const [showBlockDialog, setShowBlockDialog] = useState(false);
    const [showRequestDialog, setShowRequestDialog] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<typeof bookingRequests[0] | null>(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = useMemo(() => {
        const firstDay = new Date(year, month, 1).getDay();
        const lastDate = new Date(year, month + 1, 0).getDate();
        const prevMonthLastDate = new Date(year, month, 0).getDate();

        const days = [];

        // Previous month days
        for (let i = firstDay - 1; i >= 0; i--) {
            days.push({
                date: new Date(year, month - 1, prevMonthLastDate - i),
                isCurrentMonth: false
            });
        }

        // Current month days
        for (let i = 1; i <= lastDate; i++) {
            days.push({
                date: new Date(year, month, i),
                isCurrentMonth: true
            });
        }

        // Next month days
        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            days.push({
                date: new Date(year, month + 1, i),
                isCurrentMonth: false
            });
        }

        return days;
    }, [year, month]);

    const getDateStatus = (date: Date) => {
        const dateStr = date.toISOString().split("T")[0];
        return calendarDates.find(cd => cd.date === dateStr);
    };

    const getEventForDate = (date: Date) => {
        const dateStr = date.toISOString().split("T")[0];
        return events.find(e => e.date === dateStr);
    };

    const getRequestForDate = (date: Date) => {
        const dateStr = date.toISOString().split("T")[0];
        return bookingRequests.find(r => r.date === dateStr && r.status === "pending");
    };

    const navigateMonth = (direction: number) => {
        setCurrentDate(new Date(year, month + direction, 1));
    };

    const handleDateClick = (date: Date) => {
        setSelectedDate(date);
        const request = getRequestForDate(date);
        if (request) {
            setSelectedRequest(request);
            setShowRequestDialog(true);
        }
    };

    const statusColors: Record<string, string> = {
        available: "bg-green-100 text-green-700 border-green-200",
        pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
        booked: "bg-blue-100 text-blue-700 border-blue-200",
        blocked: "bg-gray-100 text-gray-500 border-gray-200",
        rejected: "bg-red-100 text-red-700 border-red-200"
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="flex items-center justify-between px-4 md:px-8  h-14 max-w-6xl mx-auto">
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-semibold">Calendar</h1>
                        <div className="hidden md:flex items-center gap-2">
                            <Button variant="ghost" size="icon" onClick={() => navigateMonth(-1)}>
                                <ChevronLeft className="w-5 h-5" />
                            </Button>
                            <span className="text-sm font-medium min-w-32 text-center">
                                {MONTHS[month]} {year}
                            </span>
                            <Button variant="ghost" size="icon" onClick={() => navigateMonth(1)}>
                                <ChevronRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "month" | "week")} className="hidden md:block">
                            <TabsList className="h-9">
                                <TabsTrigger value="month" className="text-xs">Month</TabsTrigger>
                                <TabsTrigger value="week" className="text-xs">Week</TabsTrigger>
                            </TabsList>
                        </Tabs>
                        <Button onClick={() => setShowBlockDialog(true)}>
                            <Plus className="w-4 h-4 mr-2" />
                            Block Date
                        </Button>
                    </div>
                </div>
            </div>

            <div className="px-4 md:px-8 py-6 max-w-6xl mx-auto">
                {/* Mobile Month Navigation */}
                <div className="flex items-center justify-between mb-4 md:hidden">
                    <Button variant="ghost" size="icon" onClick={() => navigateMonth(-1)}>
                        <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <span className="text-lg font-semibold">
                        {MONTHS[month]} {year}
                    </span>
                    <Button variant="ghost" size="icon" onClick={() => navigateMonth(1)}>
                        <ChevronRight className="w-5 h-5" />
                    </Button>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-green-500" />
                        <span>Available</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-yellow-500" />
                        <span>Pending</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-blue-500" />
                        <span>Booked</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-gray-400" />
                        <span>Blocked</span>
                    </div>
                </div>

                {/* Calendar Grid */}
                <Card className="overflow-hidden">
                    <CardContent className="p-0">
                        {/* Day Headers */}
                        <div className="grid grid-cols-7 border-b bg-muted/50">
                            {DAYS.map(day => (
                                <div key={day} className="py-3 text-center text-sm font-medium text-muted-foreground">
                                    <span className="hidden md:inline">{day}</span>
                                    <span className="md:hidden">{day.charAt(0)}</span>
                                </div>
                            ))}
                        </div>

                        {/* Calendar Days */}
                        <div className="grid grid-cols-7">
                            {daysInMonth.map(({ date, isCurrentMonth }, index) => {
                                const status = getDateStatus(date);
                                const event = getEventForDate(date);
                                const request = getRequestForDate(date);
                                const isToday = date.toDateString() === new Date().toDateString();
                                const isSelected = selectedDate?.toDateString() === date.toDateString();

                                return (
                                    <button
                                        key={index}
                                        onClick={() => handleDateClick(date)}
                                        className={`
                      min-h-[80px] md:min-h-[100px] p-1 md:p-2 border-b border-r text-left 
                      transition-colors hover:bg-muted/50 relative
                      ${!isCurrentMonth ? "bg-muted/30 text-muted-foreground" : ""}
                      ${isSelected ? "ring-2 ring-primary ring-inset" : ""}
                    `}
                                    >
                                        <div className={`
                      w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium mb-1
                      ${isToday ? "bg-primary text-primary-foreground" : ""}
                    `}>
                                            {date.getDate()}
                                        </div>

                                        {/* Status/Event Indicator */}
                                        {status && isCurrentMonth && (
                                            <div className="space-y-1">
                                                {status.status === "booked" && event && (
                                                    <div className="hidden md:block text-xs p-1 rounded bg-blue-100 text-blue-700 truncate">
                                                        {event.name}
                                                    </div>
                                                )}
                                                {status.status === "pending" && request && (
                                                    <div className="hidden md:block text-xs p-1 rounded bg-yellow-100 text-yellow-700 truncate">
                                                        {request.clientName}
                                                    </div>
                                                )}
                                                {status.status === "blocked" && (
                                                    <div className="hidden md:block text-xs p-1 rounded bg-gray-100 text-gray-500">
                                                        Blocked
                                                    </div>
                                                )}
                                                {/* Mobile indicator dot */}
                                                <div className="md:hidden flex justify-center">
                                                    <span className={`w-2 h-2 rounded-full ${getStatusColor(status.status)}`} />
                                                </div>
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Pending Requests Section */}
                <div className="mt-6">
                    <h2 className="text-lg font-semibold mb-4">Pending Requests</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {bookingRequests.filter(r => r.status === "pending").map((request) => (
                            <Card key={request.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
                                setSelectedRequest(request);
                                setShowRequestDialog(true);
                            }}>
                                <CardContent className="p-4">
                                    <div className="flex items-start gap-3">
                                        <Avatar>
                                            <AvatarImage src={request.clientAvatar} />
                                            <AvatarFallback>{request.clientName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2">
                                                <p className="font-medium">{request.clientName}</p>
                                                <Badge variant="outline">{request.eventType}</Badge>
                                            </div>
                                            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <CalendarIcon className="w-3.5 h-3.5" />
                                                    {new Date(request.date).toLocaleDateString()}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    {request.location}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* Block Date Dialog */}
            <Dialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Block Date</DialogTitle>
                        <DialogDescription>Mark a date as unavailable for bookings</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Select Date</label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" className="w-full justify-start">
                                        <CalendarIcon className="w-4 h-4 mr-2" />
                                        {selectedDate ? selectedDate.toLocaleDateString() : "Pick a date"}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    {/* Simple date picker would go here */}
                                    <div className="p-4 text-center text-sm text-muted-foreground">
                                        Calendar picker
                                    </div>
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Reason (optional)</label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select reason" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="personal">Personal</SelectItem>
                                    <SelectItem value="vacation">Vacation</SelectItem>
                                    <SelectItem value="maintenance">Equipment Maintenance</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowBlockDialog(false)}>Cancel</Button>
                        <Button onClick={() => setShowBlockDialog(false)}>Block Date</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Request Details Dialog */}
            <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Booking Request</DialogTitle>
                    </DialogHeader>
                    {selectedRequest && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Avatar className="w-12 h-12">
                                    <AvatarImage src={selectedRequest.clientAvatar} />
                                    <AvatarFallback>{selectedRequest.clientName.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">{selectedRequest.clientName}</p>
                                    <Badge variant="outline">{selectedRequest.eventType}</Badge>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <CalendarIcon className="w-5 h-5 text-muted-foreground mt-0.5" />
                                    <div>
                                        <p className="font-medium">Date</p>
                                        <p className="text-sm text-muted-foreground">
                                            {new Date(selectedRequest.date).toLocaleDateString("en-IN", {
                                                weekday: "long", year: "numeric", month: "long", day: "numeric"
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                                    <div>
                                        <p className="font-medium">Location</p>
                                        <p className="text-sm text-muted-foreground">{selectedRequest.venue}, {selectedRequest.location}</p>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div>
                                <p className="font-medium mb-2">Message from Client</p>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                    {selectedRequest.message}
                                </p>
                            </div>
                        </div>
                    )}
                    <DialogFooter className="flex-col sm:flex-row gap-2">
                        <Button variant="outline" onClick={() => setShowRequestDialog(false)} className="sm:flex-1">
                            <X className="w-4 h-4 mr-2" />
                            Decline
                        </Button>
                        <Button onClick={() => setShowRequestDialog(false)} className="sm:flex-1">
                            <Check className="w-4 h-4 mr-2" />
                            Accept
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

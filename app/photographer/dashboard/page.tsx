"use client";

import {
    TrendingUp, Calendar, Star, DollarSign, Clock,
    ArrowUpRight, ArrowDownRight, Camera, Users, Eye
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { events, bookingRequests, photographers, formatPrice, getStatusColor } from "@/lib/dummy-data";
import Link from "next/link";

// Stats data for the current photographer
const stats = {
    totalEarnings: 425000,
    earningsChange: 12.5,
    upcomingEvents: 5,
    eventsChange: 2,
    profileViews: 1250,
    viewsChange: -3.2,
    averageRating: 4.9,
    ratingChange: 0.1
};

const recentActivity = [
    { id: 1, type: "booking", message: "New booking request from Deepak Menon", time: "2 hours ago" },
    { id: 2, type: "review", message: "Rahul & Anjali left a 5-star review", time: "5 hours ago" },
    { id: 3, type: "message", message: "New message from Sita Krishnan", time: "Yesterday" },
    { id: 4, type: "payment", message: "Payment received: ₹75,000", time: "2 days ago" },
];

export default function PhotographerDashboard() {
    const photographer = photographers[0]; // Current logged in photographer
    const pendingRequests = bookingRequests.filter(r => r.status === "pending");
    const upcomingEvents = events.filter(e => e.status === "approved" || e.status === "pending");

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <div className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b border-border">
                <div className="px-4 md:px-8 py-6 md:py-8 max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold">Welcome back, {photographer.name.split(" ")[0]}! 👋</h1>
                            <p className="text-muted-foreground mt-1">Here&apos;s what&apos;s happening with your business</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" asChild>
                                <Link href="/photographer/portfolio">Edit Portfolio</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/photographer/calendar">View Calendar</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <StatCard
                        title="Total Earnings"
                        value={formatPrice(stats.totalEarnings)}
                        change={stats.earningsChange}
                        icon={DollarSign}
                        positive
                    />
                    <StatCard
                        title="Upcoming Events"
                        value={stats.upcomingEvents.toString()}
                        change={stats.eventsChange}
                        icon={Calendar}
                        positive
                        isCount
                    />
                    <StatCard
                        title="Profile Views"
                        value={stats.profileViews.toLocaleString()}
                        change={stats.viewsChange}
                        icon={Eye}
                        positive={false}
                    />
                    <StatCard
                        title="Avg Rating"
                        value={stats.averageRating.toString()}
                        change={stats.ratingChange}
                        icon={Star}
                        positive
                    />
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Pending Requests */}
                    <Card className="lg:col-span-2">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div>
                                <CardTitle className="text-lg">Pending Requests</CardTitle>
                                <CardDescription>Booking requests awaiting your response</CardDescription>
                            </div>
                            <Badge variant="secondary">{pendingRequests.length} pending</Badge>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[280px]">
                                <div className="space-y-3">
                                    {pendingRequests.map((request) => (
                                        <div
                                            key={request.id}
                                            className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                                        >
                                            <Avatar>
                                                <AvatarImage src={request.clientAvatar} />
                                                <AvatarFallback>{request.clientName.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between gap-2">
                                                    <p className="font-medium truncate">{request.clientName}</p>
                                                    <Badge variant="outline" className="shrink-0">
                                                        {request.eventType}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground truncate mt-1">
                                                    {request.message}
                                                </p>
                                                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="w-3 h-3" />
                                                        {new Date(request.date).toLocaleDateString()}
                                                    </span>
                                                    <span>{request.location}</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <Button size="sm" className="h-7 text-xs">Accept</Button>
                                                <Button size="sm" variant="outline" className="h-7 text-xs">Decline</Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Recent Activity</CardTitle>
                            <CardDescription>Latest updates and notifications</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[280px]">
                                <div className="space-y-4">
                                    {recentActivity.map((activity) => (
                                        <div key={activity.id} className="flex items-start gap-3">
                                            <div className={`w-2 h-2 rounded-full mt-2 ${activity.type === "booking" ? "bg-blue-500" :
                                                    activity.type === "review" ? "bg-yellow-500" :
                                                        activity.type === "message" ? "bg-green-500" :
                                                            "bg-purple-500"
                                                }`} />
                                            <div className="flex-1">
                                                <p className="text-sm">{activity.message}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>

                {/* Upcoming Events Preview */}
                <Card className="mt-6">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <div>
                            <CardTitle className="text-lg">Upcoming Events</CardTitle>
                            <CardDescription>Your scheduled shoots for this month</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/photographer/events">
                                View All
                                <ArrowUpRight className="w-4 h-4 ml-1" />
                            </Link>
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {upcomingEvents.slice(0, 3).map((event) => (
                                <div
                                    key={event.id}
                                    className="p-4 rounded-xl border border-border hover:shadow-md transition-all cursor-pointer"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                                            <span className="text-lg font-bold text-primary">
                                                {new Date(event.date).getDate()}
                                            </span>
                                            <span className="text-[10px] text-primary uppercase">
                                                {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                                            </span>
                                        </div>
                                        <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                                    </div>
                                    <h3 className="font-medium">{event.name}</h3>
                                    <p className="text-sm text-muted-foreground mt-1">{event.eventType} • {event.location}</p>
                                    <div className="flex items-center gap-2 mt-3">
                                        <Avatar className="w-6 h-6">
                                            <AvatarImage src={event.clientAvatar} />
                                            <AvatarFallback>{event.clientName.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm text-muted-foreground">{event.clientName}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    change,
    icon: Icon,
    positive,
    isCount = false
}: {
    title: string;
    value: string;
    change: number;
    icon: typeof TrendingUp;
    positive: boolean;
    isCount?: boolean;
}) {
    return (
        <Card>
            <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className={`flex items-center gap-0.5 text-xs font-medium ${positive ? "text-green-600" : "text-red-600"
                        }`}>
                        {positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(change)}{isCount ? "" : "%"}
                    </div>
                </div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-sm text-muted-foreground">{title}</p>
            </CardContent>
        </Card>
    );
}

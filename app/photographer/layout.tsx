"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Camera, LayoutDashboard, Images, CalendarDays,
    FolderKanban, MessageCircle, Receipt, Menu, X, Settings, LogOut
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const navItems = [
    { href: "/photographer/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/photographer/portfolio", label: "Portfolio", icon: Images },
    { href: "/photographer/calendar", label: "Calendar", icon: CalendarDays },
    { href: "/photographer/events", label: "Events", icon: FolderKanban, badge: 3 },
    { href: "/photographer/chat", label: "Messages", icon: MessageCircle, badge: 5 },
    { href: "/photographer/invoice", label: "Invoices", icon: Receipt },
];

export default function PhotographerLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            {/* Mobile Header */}
            <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border md:hidden">
                <div className="flex items-center justify-between px-4 h-14">
                    <Link href="/photographer/dashboard" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                            <Camera className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="font-bold text-lg">NetLens</span>
                    </Link>

                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="w-5 h-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72">
                            <div className="flex flex-col h-full">
                                {/* Photographer Profile */}
                                <div className="flex items-center gap-3 pb-6 border-b border-border">
                                    <Avatar className="w-12 h-12 ring-2 ring-primary/20">
                                        <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" />
                                        <AvatarFallback>AM</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">Arjun Photography</p>
                                        <p className="text-sm text-muted-foreground">Photographer</p>
                                    </div>
                                </div>

                                {/* Nav Items */}
                                <nav className="flex-1 py-6 space-y-1">
                                    {navItems.map((item) => {
                                        const isActive = pathname === item.href;
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setIsOpen(false)}
                                                className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${isActive
                                                        ? "bg-primary text-primary-foreground"
                                                        : "hover:bg-muted"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <item.icon className="w-5 h-5" />
                                                    {item.label}
                                                </div>
                                                {item.badge && (
                                                    <Badge variant={isActive ? "secondary" : "default"} className="h-5 min-w-5">
                                                        {item.badge}
                                                    </Badge>
                                                )}
                                            </Link>
                                        );
                                    })}
                                </nav>

                                {/* Settings & Logout */}
                                <div className="pt-4 border-t border-border space-y-1">
                                    <Link
                                        href="#"
                                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                                    >
                                        <Settings className="w-5 h-5" />
                                        Settings
                                    </Link>
                                    <Link
                                        href="/"
                                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        Sign Out
                                    </Link>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </header>

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:left-0 md:w-64 bg-sidebar border-r border-sidebar-border">
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 h-16 border-b border-sidebar-border">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
                        <Camera className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                        <span className="font-bold text-xl">NetLens</span>
                        <p className="text-xs text-muted-foreground">Photographer Studio</p>
                    </div>
                </div>

                {/* Photographer Profile */}
                <div className="flex items-center gap-3 px-6 py-4 border-b border-sidebar-border">
                    <Avatar className="w-10 h-10 ring-2 ring-primary/20">
                        <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" />
                        <AvatarFallback>AM</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">Arjun Photography</p>
                        <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full" />
                            <span className="text-xs text-muted-foreground">Online</span>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all ${isActive
                                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                                        : "hover:bg-sidebar-accent text-sidebar-foreground"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon className="w-5 h-5" />
                                    {item.label}
                                </div>
                                {item.badge && (
                                    <Badge variant={isActive ? "secondary" : "default"} className="h-5 min-w-5">
                                        {item.badge}
                                    </Badge>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Settings & Logout */}
                <div className="px-4 py-4 border-t border-sidebar-border space-y-1">
                    <Link
                        href="#"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-sidebar-accent transition-colors text-muted-foreground"
                    >
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="md:pl-64">
                {children}
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-t border-border md:hidden">
                <div className="flex items-center justify-around h-16">
                    {navItems.slice(0, 5).map((item) => {
                        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors relative ${isActive
                                        ? "text-primary"
                                        : "text-muted-foreground"
                                    }`}
                            >
                                <div className="relative">
                                    <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                                    {item.badge && (
                                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                                            {item.badge > 9 ? "9+" : item.badge}
                                        </span>
                                    )}
                                </div>
                                <span className="text-xs">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}

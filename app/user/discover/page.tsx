"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MapPin, Calendar as CalendarIcon, Star, Filter, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { photographers, locations, categories, formatPrice } from "@/lib/dummy-data";

export default function DiscoverPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLocation, setSelectedLocation] = useState<string>("");
    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [selectedDate, setSelectedDate] = useState<Date>();
    const [priceRange, setPriceRange] = useState<string>("");
    const [showFilters, setShowFilters] = useState(false);
    const [showInitialFilter, setShowInitialFilter] = useState(true);

    // Filter photographers
    const filteredPhotographers = photographers.filter(p => {
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !p.businessName.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }
        if (selectedLocation && p.location !== selectedLocation) {
            return false;
        }
        if (selectedCategory && !p.specialties.includes(selectedCategory)) {
            return false;
        }
        return true;
    });

    // Initial Location & Date Filter Modal
    if (showInitialFilter) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 pb-20">
                <Card className="w-full max-w-md shadow-xl border-0">
                    <CardContent className="p-6">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/25">
                                <Search className="w-8 h-8 text-primary-foreground" />
                            </div>
                            <h2 className="text-2xl font-bold">Find Your Photographer</h2>
                            <p className="text-muted-foreground mt-2">Tell us where and when you need a photographer</p>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Your Location</label>
                                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                                    <SelectTrigger className="h-12">
                                        <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                                        <SelectValue placeholder="Select your city" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {locations.map(loc => (
                                            <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Event Date</label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button variant="outline" className="w-full h-12 justify-start text-left font-normal">
                                            <CalendarIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                                            {selectedDate ? selectedDate.toLocaleDateString() : "Select date"}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={setSelectedDate}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <Button
                                className="w-full h-12 text-base font-medium shadow-lg shadow-primary/25 mt-2"
                                onClick={() => setShowInitialFilter(false)}
                            >
                                Find Photographers
                            </Button>

                            <button
                                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                                onClick={() => setShowInitialFilter(false)}
                            >
                                Skip for now
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="pb-20 md:pb-8">
            {/* Search Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
                <div className="flex items-center gap-2 max-w-4xl mx-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Search photographers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 h-11"
                        />
                    </div>

                    {/* Mobile Filter Button */}
                    <Sheet open={showFilters} onOpenChange={setShowFilters}>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="h-11 w-11 shrink-0 md:hidden">
                                <SlidersHorizontal className="w-4 h-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="bottom" className="h-[70vh] rounded-t-3xl">
                            <SheetHeader className="pb-4">
                                <SheetTitle>Filters</SheetTitle>
                            </SheetHeader>
                            <ScrollArea className="h-full pb-20">
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Location</label>
                                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="All locations" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="">All locations</SelectItem>
                                                {locations.map(loc => (
                                                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Category</label>
                                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="All categories" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="">All categories</SelectItem>
                                                {categories.map(cat => (
                                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Price Range</label>
                                        <Select value={priceRange} onValueChange={setPriceRange}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Any price" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="">Any price</SelectItem>
                                                <SelectItem value="0-20000">Under ₹20,000</SelectItem>
                                                <SelectItem value="20000-40000">₹20,000 - ₹40,000</SelectItem>
                                                <SelectItem value="40000+">Above ₹40,000</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Date</label>
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={setSelectedDate}
                                            className="rounded-md border"
                                        />
                                    </div>
                                </div>
                            </ScrollArea>
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t">
                                <Button className="w-full" onClick={() => setShowFilters(false)}>
                                    Apply Filters
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>

                    {/* Desktop Filters */}
                    <div className="hidden md:flex items-center gap-2">
                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                            <SelectTrigger className="w-40">
                                <MapPin className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Location" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="">All locations</SelectItem>
                                {locations.map(loc => (
                                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                            <SelectTrigger className="w-40">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="">All categories</SelectItem>
                                {categories.map(cat => (
                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Active Filters */}
                {(selectedLocation || selectedCategory || selectedDate) && (
                    <div className="flex flex-wrap items-center gap-2 mt-3 max-w-4xl mx-auto">
                        {selectedLocation && (
                            <Badge variant="secondary" className="gap-1 pr-1">
                                {selectedLocation}
                                <button onClick={() => setSelectedLocation("")} className="ml-1 hover:bg-muted rounded-full p-0.5">
                                    <X className="w-3 h-3" />
                                </button>
                            </Badge>
                        )}
                        {selectedCategory && (
                            <Badge variant="secondary" className="gap-1 pr-1">
                                {selectedCategory}
                                <button onClick={() => setSelectedCategory("")} className="ml-1 hover:bg-muted rounded-full p-0.5">
                                    <X className="w-3 h-3" />
                                </button>
                            </Badge>
                        )}
                        {selectedDate && (
                            <Badge variant="secondary" className="gap-1 pr-1">
                                {selectedDate.toLocaleDateString()}
                                <button onClick={() => setSelectedDate(undefined)} className="ml-1 hover:bg-muted rounded-full p-0.5">
                                    <X className="w-3 h-3" />
                                </button>
                            </Badge>
                        )}
                    </div>
                )}
            </div>

            {/* Results */}
            <div className="px-4 py-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">
                        {filteredPhotographers.length} Photographer{filteredPhotographers.length !== 1 ? "s" : ""} Found
                    </h2>
                </div>

                {/* Photographer Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
                    {filteredPhotographers.map((photographer) => (
                        <Link key={photographer.id} href={`/user/photographer/${photographer.id}`}>
                            <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0 shadow-md">
                                <CardContent className="p-0">
                                    {/* Cover Image Placeholder */}
                                    <div className="h-32 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 relative">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="grid grid-cols-3 gap-1 opacity-50">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="w-8 h-8 bg-primary/20 rounded" />
                                                ))}
                                            </div>
                                        </div>
                                        {!photographer.available && (
                                            <div className="absolute top-2 right-2">
                                                <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                                                    Unavailable
                                                </Badge>
                                            </div>
                                        )}
                                    </div>

                                    {/* Profile Info */}
                                    <div className="p-4 pt-0 -mt-8 relative">
                                        <Avatar className="w-16 h-16 border-4 border-background shadow-lg">
                                            <AvatarImage src={photographer.avatar} />
                                            <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
                                        </Avatar>

                                        <div className="mt-3">
                                            <h3 className="font-semibold text-lg">{photographer.businessName}</h3>
                                            <p className="text-sm text-muted-foreground">{photographer.title}</p>

                                            <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                                                <MapPin className="w-3.5 h-3.5" />
                                                {photographer.location}
                                                <span className="text-muted-foreground/50">•</span>
                                                <span>{photographer.travelRadius}</span>
                                            </div>

                                            <div className="flex flex-wrap gap-1.5 mt-3">
                                                {photographer.specialties.slice(0, 3).map(spec => (
                                                    <Badge key={spec} variant="secondary" className="text-xs">
                                                        {spec}
                                                    </Badge>
                                                ))}
                                            </div>

                                            <Separator className="my-3" />

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-1">
                                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                    <span className="font-medium">{photographer.rating}</span>
                                                    <span className="text-muted-foreground text-sm">({photographer.reviewCount})</span>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold text-primary">{formatPrice(photographer.startingPrice)}</p>
                                                    <p className="text-xs text-muted-foreground">starting price</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>

                {filteredPhotographers.length === 0 && (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                            <Search className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-medium">No photographers found</h3>
                        <p className="text-muted-foreground mt-1">Try adjusting your filters</p>
                    </div>
                )}
            </div>
        </div>
    );
}

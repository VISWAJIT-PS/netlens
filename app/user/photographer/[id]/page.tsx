"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
    ArrowLeft, Star, MapPin, Clock, MessageCircle, Calendar,
    Share2, Heart, Instagram, Globe, Facebook, Award, Camera,
    CheckCircle, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
    getPhotographerById, getPhotographerImages, getPhotographerReviews,
    formatPrice, categories
} from "@/lib/dummy-data";

export default function PhotographerProfilePage() {
    const params = useParams();
    const router = useRouter();
    const photographerId = Number(params.id);
    const photographer = getPhotographerById(photographerId);
    const images = getPhotographerImages(photographerId);
    const reviews = getPhotographerReviews(photographerId);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [isLiked, setIsLiked] = useState(false);

    if (!photographer) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Photographer not found</p>
            </div>
        );
    }

    const filteredImages = selectedCategory === "all"
        ? images
        : images.filter(img => img.category === selectedCategory);

    const uniqueCategories = [...new Set(images.map(img => img.category))];

    return (
        <div className="pb-24 md:pb-8">
            {/* Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="flex items-center justify-between px-4 h-14 max-w-5xl mx-auto">
                    <button onClick={() => router.back()} className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="w-5 h-5" />
                        <span className="hidden sm:inline">Back</span>
                    </button>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setIsLiked(!isLiked)}>
                            <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Share2 className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="relative">
                {/* Cover */}
                <div className="h-40 md:h-56 bg-gradient-to-br from-primary/30 via-primary/20 to-accent/30" />

                {/* Profile Card */}
                <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-10">
                    <Card className="border-0 shadow-xl">
                        <CardContent className="p-4 md:p-6">
                            <div className="flex flex-col md:flex-row md:items-start gap-4">
                                {/* Avatar */}
                                <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-background shadow-lg -mt-16 md:-mt-20">
                                    <AvatarImage src={photographer.avatar} />
                                    <AvatarFallback className="text-2xl">{photographer.name.charAt(0)}</AvatarFallback>
                                </Avatar>

                                {/* Info */}
                                <div className="flex-1">
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h1 className="text-2xl font-bold">{photographer.businessName}</h1>
                                                {photographer.available && (
                                                    <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                                        <CheckCircle className="w-3 h-3 mr-1" />
                                                        Available
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-muted-foreground">{photographer.title}</p>

                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm">
                                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                                    <MapPin className="w-4 h-4" />
                                                    {photographer.location}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-muted-foreground">
                                                    <Clock className="w-4 h-4" />
                                                    {photographer.responseTime}
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                    <span className="font-medium">{photographer.rating}</span>
                                                    <span className="text-muted-foreground">({photographer.reviewCount} reviews)</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-2">
                                            <Button variant="outline" className="gap-2" onClick={() => router.push("/user/chat")}>
                                                <MessageCircle className="w-4 h-4" />
                                                Chat
                                            </Button>
                                            <Button className="gap-2 shadow-lg shadow-primary/25" onClick={() => router.push("/user/booking")}>
                                                <Calendar className="w-4 h-4" />
                                                Book Now
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Quick Stats */}
                                    <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t">
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-primary">{photographer.experience}+</p>
                                            <p className="text-xs text-muted-foreground">Years Exp.</p>
                                        </div>
                                        <div className="text-center border-x">
                                            <p className="text-2xl font-bold text-primary">{photographer.completedJobs}</p>
                                            <p className="text-xs text-muted-foreground">Projects</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-primary">{formatPrice(photographer.startingPrice)}</p>
                                            <p className="text-xs text-muted-foreground">Starting</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Tabs Content */}
            <div className="max-w-5xl mx-auto px-4 mt-6">
                <Tabs defaultValue="portfolio" className="w-full">
                    <TabsList className="w-full grid grid-cols-4 h-12">
                        <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                        <TabsTrigger value="services">Services</TabsTrigger>
                        <TabsTrigger value="reviews">Reviews</TabsTrigger>
                        <TabsTrigger value="about">About</TabsTrigger>
                    </TabsList>

                    {/* Portfolio Tab */}
                    <TabsContent value="portfolio" className="mt-6">
                        {/* Category Filter */}
                        <ScrollArea className="w-full whitespace-nowrap pb-4">
                            <div className="flex gap-2">
                                <Button
                                    variant={selectedCategory === "all" ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedCategory("all")}
                                    className="rounded-full"
                                >
                                    All
                                </Button>
                                {uniqueCategories.map(cat => (
                                    <Button
                                        key={cat}
                                        variant={selectedCategory === cat ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => setSelectedCategory(cat)}
                                        className="rounded-full"
                                    >
                                        {cat}
                                    </Button>
                                ))}
                            </div>
                            <ScrollBar orientation="horizontal" />
                        </ScrollArea>

                        {/* Gallery Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                            {filteredImages.map((image) => (
                                <Dialog key={image.id}>
                                    <DialogTrigger asChild>
                                        <div className="aspect-square rounded-xl overflow-hidden cursor-pointer group relative">
                                            <img
                                                src={image.url}
                                                alt={image.category}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                            {image.featured && (
                                                <Badge className="absolute top-2 left-2 bg-primary/90">Featured</Badge>
                                            )}
                                        </div>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl p-0 overflow-hidden">
                                        <img
                                            src={image.url}
                                            alt={image.category}
                                            className="w-full h-auto max-h-[80vh] object-contain"
                                        />
                                        {image.location && (
                                            <div className="p-4 border-t">
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <MapPin className="w-4 h-4" />
                                                    {image.location}
                                                    {image.date && (
                                                        <>
                                                            <span>•</span>
                                                            {new Date(image.date).toLocaleDateString()}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </DialogContent>
                                </Dialog>
                            ))}
                        </div>
                    </TabsContent>

                    {/* Services Tab */}
                    <TabsContent value="services" className="mt-6 space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Specialties</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {photographer.specialties.map(spec => (
                                        <Badge key={spec} variant="secondary" className="text-sm py-1.5 px-3">
                                            {spec}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Pricing</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                                    <div>
                                        <p className="font-medium">Starting Price</p>
                                        <p className="text-sm text-muted-foreground">Base package</p>
                                    </div>
                                    <p className="text-2xl font-bold text-primary">{formatPrice(photographer.startingPrice)}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Contact for detailed quotation based on your requirements
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Session Lengths</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    {photographer.sessionLengths.map((session, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors">
                                            <Clock className="w-5 h-5 text-primary" />
                                            <span>{session}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Travel</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-3">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    <div>
                                        <p className="font-medium">{photographer.travelRadius}</p>
                                        <p className="text-sm text-muted-foreground">Based in {photographer.location}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Reviews Tab */}
                    <TabsContent value="reviews" className="mt-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="text-center">
                                <p className="text-4xl font-bold">{photographer.rating}</p>
                                <div className="flex items-center gap-0.5 justify-center my-1">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <Star key={i} className={`w-4 h-4 ${i <= Math.round(photographer.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                                    ))}
                                </div>
                                <p className="text-sm text-muted-foreground">{photographer.reviewCount} reviews</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {reviews.map((review) => (
                                <Card key={review.id}>
                                    <CardContent className="p-4">
                                        <div className="flex items-start gap-3">
                                            <Avatar className="w-10 h-10">
                                                <AvatarImage src={review.userAvatar} />
                                                <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="font-medium">{review.userName}</p>
                                                        <p className="text-xs text-muted-foreground">{review.eventType}</p>
                                                    </div>
                                                    <div className="flex items-center gap-0.5">
                                                        {[1, 2, 3, 4, 5].map(i => (
                                                            <Star key={i} className={`w-3.5 h-3.5 ${i <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                                                <p className="mt-2 text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    {/* About Tab */}
                    <TabsContent value="about" className="mt-6 space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">About</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">{photographer.bio}</p>
                            </CardContent>
                        </Card>

                        {photographer.equipment.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Camera className="w-5 h-5" />
                                        Equipment
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {photographer.equipment.map((item, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm">
                                                <ChevronRight className="w-4 h-4 text-primary" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {photographer.awards.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <Award className="w-5 h-5" />
                                        Awards & Recognition
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {photographer.awards.map((award, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm">
                                                <Badge variant="secondary" className="shrink-0">🏆</Badge>
                                                {award}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Connect</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-3">
                                    {photographer.social.instagram && (
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Instagram className="w-4 h-4" />
                                            Instagram
                                        </Button>
                                    )}
                                    {photographer.social.facebook && (
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Facebook className="w-4 h-4" />
                                            Facebook
                                        </Button>
                                    )}
                                    {photographer.social.website && (
                                        <Button variant="outline" size="sm" className="gap-2">
                                            <Globe className="w-4 h-4" />
                                            Website
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>

            {/* Fixed Bottom CTA (Mobile) */}
            <div className="fixed bottom-16 left-0 right-0 p-4 bg-background/80 backdrop-blur-md border-t md:hidden">
                <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 h-12" onClick={() => router.push("/user/chat")}>
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Chat
                    </Button>
                    <Button className="flex-1 h-12 shadow-lg shadow-primary/25" onClick={() => router.push("/user/booking")}>
                        <Calendar className="w-5 h-5 mr-2" />
                        Book Now
                    </Button>
                </div>
            </div>
        </div>
    );
}

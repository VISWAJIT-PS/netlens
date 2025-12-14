"use client";

import { useState } from "react";
import {
    Plus, Upload, X, Edit2, Trash2, GripVertical,
    Camera, Globe, Instagram, Facebook, Check, Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { photographers, portfolioImages, categories, locations } from "@/lib/dummy-data";

export default function PortfolioEditorPage() {
    const photographer = photographers[0];
    const images = portfolioImages.filter(img => img.photographerId === photographer.id);

    const [profile, setProfile] = useState({
        businessName: photographer.businessName,
        name: photographer.name,
        title: photographer.title,
        bio: photographer.bio,
        location: photographer.location,
        travelRadius: photographer.travelRadius,
        startingPrice: photographer.startingPrice,
        instagram: photographer.social.instagram || "",
        facebook: photographer.social.facebook || "",
        website: photographer.social.website || ""
    });

    const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>(photographer.specialties);
    const [showUploadDialog, setShowUploadDialog] = useState(false);
    const [profileVisible, setProfileVisible] = useState(true);

    const toggleSpecialty = (specialty: string) => {
        setSelectedSpecialties(prev =>
            prev.includes(specialty)
                ? prev.filter(s => s !== specialty)
                : [...prev, specialty]
        );
    };

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="flex items-center justify-between px-4 md:px-8 h-14 max-w-5xl mx-auto">
                    <h1 className="text-lg font-semibold">Edit Portfolio</h1>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2 mr-4">
                            <span className="text-sm text-muted-foreground">Visible</span>
                            <Switch checked={profileVisible} onCheckedChange={setProfileVisible} />
                        </div>
                        <Button>Save Changes</Button>
                    </div>
                </div>
            </div>

            <div className="px-4 md:px-8 py-6 max-w-5xl mx-auto">
                <Tabs defaultValue="profile">
                    <TabsList className="grid w-full grid-cols-3 mb-6">
                        <TabsTrigger value="profile">Profile</TabsTrigger>
                        <TabsTrigger value="gallery">Gallery</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>

                    {/* Profile Tab */}
                    <TabsContent value="profile" className="space-y-6">
                        {/* Profile Photo */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Profile Photo</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-6">
                                    <div className="relative">
                                        <Avatar className="w-24 h-24">
                                            <AvatarImage src={photographer.avatar} />
                                            <AvatarFallback>{photographer.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg">
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground mb-2">Upload a professional photo</p>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm">
                                                <Upload className="w-4 h-4 mr-2" />
                                                Upload
                                            </Button>
                                            <Button variant="ghost" size="sm" className="text-destructive">
                                                Remove
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Basic Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Basic Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Business Name</Label>
                                        <Input
                                            value={profile.businessName}
                                            onChange={(e) => setProfile({ ...profile, businessName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Your Name</Label>
                                        <Input
                                            value={profile.name}
                                            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Professional Title</Label>
                                    <Input
                                        value={profile.title}
                                        onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                                        placeholder="e.g., Wedding & Lifestyle Photographer"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>About Me</Label>
                                    <Textarea
                                        value={profile.bio}
                                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                        className="min-h-[120px]"
                                    />
                                    <p className="text-xs text-muted-foreground">{profile.bio.length}/500 characters</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Location & Pricing */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Location & Pricing</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Base Location</Label>
                                        <Select value={profile.location} onValueChange={(v) => setProfile({ ...profile, location: v })}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {locations.map(loc => (
                                                    <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Travel Radius</Label>
                                        <Select value={profile.travelRadius} onValueChange={(v) => setProfile({ ...profile, travelRadius: v })}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Local only">Local only</SelectItem>
                                                <SelectItem value="Within 100 km">Within 100 km</SelectItem>
                                                <SelectItem value="Within 200 km">Within 200 km</SelectItem>
                                                <SelectItem value="South India">South India</SelectItem>
                                                <SelectItem value="Nationwide">Nationwide</SelectItem>
                                                <SelectItem value="International">International</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Starting Price (₹)</Label>
                                    <Input
                                        type="number"
                                        value={profile.startingPrice}
                                        onChange={(e) => setProfile({ ...profile, startingPrice: parseInt(e.target.value) })}
                                    />
                                    <p className="text-xs text-muted-foreground">This is your base package price</p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Specialties */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Specialties</CardTitle>
                                <CardDescription>Select your areas of expertise</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => toggleSpecialty(cat)}
                                            className={`px-4 py-2 rounded-full border text-sm transition-colors ${selectedSpecialties.includes(cat)
                                                    ? "bg-primary text-primary-foreground border-primary"
                                                    : "bg-background border-border hover:border-primary/50"
                                                }`}
                                        >
                                            {selectedSpecialties.includes(cat) && <Check className="w-3 h-3 inline mr-1" />}
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Social Links */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Social Links</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2">
                                        <Instagram className="w-4 h-4" />
                                        Instagram
                                    </Label>
                                    <Input
                                        value={profile.instagram}
                                        onChange={(e) => setProfile({ ...profile, instagram: e.target.value })}
                                        placeholder="@yourusername"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2">
                                        <Facebook className="w-4 h-4" />
                                        Facebook
                                    </Label>
                                    <Input
                                        value={profile.facebook}
                                        onChange={(e) => setProfile({ ...profile, facebook: e.target.value })}
                                        placeholder="Your Facebook page"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2">
                                        <Globe className="w-4 h-4" />
                                        Website
                                    </Label>
                                    <Input
                                        value={profile.website}
                                        onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                                        placeholder="www.yourwebsite.com"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Gallery Tab */}
                    <TabsContent value="gallery" className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold">Portfolio Gallery</h3>
                                <p className="text-sm text-muted-foreground">{images.length} photos uploaded</p>
                            </div>
                            <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
                                <DialogTrigger asChild>
                                    <Button>
                                        <Plus className="w-4 h-4 mr-2" />
                                        Add Photos
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Upload Photos</DialogTitle>
                                        <DialogDescription>Add new photos to your portfolio</DialogDescription>
                                    </DialogHeader>
                                    <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                                            <Upload className="w-6 h-6 text-muted-foreground" />
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-2">Drag and drop your photos here</p>
                                        <p className="text-xs text-muted-foreground mb-4">or</p>
                                        <Button variant="outline">Browse Files</Button>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Category</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {categories.map(cat => (
                                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setShowUploadDialog(false)}>Cancel</Button>
                                        <Button onClick={() => setShowUploadDialog(false)}>Upload</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>

                        {/* Albums Accordion */}
                        <Accordion type="multiple" defaultValue={["Wedding", "Portrait"]} className="space-y-2">
                            {[...new Set(images.map(img => img.category))].map(category => {
                                const categoryImages = images.filter(img => img.category === category);
                                return (
                                    <AccordionItem key={category} value={category} className="border rounded-xl px-4">
                                        <AccordionTrigger className="py-4">
                                            <div className="flex items-center gap-3">
                                                <ImageIcon className="w-5 h-5 text-muted-foreground" />
                                                <span className="font-medium">{category}</span>
                                                <Badge variant="secondary">{categoryImages.length}</Badge>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pb-4">
                                                {categoryImages.map((image) => (
                                                    <div key={image.id} className="relative group aspect-square rounded-lg overflow-hidden">
                                                        <img
                                                            src={image.url}
                                                            alt={category}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                            <Button size="icon" variant="secondary" className="h-8 w-8">
                                                                <Edit2 className="w-4 h-4" />
                                                            </Button>
                                                            <Button size="icon" variant="destructive" className="h-8 w-8">
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                        {image.featured && (
                                                            <Badge className="absolute top-2 left-2 bg-primary">Featured</Badge>
                                                        )}
                                                    </div>
                                                ))}
                                                <button className="aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center hover:border-primary/50 transition-colors">
                                                    <Plus className="w-6 h-6 text-muted-foreground" />
                                                    <span className="text-xs text-muted-foreground mt-1">Add Photo</span>
                                                </button>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                );
                            })}
                        </Accordion>

                        <Button variant="outline" className="w-full">
                            <Plus className="w-4 h-4 mr-2" />
                            Create New Album
                        </Button>
                    </TabsContent>

                    {/* Settings Tab */}
                    <TabsContent value="settings" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Portfolio Visibility</CardTitle>
                                <CardDescription>Control who can see your portfolio</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">Public Profile</p>
                                        <p className="text-sm text-muted-foreground">Your profile is visible to everyone</p>
                                    </div>
                                    <Switch checked={profileVisible} onCheckedChange={setProfileVisible} />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">Show Pricing</p>
                                        <p className="text-sm text-muted-foreground">Display starting price on profile</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">Show Availability</p>
                                        <p className="text-sm text-muted-foreground">Show available dates on profile</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Notification Preferences</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">New Booking Requests</p>
                                        <p className="text-sm text-muted-foreground">Get notified for new booking requests</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">New Messages</p>
                                        <p className="text-sm text-muted-foreground">Get notified for new chat messages</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">New Reviews</p>
                                        <p className="text-sm text-muted-foreground">Get notified when clients leave reviews</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}

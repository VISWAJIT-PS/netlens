"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Eye, EyeOff, Mail, Lock, User, MapPin, Briefcase, Award, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { locations, categories } from "@/lib/dummy-data";

export default function RegisterPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [userType, setUserType] = useState<"user" | "photographer">("user");
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    const toggleCategory = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        if (userType === "user") {
            router.push("/user/discover");
        } else {
            router.push("/photographer/dashboard");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/10 flex flex-col">
            {/* Header */}
            <div className="p-4">
                <button
                    onClick={() => router.push("/")}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Login
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center px-4 py-4 pb-8">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/25">
                        <Camera className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                        NetLens
                    </h1>
                </div>

                {/* Register Card */}
                <Card className="w-full max-w-lg shadow-xl border-0 bg-card/80 backdrop-blur-sm">
                    <CardHeader className="text-center pb-4">
                        <CardTitle className="text-2xl">Create Account</CardTitle>
                        <CardDescription>Join NetLens and start your journey</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Role Tabs */}
                        <Tabs value={userType} onValueChange={(v) => setUserType(v as "user" | "photographer")} className="mb-6">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="user" className="gap-2">
                                    <User className="w-4 h-4" />
                                    User
                                </TabsTrigger>
                                <TabsTrigger value="photographer" className="gap-2">
                                    <Camera className="w-4 h-4" />
                                    Photographer
                                </TabsTrigger>
                            </TabsList>

                            {/* User Registration Form */}
                            <TabsContent value="user" className="mt-4">
                                <form onSubmit={handleRegister} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First Name</Label>
                                            <Input id="firstName" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last Name</Label>
                                            <Input id="lastName" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="userEmail">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input id="userEmail" type="email" placeholder="john@example.com" className="pl-10" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input id="phone" type="tel" placeholder="+91 98765 43210" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="userLocation">Location</Label>
                                        <Select>
                                            <SelectTrigger>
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
                                        <Label htmlFor="userPassword">Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="userPassword"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Create a password"
                                                className="pl-10 pr-10"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                            >
                                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2">
                                        <Checkbox id="userTerms" />
                                        <label htmlFor="userTerms" className="text-sm text-muted-foreground leading-tight">
                                            I agree to the Terms of Service and Privacy Policy
                                        </label>
                                    </div>

                                    <Button type="submit" className="w-full h-11 text-base font-medium shadow-lg shadow-primary/25">
                                        Create Account
                                    </Button>
                                </form>
                            </TabsContent>

                            {/* Photographer Registration Form */}
                            <TabsContent value="photographer" className="mt-4">
                                <form onSubmit={handleRegister} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="businessName">Business Name</Label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input id="businessName" placeholder="Your Photography Studio" className="pl-10" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="photoFirstName">First Name</Label>
                                            <Input id="photoFirstName" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="photoLastName">Last Name</Label>
                                            <Input id="photoLastName" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="photoEmail">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input id="photoEmail" type="email" placeholder="studio@example.com" className="pl-10" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="photoLocation">Base Location</Label>
                                        <Select>
                                            <SelectTrigger>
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
                                        <Label>Photography Categories</Label>
                                        <div className="flex flex-wrap gap-2">
                                            {categories.slice(0, 6).map(cat => (
                                                <button
                                                    key={cat}
                                                    type="button"
                                                    onClick={() => toggleCategory(cat)}
                                                    className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${selectedCategories.includes(cat)
                                                            ? "bg-primary text-primary-foreground border-primary"
                                                            : "bg-background border-border hover:border-primary/50"
                                                        }`}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="experience">Experience (Years)</Label>
                                            <div className="relative">
                                                <Award className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <Input id="experience" type="number" placeholder="5" className="pl-10" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="startingPrice">Starting Price (₹)</Label>
                                            <Input id="startingPrice" type="number" placeholder="25000" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="bio">About You</Label>
                                        <Textarea
                                            id="bio"
                                            placeholder="Tell us about your photography style and experience..."
                                            className="min-h-[80px] resize-none"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="photoPassword">Password</Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                id="photoPassword"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Create a password"
                                                className="pl-10 pr-10"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                            >
                                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2">
                                        <Checkbox id="photoTerms" />
                                        <label htmlFor="photoTerms" className="text-sm text-muted-foreground leading-tight">
                                            I agree to the Terms of Service and Privacy Policy
                                        </label>
                                    </div>

                                    <Button type="submit" className="w-full h-11 text-base font-medium shadow-lg shadow-primary/25">
                                        Create Photographer Account
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>

                        {/* Login Link */}
                        <p className="text-center text-sm text-muted-foreground mt-4">
                            Already have an account?{" "}
                            <button
                                type="button"
                                onClick={() => router.push("/")}
                                className="text-primary font-medium hover:underline"
                            >
                                Sign in
                            </button>
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

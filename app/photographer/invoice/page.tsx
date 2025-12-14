"use client";

import { useState } from "react";
import {
    Plus, Trash2, Download, Send, Printer, Eye,
    FileText, Calendar, Building, User, ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { events, invoiceItems, formatPrice, photographers } from "@/lib/dummy-data";
import { useRouter } from "next/navigation";

export default function InvoicePage() {
    const router = useRouter();
    const photographer = photographers[0];

    const [selectedEvent, setSelectedEvent] = useState<string>("");
    const [items, setItems] = useState(invoiceItems);
    const [showPreview, setShowPreview] = useState(false);

    const [invoiceDetails, setInvoiceDetails] = useState({
        invoiceNumber: "INV-2024-001",
        issueDate: new Date().toISOString().split("T")[0],
        dueDate: "",
        notes: "Thank you for choosing our services. Payment is due within 7 days of invoice date."
    });

    const selectedEventData = events.find(e => e.id.toString() === selectedEvent);

    const addItem = () => {
        const newItem = {
            id: Date.now(),
            description: "",
            quantity: 1,
            price: 0
        };
        setItems([...items, newItem]);
    };

    const removeItem = (id: number) => {
        setItems(items.filter(item => item.id !== id));
    };

    const updateItem = (id: number, field: string, value: string | number) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ));
    };

    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + tax;

    return (
        <div className="pb-20 md:pb-8">
            {/* Header */}
            <div className="sticky top-14 md:top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="flex items-center justify-between px-4 md:px-8 h-14 max-w-5xl mx-auto">
                    <div className="flex items-center gap-3">
                        <button onClick={() => router.back()} className="text-muted-foreground hover:text-foreground md:hidden">
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <h1 className="text-lg font-semibold">Create Invoice</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <Dialog open={showPreview} onOpenChange={setShowPreview}>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                    <Eye className="w-4 h-4 mr-2" />
                                    Preview
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl max-h-[90vh]">
                                <DialogHeader>
                                    <DialogTitle>Invoice Preview</DialogTitle>
                                </DialogHeader>
                                <ScrollArea className="max-h-[70vh]">
                                    <InvoicePreview
                                        photographer={photographer}
                                        event={selectedEventData}
                                        invoiceDetails={invoiceDetails}
                                        items={items}
                                        subtotal={subtotal}
                                        tax={tax}
                                        total={total}
                                    />
                                </ScrollArea>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setShowPreview(false)}>Close</Button>
                                    <Button>
                                        <Download className="w-4 h-4 mr-2" />
                                        Download PDF
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                        <Button>
                            <Send className="w-4 h-4 mr-2" />
                            Send Invoice
                        </Button>
                    </div>
                </div>
            </div>

            <div className="px-4 md:px-8 py-6 max-w-5xl mx-auto">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Form */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Invoice Details */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Invoice Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Invoice Number</Label>
                                        <Input
                                            value={invoiceDetails.invoiceNumber}
                                            onChange={(e) => setInvoiceDetails({ ...invoiceDetails, invoiceNumber: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Issue Date</Label>
                                        <Input
                                            type="date"
                                            value={invoiceDetails.issueDate}
                                            onChange={(e) => setInvoiceDetails({ ...invoiceDetails, issueDate: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Due Date</Label>
                                        <Input
                                            type="date"
                                            value={invoiceDetails.dueDate}
                                            onChange={(e) => setInvoiceDetails({ ...invoiceDetails, dueDate: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Select Event */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Link to Event</CardTitle>
                                <CardDescription>Select the event this invoice is for</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select an event" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {events.map(event => (
                                            <SelectItem key={event.id} value={event.id.toString()}>
                                                <div className="flex items-center gap-2">
                                                    <span>{event.name}</span>
                                                    <Badge variant="outline" className="ml-2">{event.eventType}</Badge>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                {selectedEventData && (
                                    <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-medium">{selectedEventData.clientName}</p>
                                                <p className="text-sm text-muted-foreground">{selectedEventData.venue}, {selectedEventData.location}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-muted-foreground">Event Date</p>
                                                <p className="font-medium">{new Date(selectedEventData.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Line Items */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-base">Line Items</CardTitle>
                                <Button variant="outline" size="sm" onClick={addItem}>
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Item
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[40%]">Description</TableHead>
                                            <TableHead className="text-center">Qty</TableHead>
                                            <TableHead className="text-right">Price</TableHead>
                                            <TableHead className="text-right">Amount</TableHead>
                                            <TableHead className="w-[50px]"></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {items.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    <Input
                                                        value={item.description}
                                                        onChange={(e) => updateItem(item.id, "description", e.target.value)}
                                                        placeholder="Item description"
                                                        className="border-0 p-0 h-auto focus-visible:ring-0"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <Input
                                                        type="number"
                                                        value={item.quantity}
                                                        onChange={(e) => updateItem(item.id, "quantity", parseInt(e.target.value) || 0)}
                                                        className="w-16 text-center mx-auto border-0 p-0 h-auto focus-visible:ring-0"
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <Input
                                                        type="number"
                                                        value={item.price}
                                                        onChange={(e) => updateItem(item.id, "price", parseInt(e.target.value) || 0)}
                                                        className="w-24 text-right ml-auto border-0 p-0 h-auto focus-visible:ring-0"
                                                    />
                                                </TableCell>
                                                <TableCell className="text-right font-medium">
                                                    {formatPrice(item.quantity * item.price)}
                                                </TableCell>
                                                <TableCell>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                                        onClick={() => removeItem(item.id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                    <TableFooter>
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-right">Subtotal</TableCell>
                                            <TableCell className="text-right font-medium">{formatPrice(subtotal)}</TableCell>
                                            <TableCell></TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-right">GST (18%)</TableCell>
                                            <TableCell className="text-right font-medium">{formatPrice(tax)}</TableCell>
                                            <TableCell></TableCell>
                                        </TableRow>
                                        <TableRow className="bg-primary/5">
                                            <TableCell colSpan={3} className="text-right text-lg font-semibold">Total</TableCell>
                                            <TableCell className="text-right text-lg font-bold text-primary">{formatPrice(total)}</TableCell>
                                            <TableCell></TableCell>
                                        </TableRow>
                                    </TableFooter>
                                </Table>
                            </CardContent>
                        </Card>

                        {/* Notes */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Notes & Terms</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Textarea
                                    value={invoiceDetails.notes}
                                    onChange={(e) => setInvoiceDetails({ ...invoiceDetails, notes: e.target.value })}
                                    placeholder="Add any notes or payment terms..."
                                    className="min-h-[100px]"
                                />
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar Summary */}
                    <div className="space-y-6">
                        <Card className="sticky top-20">
                            <CardHeader>
                                <CardTitle className="text-base">Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">GST (18%)</span>
                                        <span>{formatPrice(tax)}</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-semibold">
                                        <span>Total</span>
                                        <span className="text-primary">{formatPrice(total)}</span>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-2">
                                    <Button className="w-full" disabled={!selectedEvent}>
                                        <Send className="w-4 h-4 mr-2" />
                                        Send to Client
                                    </Button>
                                    <Button variant="outline" className="w-full">
                                        <Download className="w-4 h-4 mr-2" />
                                        Download PDF
                                    </Button>
                                    <Button variant="ghost" className="w-full">
                                        <Printer className="w-4 h-4 mr-2" />
                                        Print
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InvoicePreview({
    photographer,
    event,
    invoiceDetails,
    items,
    subtotal,
    tax,
    total
}: {
    photographer: typeof photographers[0];
    event?: typeof events[0];
    invoiceDetails: { invoiceNumber: string; issueDate: string; dueDate: string; notes: string };
    items: typeof invoiceItems;
    subtotal: number;
    tax: number;
    total: number;
}) {
    return (
        <div className="p-8 bg-white text-black">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-2xl font-bold">{photographer.businessName}</h1>
                    <p className="text-gray-600">{photographer.title}</p>
                    <p className="text-gray-600">{photographer.location}</p>
                </div>
                <div className="text-right">
                    <h2 className="text-3xl font-bold text-gray-400">INVOICE</h2>
                    <p className="text-sm mt-2">{invoiceDetails.invoiceNumber}</p>
                </div>
            </div>

            {/* Bill To */}
            <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                    <p className="text-sm text-gray-500 mb-1">Bill To:</p>
                    <p className="font-semibold">{event?.clientName || "Client Name"}</p>
                    <p className="text-gray-600">{event?.location || "Location"}</p>
                </div>
                <div className="text-right">
                    <div className="mb-2">
                        <p className="text-sm text-gray-500">Invoice Date</p>
                        <p>{new Date(invoiceDetails.issueDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Due Date</p>
                        <p>{invoiceDetails.dueDate ? new Date(invoiceDetails.dueDate).toLocaleDateString() : "-"}</p>
                    </div>
                </div>
            </div>

            {/* Event Details */}
            {event && (
                <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Event Details</p>
                    <p className="font-semibold">{event.name}</p>
                    <p className="text-sm text-gray-600">{event.eventType} • {new Date(event.date).toLocaleDateString()}</p>
                    <p className="text-sm text-gray-600">{event.venue}</p>
                </div>
            )}

            {/* Items Table */}
            <table className="w-full mb-8">
                <thead>
                    <tr className="border-b-2 border-gray-200">
                        <th className="py-3 text-left">Description</th>
                        <th className="py-3 text-center">Qty</th>
                        <th className="py-3 text-right">Price</th>
                        <th className="py-3 text-right">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id} className="border-b border-gray-100">
                            <td className="py-3">{item.description}</td>
                            <td className="py-3 text-center">{item.quantity}</td>
                            <td className="py-3 text-right">{formatPrice(item.price)}</td>
                            <td className="py-3 text-right">{formatPrice(item.quantity * item.price)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Totals */}
            <div className="flex justify-end mb-8">
                <div className="w-64">
                    <div className="flex justify-between py-2">
                        <span className="text-gray-600">Subtotal</span>
                        <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between py-2">
                        <span className="text-gray-600">GST (18%)</span>
                        <span>{formatPrice(tax)}</span>
                    </div>
                    <div className="flex justify-between py-3 border-t-2 border-gray-200 font-bold text-lg">
                        <span>Total</span>
                        <span>{formatPrice(total)}</span>
                    </div>
                </div>
            </div>

            {/* Notes */}
            {invoiceDetails.notes && (
                <div className="border-t pt-4">
                    <p className="text-sm text-gray-500 mb-1">Notes</p>
                    <p className="text-sm text-gray-600">{invoiceDetails.notes}</p>
                </div>
            )}
        </div>
    );
}

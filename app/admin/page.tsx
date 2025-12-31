"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { HardHat, CheckCircle2, XCircle, Clock } from "lucide-react"

// Mock data for demonstration
const initialBookings = [
  {
    id: "1",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    equipment: "Crane",
    date: "2025-01-15",
    timeSlot: "Morning",
    status: "pending" as const,
  },
  {
    id: "2",
    name: "Priya Sharma",
    phone: "+91 87654 32109",
    equipment: "JCB",
    date: "2025-01-16",
    timeSlot: "Full Day",
    status: "approved" as const,
  },
  {
    id: "3",
    name: "Amit Patel",
    phone: "+91 76543 21098",
    equipment: "Road Roller",
    date: "2025-01-14",
    timeSlot: "Afternoon",
    status: "rejected" as const,
  },
  {
    id: "4",
    name: "Sunita Reddy",
    phone: "+91 65432 10987",
    equipment: "Excavator",
    date: "2025-01-17",
    timeSlot: "Morning",
    status: "pending" as const,
  },
  {
    id: "5",
    name: "Vikram Singh",
    phone: "+91 54321 09876",
    equipment: "Loader",
    date: "2025-01-18",
    timeSlot: "Full Day",
    status: "approved" as const,
  },
]

type BookingStatus = "pending" | "approved" | "rejected"

interface Booking {
  id: string
  name: string
  phone: string
  equipment: string
  date: string
  timeSlot: string
  status: BookingStatus
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings)

  const handleStatusChange = (id: string, newStatus: BookingStatus) => {
    // Placeholder function for API call
    console.log(`Updating booking ${id} to status: ${newStatus}`)

    setBookings((prevBookings) =>
      prevBookings.map((booking) => (booking.id === id ? { ...booking, status: newStatus } : booking)),
    )
  }

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case "pending":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        )
      case "approved":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        )
      case "rejected":
        return (
          <Badge variant="outline" className="border-red-500 text-red-500">
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        )
    }
  }

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    approved: bookings.filter((b) => b.status === "approved").length,
    rejected: bookings.filter((b) => b.status === "rejected").length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-800">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardHat className="h-8 w-8 text-warning" />
            <div>
              <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-sm text-zinc-400">SAI JYOTHI EARTH MOVERS</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-warning text-warning hover:bg-warning hover:text-black bg-transparent"
            asChild
          >
            <a href="/">Back to Home</a>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-zinc-900/80 border-zinc-700 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Total Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.total}</div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/80 border-yellow-500/20 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">{stats.pending}</div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/80 border-green-500/20 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">{stats.approved}</div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/80 border-red-500/20 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-500">{stats.rejected}</div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Table */}
        <Card className="bg-zinc-900/80 border-zinc-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl text-white">Booking Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-700 hover:bg-zinc-800/50">
                    <TableHead className="text-zinc-300">Name</TableHead>
                    <TableHead className="text-zinc-300">Phone</TableHead>
                    <TableHead className="text-zinc-300">Equipment</TableHead>
                    <TableHead className="text-zinc-300">Date</TableHead>
                    <TableHead className="text-zinc-300">Time Slot</TableHead>
                    <TableHead className="text-zinc-300">Status</TableHead>
                    <TableHead className="text-zinc-300 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.id} className="border-zinc-700 hover:bg-zinc-800/50">
                      <TableCell className="font-medium text-white">{booking.name}</TableCell>
                      <TableCell className="text-zinc-300">{booking.phone}</TableCell>
                      <TableCell className="text-zinc-300">{booking.equipment}</TableCell>
                      <TableCell className="text-zinc-300">{booking.date}</TableCell>
                      <TableCell className="text-zinc-300">{booking.timeSlot}</TableCell>
                      <TableCell>{getStatusBadge(booking.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white bg-transparent"
                            onClick={() => handleStatusChange(booking.id, "approved")}
                            disabled={booking.status === "approved"}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
                            onClick={() => handleStatusChange(booking.id, "rejected")}
                            disabled={booking.status === "rejected"}
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Note */}
        <Card className="mt-4 bg-blue-500/10 border-blue-500/30 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-blue-300">
              <strong>Note:</strong> This is a UI-only demo. Backend integration with Supabase or another database can
              be added later to persist booking data.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

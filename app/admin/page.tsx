"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { HardHat, CheckCircle2, Clock, Loader2, Phone, Mail, MessageCircle, Eye, LogOut } from "lucide-react"
import { createBrowserClient } from "@/lib/supabase/client"
import { format } from "date-fns"
import { useRouter } from "next/navigation"

type BookingStatus = "pending" | "confirmed" | "completed"

interface Booking {
  id: string
  customer_name: string
  phone: string
  email: string | null
  equipment_type: string
  start_date: string
  end_date: string
  start_time: string
  end_time: string
  project_location: string
  project_type: string | null
  special_requirements: string | null
  status: BookingStatus
  created_at: string
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createBrowserClient()

      const { data, error } = await supabase.from("bookings").select("*").order("created_at", { ascending: false })

      if (error) throw error

      setBookings(data || [])
    } catch (error) {
      console.error("Error fetching bookings:", error)
      setError("Failed to load bookings. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusChange = async (id: string, newStatus: BookingStatus) => {
    try {
      const supabase = createBrowserClient()

      const { error } = await supabase.from("bookings").update({ status: newStatus }).eq("id", id)

      if (error) throw error

      setBookings((prevBookings) =>
        prevBookings.map((booking) => (booking.id === id ? { ...booking, status: newStatus } : booking)),
      )
    } catch (error) {
      console.error("Error updating booking status:", error)
      alert("Failed to update booking status. Please try again.")
    }
  }

  const handleLogout = async () => {
    try {
      const supabase = createBrowserClient()
      await supabase.auth.signOut()
      router.push("/auth/admin-login")
      router.refresh()
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`
  }

  const handleEmail = (email: string, customerName: string, equipmentType: string) => {
    const subject = encodeURIComponent(`Your ${equipmentType} Booking Confirmation`)
    const body = encodeURIComponent(
      `Dear ${customerName},\n\nThank you for choosing SAI JYOTHI EARTH MOVERS for your equipment rental needs.\n\nWe have received your booking request for ${equipmentType}.\n\nBest regards,\nSAI JYOTHI EARTH MOVERS Team`,
    )
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  const handleWhatsApp = (phone: string, customerName: string, equipmentType: string) => {
    const message = encodeURIComponent(
      `Hello ${customerName}! This is SAI JYOTHI EARTH MOVERS. We have received your booking request for ${equipmentType}. We will contact you shortly to confirm the details.`,
    )
    const cleanPhone = phone.replace(/[^0-9]/g, "")
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, "_blank")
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
      case "confirmed":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Confirmed
          </Badge>
        )
      case "completed":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Completed
          </Badge>
        )
    }
  }

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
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
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-zinc-600 text-zinc-300 hover:bg-zinc-700 hover:text-white bg-transparent"
              onClick={fetchBookings}
            >
              Refresh
            </Button>
            <Button
              variant="outline"
              className="border-warning text-warning hover:bg-warning hover:text-black bg-transparent"
              asChild
            >
              <a href="/">Back to Home</a>
            </Button>
            <Button
              variant="outline"
              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-transparent"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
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
              <CardTitle className="text-sm font-medium text-zinc-400">Confirmed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">{stats.confirmed}</div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/80 border-blue-500/20 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-zinc-400">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500">{stats.completed}</div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Table */}
        <Card className="bg-zinc-900/80 border-zinc-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl text-white">Booking Requests</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-warning" />
                <span className="ml-3 text-zinc-400">Loading bookings...</span>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500">{error}</p>
                <Button onClick={fetchBookings} className="mt-4 bg-warning hover:bg-warning/90 text-black">
                  Retry
                </Button>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-zinc-400">No bookings yet. Waiting for customer bookings...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-zinc-700 hover:bg-zinc-800/50">
                      <TableHead className="text-zinc-300">Customer</TableHead>
                      <TableHead className="text-zinc-300">Equipment</TableHead>
                      <TableHead className="text-zinc-300">Rental Period</TableHead>
                      <TableHead className="text-zinc-300">Location</TableHead>
                      <TableHead className="text-zinc-300">Status</TableHead>
                      <TableHead className="text-zinc-300 text-right">Contact & Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id} className="border-zinc-700 hover:bg-zinc-800/50">
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium text-white">{booking.customer_name}</p>
                            <p className="text-sm text-zinc-400">{booking.phone}</p>
                            {booking.email && <p className="text-sm text-zinc-400">{booking.email}</p>}
                          </div>
                        </TableCell>
                        <TableCell className="text-zinc-300">{booking.equipment_type}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-sm text-zinc-300">
                              {format(new Date(booking.start_date), "MMM dd")} -{" "}
                              {format(new Date(booking.end_date), "MMM dd, yyyy")}
                            </p>
                            <p className="text-xs text-zinc-500">
                              {booking.start_time} - {booking.end_time}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-zinc-300">{booking.project_location}</TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-2">
                            <div className="flex justify-end gap-1">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white bg-transparent h-8 px-2"
                                onClick={() => handleCall(booking.phone)}
                                title="Call Customer"
                              >
                                <Phone className="h-3 w-3" />
                              </Button>
                              {booking.email && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white bg-transparent h-8 px-2"
                                  onClick={() =>
                                    handleEmail(booking.email!, booking.customer_name, booking.equipment_type)
                                  }
                                  title="Email Customer"
                                >
                                  <Mail className="h-3 w-3" />
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white bg-transparent h-8 px-2"
                                onClick={() =>
                                  handleWhatsApp(booking.phone, booking.customer_name, booking.equipment_type)
                                }
                                title="WhatsApp Customer"
                              >
                                <MessageCircle className="h-3 w-3" />
                              </Button>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="border-zinc-500 text-zinc-300 hover:bg-zinc-700 hover:text-white bg-transparent h-8 px-2"
                                    title="View Details"
                                  >
                                    <Eye className="h-3 w-3" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="bg-zinc-900 border-zinc-700 text-white max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle className="text-xl">Booking Details</DialogTitle>
                                    <DialogDescription className="text-zinc-400">
                                      Complete information for this booking request
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4 mt-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <p className="text-sm text-zinc-400">Customer Name</p>
                                        <p className="font-medium">{booking.customer_name}</p>
                                      </div>
                                      <div>
                                        <p className="text-sm text-zinc-400">Phone</p>
                                        <p className="font-medium">{booking.phone}</p>
                                      </div>
                                      {booking.email && (
                                        <div>
                                          <p className="text-sm text-zinc-400">Email</p>
                                          <p className="font-medium">{booking.email}</p>
                                        </div>
                                      )}
                                      <div>
                                        <p className="text-sm text-zinc-400">Equipment Type</p>
                                        <p className="font-medium">{booking.equipment_type}</p>
                                      </div>
                                      <div>
                                        <p className="text-sm text-zinc-400">Start Date & Time</p>
                                        <p className="font-medium">
                                          {format(new Date(booking.start_date), "MMM dd, yyyy")} at {booking.start_time}
                                        </p>
                                      </div>
                                      <div>
                                        <p className="text-sm text-zinc-400">End Date & Time</p>
                                        <p className="font-medium">
                                          {format(new Date(booking.end_date), "MMM dd, yyyy")} at {booking.end_time}
                                        </p>
                                      </div>
                                      <div className="col-span-2">
                                        <p className="text-sm text-zinc-400">Project Location</p>
                                        <p className="font-medium">{booking.project_location}</p>
                                      </div>
                                      {booking.project_type && (
                                        <div className="col-span-2">
                                          <p className="text-sm text-zinc-400">Project Type</p>
                                          <p className="font-medium">{booking.project_type}</p>
                                        </div>
                                      )}
                                      {booking.special_requirements && (
                                        <div className="col-span-2">
                                          <p className="text-sm text-zinc-400">Special Requirements</p>
                                          <p className="font-medium">{booking.special_requirements}</p>
                                        </div>
                                      )}
                                      <div>
                                        <p className="text-sm text-zinc-400">Booking Status</p>
                                        <div className="mt-1">{getStatusBadge(booking.status)}</div>
                                      </div>
                                      <div>
                                        <p className="text-sm text-zinc-400">Created At</p>
                                        <p className="font-medium">{format(new Date(booking.created_at), "PPpp")}</p>
                                      </div>
                                    </div>
                                    <div className="flex gap-2 pt-4 border-t border-zinc-700">
                                      <Button
                                        className="flex-1 bg-blue-500 hover:bg-blue-600"
                                        onClick={() => handleCall(booking.phone)}
                                      >
                                        <Phone className="h-4 w-4 mr-2" />
                                        Call Now
                                      </Button>
                                      <Button
                                        className="flex-1 bg-green-500 hover:bg-green-600"
                                        onClick={() =>
                                          handleWhatsApp(booking.phone, booking.customer_name, booking.equipment_type)
                                        }
                                      >
                                        <MessageCircle className="h-4 w-4 mr-2" />
                                        WhatsApp
                                      </Button>
                                      {booking.email && (
                                        <Button
                                          className="flex-1 bg-purple-500 hover:bg-purple-600"
                                          onClick={() =>
                                            handleEmail(booking.email!, booking.customer_name, booking.equipment_type)
                                          }
                                        >
                                          <Mail className="h-4 w-4 mr-2" />
                                          Email
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                            <div className="flex justify-end gap-1">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-green-500 text-green-500 hover:bg-green-500 hover:text-white bg-transparent h-8 text-xs"
                                onClick={() => handleStatusChange(booking.id, "confirmed")}
                                disabled={booking.status === "confirmed" || booking.status === "completed"}
                              >
                                Confirm
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white bg-transparent h-8 text-xs"
                                onClick={() => handleStatusChange(booking.id, "completed")}
                                disabled={booking.status === "completed"}
                              >
                                Complete
                              </Button>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Updated note */}
        <Card className="mt-4 bg-green-500/10 border-green-500/30 backdrop-blur-sm">
          <CardContent className="p-4">
            <p className="text-sm text-green-300">
              <strong>Secure Admin Access:</strong> Only authenticated admins can view bookings. Use the contact buttons
              to call, email, or WhatsApp customers directly.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, HardHat, CheckCircle2 } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

const bookingSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  equipmentType: z.string().min(1, "Please select equipment type"),
  bookingDate: z.date({
    required_error: "Please select a booking date",
  }),
  timeSlot: z.string().min(1, "Please select a time slot"),
  message: z.string().optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

export default function BookingPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [date, setDate] = useState<Date>()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const onSubmit = async (data: BookingFormData) => {
    // Placeholder function for API call
    console.log("Booking data:", data)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitted(true)
    reset()
    setDate(undefined)

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-800">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <HardHat className="h-8 w-8 text-warning" />
            <span className="text-2xl font-bold text-white">SAI JYOTHI EARTH MOVERS</span>
          </a>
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
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">Book Construction Equipment</h1>
            <p className="text-xl text-zinc-400">Fill out the form below and we'll get back to you shortly</p>
          </div>

          {/* Success Message */}
          {isSubmitted && (
            <Card className="mb-8 bg-green-500/10 border-green-500">
              <CardContent className="p-6 flex items-center gap-4">
                <CheckCircle2 className="h-8 w-8 text-green-500 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-green-500 mb-1">Booking Request Sent!</h3>
                  <p className="text-zinc-300">Your booking request has been sent. We will contact you soon.</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Booking Form */}
          <Card className="bg-zinc-900/80 border-warning backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Equipment Booking Form</CardTitle>
              <CardDescription className="text-zinc-400">All fields marked with * are required</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-white">
                    Full Name <span className="text-warning">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    className="bg-zinc-800 border-zinc-700 text-white"
                    {...register("fullName")}
                  />
                  {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber" className="text-white">
                    Phone Number <span className="text-warning">*</span>
                  </Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className="bg-zinc-800 border-zinc-700 text-white"
                    {...register("phoneNumber")}
                  />
                  {errors.phoneNumber && <p className="text-sm text-red-500">{errors.phoneNumber.message}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white">
                    Email Address <span className="text-zinc-500">(optional)</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-zinc-800 border-zinc-700 text-white"
                    {...register("email")}
                  />
                  {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>

                {/* Equipment Type */}
                <div className="space-y-2">
                  <Label htmlFor="equipmentType" className="text-white">
                    Equipment Type <span className="text-warning">*</span>
                  </Label>
                  <Select onValueChange={(value) => setValue("equipmentType", value)}>
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectValue placeholder="Select equipment type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="crane">Crane</SelectItem>
                      <SelectItem value="jcb">JCB</SelectItem>
                      <SelectItem value="excavator">Excavator</SelectItem>
                      <SelectItem value="loader">Loader</SelectItem>
                      <SelectItem value="road-roller">Road Roller</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.equipmentType && <p className="text-sm text-red-500">{errors.equipmentType.message}</p>}
                </div>

                {/* Booking Date */}
                <div className="space-y-2">
                  <Label className="text-white">
                    Booking Date <span className="text-warning">*</span>
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700 hover:text-white",
                          !date && "text-zinc-400",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-zinc-800 border-zinc-700">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(selectedDate) => {
                          setDate(selectedDate)
                          if (selectedDate) {
                            setValue("bookingDate", selectedDate)
                          }
                        }}
                        disabled={(date) => date < new Date()}
                        initialFocus
                        className="bg-zinc-800 text-white"
                      />
                    </PopoverContent>
                  </Popover>
                  {errors.bookingDate && <p className="text-sm text-red-500">{errors.bookingDate.message}</p>}
                </div>

                {/* Time Slot */}
                <div className="space-y-2">
                  <Label htmlFor="timeSlot" className="text-white">
                    Time Slot <span className="text-warning">*</span>
                  </Label>
                  <Select onValueChange={(value) => setValue("timeSlot", value)}>
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (6:00 AM - 12:00 PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12:00 PM - 6:00 PM)</SelectItem>
                      <SelectItem value="full-day">Full Day (6:00 AM - 6:00 PM)</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.timeSlot && <p className="text-sm text-red-500">{errors.timeSlot.message}</p>}
                </div>

                {/* Message / Special Requirements */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white">
                    Message / Special Requirements <span className="text-zinc-500">(optional)</span>
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Enter any special requirements or additional information"
                    className="bg-zinc-800 border-zinc-700 text-white min-h-[120px]"
                    {...register("message")}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-warning hover:bg-warning/90 text-black font-bold text-lg py-6"
                >
                  Send Booking Request
                </Button>

                <p className="text-xs text-zinc-400 text-center">
                  We'll confirm your booking within 2 hours during business hours
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-zinc-900/80 border-zinc-700 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <div className="text-warning font-bold text-2xl mb-1">24/7</div>
                <p className="text-sm text-zinc-400">Service Available</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/80 border-zinc-700 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <div className="text-warning font-bold text-2xl mb-1">2 Hours</div>
                <p className="text-sm text-zinc-400">Response Time</p>
              </CardContent>
            </Card>
            <Card className="bg-zinc-900/80 border-zinc-700 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <div className="text-warning font-bold text-2xl mb-1">100%</div>
                <p className="text-sm text-zinc-400">Satisfaction Rate</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

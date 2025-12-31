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
import { CalendarIcon, HardHat, CheckCircle2, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { createBrowserClient } from "@/lib/supabase/client"

const bookingSchema = z
  .object({
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
    email: z.string().email("Invalid email address").optional().or(z.literal("")),
    equipmentType: z.string().min(1, "Please select equipment type"),
    startDate: z.date({
      required_error: "Please select a start date",
    }),
    endDate: z.date({
      required_error: "Please select an end date",
    }),
    startTime: z.string().min(1, "Please select a start time"),
    endTime: z.string().min(1, "Please select an end time"),
    projectLocation: z.string().min(3, "Project location must be at least 3 characters"),
    projectType: z.string().optional(),
    specialRequirements: z.string().optional(),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "End date must be after or equal to start date",
    path: ["endDate"],
  })

type BookingFormData = z.infer<typeof bookingSchema>

export default function BookingPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()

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
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const supabase = createBrowserClient()

      const { error } = await supabase.from("bookings").insert({
        customer_name: data.fullName,
        email: data.email || null,
        phone: data.phoneNumber,
        equipment_type: data.equipmentType,
        start_date: format(data.startDate, "yyyy-MM-dd"),
        end_date: format(data.endDate, "yyyy-MM-dd"),
        start_time: data.startTime,
        end_time: data.endTime,
        project_location: data.projectLocation,
        project_type: data.projectType || null,
        special_requirements: data.specialRequirements || null,
        status: "pending",
      })

      if (error) throw error

      setIsSubmitted(true)
      reset()
      setStartDate(undefined)
      setEndDate(undefined)

      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (error) {
      console.error("Error submitting booking:", error)
      setSubmitError("Failed to submit booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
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

          {/* Error Message */}
          {submitError && (
            <Card className="mb-8 bg-red-500/10 border-red-500">
              <CardContent className="p-6 flex items-center gap-4">
                <AlertCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-red-500 mb-1">Submission Error</h3>
                  <p className="text-zinc-300">{submitError}</p>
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
                      <SelectItem value="Crane">Crane</SelectItem>
                      <SelectItem value="JCB">JCB</SelectItem>
                      <SelectItem value="Excavator">Excavator</SelectItem>
                      <SelectItem value="Loader">Loader</SelectItem>
                      <SelectItem value="Road Roller">Road Roller</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.equipmentType && <p className="text-sm text-red-500">{errors.equipmentType.message}</p>}
                </div>

                {/* Start Date and End Date */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white">
                      Start Date <span className="text-warning">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700 hover:text-white",
                            !startDate && "text-zinc-400",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate ? format(startDate, "PPP") : <span>Pick start date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-zinc-800 border-zinc-700">
                        <Calendar
                          mode="single"
                          selected={startDate}
                          onSelect={(selectedDate) => {
                            setStartDate(selectedDate)
                            if (selectedDate) {
                              setValue("startDate", selectedDate)
                            }
                          }}
                          disabled={(date) => date < new Date()}
                          initialFocus
                          className="bg-zinc-800 text-white"
                        />
                      </PopoverContent>
                    </Popover>
                    {errors.startDate && <p className="text-sm text-red-500">{errors.startDate.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">
                      End Date <span className="text-warning">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700 hover:text-white",
                            !endDate && "text-zinc-400",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {endDate ? format(endDate, "PPP") : <span>Pick end date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-zinc-800 border-zinc-700">
                        <Calendar
                          mode="single"
                          selected={endDate}
                          onSelect={(selectedDate) => {
                            setEndDate(selectedDate)
                            if (selectedDate) {
                              setValue("endDate", selectedDate)
                            }
                          }}
                          disabled={(date) => date < new Date()}
                          initialFocus
                          className="bg-zinc-800 text-white"
                        />
                      </PopoverContent>
                    </Popover>
                    {errors.endDate && <p className="text-sm text-red-500">{errors.endDate.message}</p>}
                  </div>
                </div>

                {/* Start Time and End Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startTime" className="text-white">
                      Start Time <span className="text-warning">*</span>
                    </Label>
                    <Select onValueChange={(value) => setValue("startTime", value)}>
                      <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                        <SelectValue placeholder="Select start time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="06:00">6:00 AM</SelectItem>
                        <SelectItem value="07:00">7:00 AM</SelectItem>
                        <SelectItem value="08:00">8:00 AM</SelectItem>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="13:00">1:00 PM</SelectItem>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                        <SelectItem value="16:00">4:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                        <SelectItem value="18:00">6:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.startTime && <p className="text-sm text-red-500">{errors.startTime.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endTime" className="text-white">
                      End Time <span className="text-warning">*</span>
                    </Label>
                    <Select onValueChange={(value) => setValue("endTime", value)}>
                      <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                        <SelectValue placeholder="Select end time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="06:00">6:00 AM</SelectItem>
                        <SelectItem value="07:00">7:00 AM</SelectItem>
                        <SelectItem value="08:00">8:00 AM</SelectItem>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="13:00">1:00 PM</SelectItem>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                        <SelectItem value="16:00">4:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                        <SelectItem value="18:00">6:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.endTime && <p className="text-sm text-red-500">{errors.endTime.message}</p>}
                  </div>
                </div>

                {/* Project Location */}
                <div className="space-y-2">
                  <Label htmlFor="projectLocation" className="text-white">
                    Project Location <span className="text-warning">*</span>
                  </Label>
                  <Input
                    id="projectLocation"
                    placeholder="Enter project location (city, area)"
                    className="bg-zinc-800 border-zinc-700 text-white"
                    {...register("projectLocation")}
                  />
                  {errors.projectLocation && <p className="text-sm text-red-500">{errors.projectLocation.message}</p>}
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <Label htmlFor="projectType" className="text-white">
                    Project Type <span className="text-zinc-500">(optional)</span>
                  </Label>
                  <Select onValueChange={(value) => setValue("projectType", value)}>
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Construction">Construction</SelectItem>
                      <SelectItem value="Road Work">Road Work</SelectItem>
                      <SelectItem value="Excavation">Excavation</SelectItem>
                      <SelectItem value="Demolition">Demolition</SelectItem>
                      <SelectItem value="Landscaping">Landscaping</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Special Requirements */}
                <div className="space-y-2">
                  <Label htmlFor="specialRequirements" className="text-white">
                    Special Requirements <span className="text-zinc-500">(optional)</span>
                  </Label>
                  <Textarea
                    id="specialRequirements"
                    placeholder="Enter any special requirements or additional information"
                    className="bg-zinc-800 border-zinc-700 text-white min-h-[120px]"
                    {...register("specialRequirements")}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-warning hover:bg-warning/90 text-black font-bold text-lg py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Send Booking Request"}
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

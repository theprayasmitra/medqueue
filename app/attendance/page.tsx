import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Search, UserCheck, UserX, Clock, Stethoscope } from "lucide-react"

const attendanceData = [
  {
    id: "D001",
    name: "Dr. Sarah Johnson",
    department: "Cardiology",
    shiftTime: "09:00 AM - 05:00 PM",
    status: "On Duty",
    checkIn: "08:55 AM",
    location: "Room 201",
  },
  {
    id: "D002",
    name: "Dr. Michael Brown",
    department: "Orthopedics",
    shiftTime: "10:00 AM - 06:00 PM",
    status: "Late",
    checkIn: "10:15 AM",
    location: "Room 105",
  },
  {
    id: "D003",
    name: "Dr. Emily Davis",
    department: "Pediatrics",
    shiftTime: "08:00 AM - 04:00 PM",
    status: "On Duty",
    checkIn: "07:45 AM",
    location: "Room 301",
  },
  {
    id: "D004",
    name: "Dr. Robert Wilson",
    department: "General Medicine",
    shiftTime: "09:00 AM - 05:00 PM",
    status: "Absent",
    checkIn: "-",
    location: "-",
  },
  {
    id: "D005",
    name: "Dr. Lisa Anderson",
    department: "Neurology",
    shiftTime: "11:00 AM - 07:00 PM",
    status: "On Duty",
    checkIn: "10:50 AM",
    location: "Room 401",
  },
  {
    id: "D006",
    name: "Dr. James Miller",
    department: "Cardiology",
    shiftTime: "02:00 PM - 10:00 PM",
    status: "Not Started",
    checkIn: "-",
    location: "-",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "On Duty":
      return "default"
    case "Late":
      return "secondary"
    case "Absent":
      return "destructive"
    case "Not Started":
      return "outline"
    default:
      return "secondary"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "On Duty":
      return <UserCheck className="h-4 w-4" />
    case "Late":
      return <Clock className="h-4 w-4" />
    case "Absent":
      return <UserX className="h-4 w-4" />
    case "Not Started":
      return <Clock className="h-4 w-4" />
    default:
      return <UserCheck className="h-4 w-4" />
  }
}

export default function Attendance() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Doctor Attendance</h1>
        <p className="text-muted-foreground">Monitor and manage doctor attendance across all departments</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
            <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">Across all departments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Duty Now</CardTitle>
            <UserCheck className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">75% attendance rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late Today</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Arrived after shift time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <UserX className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Without prior notice</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Attendance</CardTitle>
          <CardDescription>Search and filter doctor attendance records</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-col sm:flex-row">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by doctor name..." className="pl-8" />
              </div>
            </div>
            <Select>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="cardiology">Cardiology</SelectItem>
                <SelectItem value="orthopedics">Orthopedics</SelectItem>
                <SelectItem value="general">General Medicine</SelectItem>
                <SelectItem value="pediatrics">Pediatrics</SelectItem>
                <SelectItem value="neurology">Neurology</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="on-duty">On Duty</SelectItem>
                <SelectItem value="late">Late</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
                <SelectItem value="not-started">Not Started</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor Attendance Records</CardTitle>
          <CardDescription>Current attendance status of all doctors</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Shift Time</TableHead>
                <TableHead>Check-in Time</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Manual Override</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceData.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell className="font-medium">{doctor.id}</TableCell>
                  <TableCell>{doctor.name}</TableCell>
                  <TableCell>{doctor.department}</TableCell>
                  <TableCell>{doctor.shiftTime}</TableCell>
                  <TableCell>{doctor.checkIn}</TableCell>
                  <TableCell>{doctor.location}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(doctor.status)} className="flex items-center gap-1 w-fit">
                      {getStatusIcon(doctor.status)}
                      {doctor.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Switch id={`manual-${doctor.id}`} />
                      <label htmlFor={`manual-${doctor.id}`} className="text-sm text-muted-foreground">
                        Override
                      </label>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

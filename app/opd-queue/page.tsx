import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, Clock, User, CheckCircle, XCircle } from "lucide-react"

const queueData = [
  {
    token: "A001",
    name: "John Smith",
    patientId: "P12345",
    arrivalTime: "09:15 AM",
    status: "waiting",
    department: "Cardiology",
    waitTime: "45 min",
  },
  {
    token: "A002",
    name: "Sarah Johnson",
    patientId: "P12346",
    arrivalTime: "09:30 AM",
    status: "in-consultation",
    department: "Cardiology",
    waitTime: "30 min",
  },
  {
    token: "B001",
    name: "Michael Brown",
    patientId: "P12347",
    arrivalTime: "10:00 AM",
    status: "waiting",
    department: "Orthopedics",
    waitTime: "15 min",
  },
  {
    token: "A003",
    name: "Emily Davis",
    patientId: "P12348",
    arrivalTime: "08:45 AM",
    status: "skipped",
    department: "Cardiology",
    waitTime: "1h 30min",
  },
  {
    token: "C001",
    name: "Robert Wilson",
    patientId: "P12349",
    arrivalTime: "10:15 AM",
    status: "waiting",
    department: "General Medicine",
    waitTime: "5 min",
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "waiting":
      return <Clock className="h-4 w-4" />
    case "in-consultation":
      return <User className="h-4 w-4" />
    case "completed":
      return <CheckCircle className="h-4 w-4" />
    case "skipped":
      return <XCircle className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "waiting":
      return "secondary"
    case "in-consultation":
      return "default"
    case "completed":
      return "default"
    case "skipped":
      return "destructive"
    default:
      return "secondary"
  }
}

export default function OPDQueue() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Live OPD Queue</h1>
        <p className="text-muted-foreground">Real-time patient queue management across departments</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Queue Filters</CardTitle>
          <CardDescription>Filter patients by department or search by name/ID</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-col sm:flex-row">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by name or patient ID..." className="pl-8" />
              </div>
            </div>
            <Select>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select Department" />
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
          </div>
        </CardContent>
      </Card>

      {/* Queue Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total in Queue</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">43</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Currently Waiting</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Consultation</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Wait Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32m</div>
          </CardContent>
        </Card>
      </div>

      {/* Queue Table */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Queue</CardTitle>
          <CardDescription>Current patient queue across all departments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Token</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Patient ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Arrival Time</TableHead>
                <TableHead>Wait Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queueData.map((patient) => (
                <TableRow key={patient.token}>
                  <TableCell className="font-medium">{patient.token}</TableCell>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell className="text-muted-foreground">{patient.patientId}</TableCell>
                  <TableCell>{patient.department}</TableCell>
                  <TableCell>{patient.arrivalTime}</TableCell>
                  <TableCell>{patient.waitTime}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(patient.status)} className="flex items-center gap-1 w-fit">
                      {getStatusIcon(patient.status)}
                      {patient.status.replace("-", " ")}
                    </Badge>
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

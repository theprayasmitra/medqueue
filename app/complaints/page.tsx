import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Search, AlertTriangle, Eye, CheckCircle, Clock, ArrowUp } from "lucide-react"

const complaintsData = [
  {
    id: "C001",
    patient: "Anonymous",
    department: "Cardiology",
    summary: "Long waiting time without proper communication from staff",
    status: "Pending",
    severity: "Medium",
    assignedOfficer: "Dr. Smith",
    date: "2024-01-15",
    time: "2 hours ago",
  },
  {
    id: "C002",
    patient: "John D.",
    department: "Orthopedics",
    summary: "Doctor was unprofessional during consultation and rushed examination",
    status: "Under Review",
    severity: "High",
    assignedOfficer: "Ms. Johnson",
    date: "2024-01-15",
    time: "4 hours ago",
  },
  {
    id: "C003",
    patient: "Anonymous",
    department: "General Medicine",
    summary: "Billing discrepancy and potential overcharging for services",
    status: "Resolved",
    severity: "Medium",
    assignedOfficer: "Mr. Brown",
    date: "2024-01-14",
    time: "1 day ago",
  },
  {
    id: "C004",
    patient: "Sarah M.",
    department: "Pediatrics",
    summary: "Inadequate examination and rushed consultation for child patient",
    status: "Escalated",
    severity: "High",
    assignedOfficer: "Dr. Wilson",
    date: "2024-01-14",
    time: "1 day ago",
  },
  {
    id: "C005",
    patient: "Michael R.",
    department: "Neurology",
    summary: "Suspected corruption - doctor demanded additional payment",
    status: "Under Review",
    severity: "Critical",
    assignedOfficer: "Chief Officer",
    date: "2024-01-13",
    time: "2 days ago",
  },
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "Critical":
      return "destructive"
    case "High":
      return "destructive"
    case "Medium":
      return "secondary"
    case "Low":
      return "outline"
    default:
      return "secondary"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Resolved":
      return "default"
    case "Under Review":
      return "secondary"
    case "Escalated":
      return "destructive"
    case "Pending":
      return "outline"
    default:
      return "secondary"
  }
}

export default function Complaints() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Complaints & Reports</h1>
        <p className="text-muted-foreground">Manage patient complaints about doctor negligence and corruption</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Awaiting action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Cases</CardTitle>
            <ArrowUp className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Complaints</CardTitle>
          <CardDescription>Filter complaints by date, severity, department, or status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search complaints..." className="pl-8" />
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="cardiology">Cardiology</SelectItem>
                <SelectItem value="orthopedics">Orthopedics</SelectItem>
                <SelectItem value="general">General Medicine</SelectItem>
                <SelectItem value="pediatrics">Pediatrics</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="under-review">Under Review</SelectItem>
                <SelectItem value="escalated">Escalated</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Complaints Table */}
      <Card>
        <CardHeader>
          <CardTitle>Complaint Records</CardTitle>
          <CardDescription>Detailed view of all patient complaints and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Complaint ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Officer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaintsData.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-medium">{complaint.id}</TableCell>
                  <TableCell>{complaint.patient}</TableCell>
                  <TableCell>{complaint.department}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="truncate" title={complaint.summary}>
                      {complaint.summary}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getSeverityColor(complaint.severity)}>{complaint.severity}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                  </TableCell>
                  <TableCell>{complaint.assignedOfficer}</TableCell>
                  <TableCell className="text-muted-foreground">{complaint.date}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                      <Eye className="h-3 w-3" />
                      View
                    </Button>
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

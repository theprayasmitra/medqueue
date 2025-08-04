import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, Clock, AlertTriangle, Stethoscope, TrendingUp, TrendingDown } from "lucide-react"
import { DashboardChart } from "@/components/dashboard-chart"

const recentComplaints = [
  {
    id: "C001",
    patient: "Anonymous",
    department: "Cardiology",
    summary: "Long waiting time without proper communication",
    status: "Pending",
    time: "2 hours ago",
  },
  {
    id: "C002",
    patient: "John D.",
    department: "Orthopedics",
    summary: "Doctor was unprofessional during consultation",
    status: "Under Review",
    time: "4 hours ago",
  },
  {
    id: "C003",
    patient: "Anonymous",
    department: "General Medicine",
    summary: "Billing discrepancy and overcharging",
    status: "Resolved",
    time: "1 day ago",
  },
  {
    id: "C004",
    patient: "Sarah M.",
    department: "Pediatrics",
    summary: "Inadequate examination and rushed consultation",
    status: "Pending",
    time: "1 day ago",
  },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of hospital operations and patient management</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients Today</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-green-500" /> +12% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Waiting Patients Now</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">43</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 text-red-500" /> -8% from last hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Complaints Today</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 text-red-500" /> +2 from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doctors On-Duty</CardTitle>
            <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">Out of 24 total doctors</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart Section */}
      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Patient Volume - Last 7 Days</CardTitle>
            <CardDescription>Daily patient visits across all departments</CardDescription>
          </CardHeader>
          <CardContent>
            <DashboardChart />
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Department Load</CardTitle>
            <CardDescription>Current patient distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">General Medicine</span>
              <span className="text-sm font-medium">32%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: "32%" }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Cardiology</span>
              <span className="text-sm font-medium">24%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: "24%" }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Orthopedics</span>
              <span className="text-sm font-medium">18%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "18%" }}></div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm">Pediatrics</span>
              <span className="text-sm font-medium">26%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: "26%" }}></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Complaints Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Complaints</CardTitle>
          <CardDescription>Latest patient complaints and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Complaint ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentComplaints.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-medium">{complaint.id}</TableCell>
                  <TableCell>{complaint.patient}</TableCell>
                  <TableCell>{complaint.department}</TableCell>
                  <TableCell className="max-w-xs truncate">{complaint.summary}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        complaint.status === "Resolved"
                          ? "default"
                          : complaint.status === "Under Review"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {complaint.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{complaint.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

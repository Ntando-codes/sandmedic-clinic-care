import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { useDashboardStats, useTodaysAppointments, usePendingAppointments } from "@/hooks/useDashboardStats";
import { Badge } from "@/components/ui/badge";

const departmentColors: Record<string, string> = {
  general: "bg-blue-100 text-blue-800",
  skincare: "bg-pink-100 text-pink-800",
  iv_drip: "bg-green-100 text-green-800",
};

const statusColors: Record<string, string> = {
  booked: "bg-muted text-muted-foreground",
  pending_confirmation: "bg-amber-100 text-amber-800",
  confirmed: "bg-green-100 text-green-800",
  arrived: "bg-blue-100 text-blue-800",
  completed: "bg-emerald-100 text-emerald-800",
  no_show: "bg-red-100 text-red-800",
  cancelled: "bg-gray-100 text-gray-600",
};

export default function Dashboard() {
  const { user, role } = useAuth();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: todaysAppointments, isLoading: appointmentsLoading } = useTodaysAppointments();
  const { data: pendingAppointments, isLoading: pendingLoading } = usePendingAppointments();

  const statsCards = [
    {
      title: "Total Patients",
      value: stats?.totalPatients ?? 0,
      description: "Registered patients",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Today's Appointments",
      value: stats?.todaysAppointments ?? 0,
      description: "Scheduled for today",
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Pending",
      value: stats?.pendingConfirmations ?? 0,
      description: "Awaiting confirmation",
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      title: "Completed Today",
      value: stats?.completedToday ?? 0,
      description: "Finished appointments",
      icon: CheckCircle2,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back{user?.email ? `, ${user.email.split("@")[0]}` : ""}!
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of today's activity.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statsCards.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                ) : (
                  <>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Upcoming appointments for today</CardDescription>
            </CardHeader>
            <CardContent>
              {appointmentsLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : todaysAppointments && todaysAppointments.length > 0 ? (
                <div className="space-y-3">
                  {todaysAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 rounded-lg border bg-card"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-medium text-primary">
                          {apt.appointment_time.slice(0, 5)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">
                            {apt.patient
                              ? `${apt.patient.first_name} ${apt.patient.last_name}`
                              : "Unknown Patient"}
                          </p>
                          <p className="text-xs text-muted-foreground">{apt.service_name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={departmentColors[apt.department] || "bg-muted"}>
                          {apt.department.replace("_", " ")}
                        </Badge>
                        <Badge className={statusColors[apt.status] || "bg-muted"}>
                          {apt.status.replace("_", " ")}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No appointments scheduled for today</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pending Confirmations</CardTitle>
              <CardDescription>Appointments awaiting patient confirmation</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : pendingAppointments && pendingAppointments.length > 0 ? (
                <div className="space-y-3">
                  {pendingAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 rounded-lg border bg-card"
                    >
                      <div>
                        <p className="font-medium text-sm">
                          {apt.patient
                            ? `${apt.patient.first_name} ${apt.patient.last_name}`
                            : "Unknown Patient"}
                        </p>
                        <p className="text-xs text-muted-foreground">{apt.service_name}</p>
                      </div>
                      <Badge className={statusColors[apt.status] || "bg-muted"}>
                        {apt.status.replace("_", " ")}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No pending confirmations</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Role indicator for developer */}
        {role === "developer" && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm text-primary">
                <strong>Developer Mode:</strong> You have full access to all features including Settings and Statistics.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

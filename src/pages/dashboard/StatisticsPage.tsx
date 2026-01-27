import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Users, Calendar, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { format, subDays, startOfMonth, endOfMonth } from "date-fns";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const COLORS = ["#3b82f6", "#22c55e", "#eab308", "#ef4444", "#8b5cf6", "#6b7280"];

export default function StatisticsPage() {
  const [dateRange, setDateRange] = useState("30");

  const { data: stats, isLoading } = useQuery({
    queryKey: ["statistics", dateRange],
    queryFn: async () => {
      const days = parseInt(dateRange);
      const startDate = format(subDays(new Date(), days), "yyyy-MM-dd");
      const endDate = format(new Date(), "yyyy-MM-dd");

      // Total patients
      const { count: totalPatients } = await supabase
        .from("patients")
        .select("*", { count: "exact", head: true })
        .eq("is_archived", false);

      // Appointments in range
      const { data: appointments } = await supabase
        .from("appointments")
        .select("appointment_date, status, department")
        .gte("appointment_date", startDate)
        .lte("appointment_date", endDate);

      // Services revenue
      const { data: services } = await supabase.from("services").select("price");
      const totalRevenue = (services || []).reduce((sum, s) => sum + Number(s.price), 0);

      // Status breakdown
      const statusCounts = (appointments || []).reduce((acc, apt) => {
        const status = apt.status || "booked";
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Department breakdown
      const departmentCounts = (appointments || []).reduce((acc, apt) => {
        acc[apt.department] = (acc[apt.department] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Daily appointments
      const dailyCounts = (appointments || []).reduce((acc, apt) => {
        acc[apt.appointment_date] = (acc[apt.appointment_date] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const dailyData = Object.entries(dailyCounts)
        .map(([date, count]) => ({
          date: format(new Date(date), "MMM d"),
          appointments: count,
        }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

      // Calculate rates
      const totalAppointments = appointments?.length || 0;
      const completedCount = statusCounts["completed"] || 0;
      const noShowCount = statusCounts["no_show"] || 0;

      return {
        totalPatients: totalPatients || 0,
        totalAppointments,
        completedCount,
        noShowCount,
        completionRate: totalAppointments > 0 ? Math.round((completedCount / totalAppointments) * 100) : 0,
        noShowRate: totalAppointments > 0 ? Math.round((noShowCount / totalAppointments) * 100) : 0,
        totalRevenue,
        statusBreakdown: Object.entries(statusCounts).map(([status, count]) => ({
          name: status.replace("_", " "),
          value: count,
        })),
        departmentBreakdown: Object.entries(departmentCounts).map(([dept, count]) => ({
          name: dept.replace("_", " "),
          value: count,
        })),
        dailyData,
      };
    },
  });

  const statCards = [
    {
      title: "Total Patients",
      value: stats?.totalPatients ?? 0,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Appointments",
      value: stats?.totalAppointments ?? 0,
      description: `Last ${dateRange} days`,
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Completion Rate",
      value: `${stats?.completionRate ?? 0}%`,
      description: `${stats?.completedCount ?? 0} completed`,
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "No-Show Rate",
      value: `${stats?.noShowRate ?? 0}%`,
      description: `${stats?.noShowCount ?? 0} no-shows`,
      icon: AlertTriangle,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Statistics</h1>
            <p className="text-muted-foreground">
              View clinic performance and analytics
            </p>
          </div>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {statCards.map((stat) => (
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
                    <div className="text-2xl font-bold">{stat.value}</div>
                    {stat.description && (
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Appointments Over Time */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Appointments Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    {stats?.dailyData && stats.dailyData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={stats.dailyData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" fontSize={12} />
                          <YAxis fontSize={12} />
                          <Tooltip />
                          <Line
                            type="monotone"
                            dataKey="appointments"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-muted-foreground">
                        No data available
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Status Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Appointment Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    {stats?.statusBreakdown && stats.statusBreakdown.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats.statusBreakdown}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                            label={({ name, percent }) =>
                              `${name} (${(percent * 100).toFixed(0)}%)`
                            }
                          >
                            {stats.statusBreakdown.map((_, index) => (
                              <Cell key={index} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-muted-foreground">
                        No data available
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Department Breakdown */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Appointments by Department</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    {stats?.departmentBreakdown && stats.departmentBreakdown.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats.departmentBreakdown}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" fontSize={12} />
                          <YAxis fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center text-muted-foreground">
                        No data available
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

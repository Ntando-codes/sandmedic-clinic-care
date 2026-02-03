import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Loader2, Building2, Bell, Shield } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getUserFriendlyError, logErrorForDebugging } from "@/lib/errorMessages";

interface ClinicSettings {
  clinic_name: string;
  clinic_address: string;
  clinic_phone: string;
  clinic_email: string;
  clinic_website: string;
  working_hours: string;
}

export default function SettingsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [clinicSettings, setClinicSettings] = useState<ClinicSettings>({
    clinic_name: "SandMedic Healthcare",
    clinic_address: "",
    clinic_phone: "",
    clinic_email: "",
    clinic_website: "",
    working_hours: "Mon-Fri: 08:00-17:00, Sat: 08:00-13:00",
  });

  const [notifications, setNotifications] = useState({
    emailReminders: true,
    smsReminders: true,
    appointmentAlerts: true,
  });

  const { data: settings, isLoading } = useQuery({
    queryKey: ["system-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("system_settings")
        .select("*");

      if (error) throw error;

      // Convert array to object
      const settingsObj: Record<string, unknown> = {};
      (data || []).forEach((s) => {
        settingsObj[s.key] = s.value;
      });

      if (settingsObj.clinic_info) {
        setClinicSettings(settingsObj.clinic_info as ClinicSettings);
      }

      if (settingsObj.notifications) {
        setNotifications(settingsObj.notifications as typeof notifications);
      }

      return settingsObj;
    },
  });

  const saveSettingsMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: unknown }) => {
      // First check if the setting exists
      const { data: existing } = await supabase
        .from("system_settings")
        .select("id")
        .eq("key", key)
        .maybeSingle();

      const jsonValue = value as { [key: string]: string | number | boolean | null };

      if (existing) {
        const { error } = await supabase
          .from("system_settings")
          .update({ value: jsonValue, updated_by: user?.id, updated_at: new Date().toISOString() })
          .eq("key", key);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("system_settings")
          .insert([{ key, value: jsonValue, updated_by: user?.id }]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["system-settings"] });
      toast({ title: "Settings saved successfully" });
    },
    onError: (error) => {
      logErrorForDebugging("SettingsPage.save", error);
      toast({
        title: "Error saving settings",
        description: getUserFriendlyError(error),
        variant: "destructive",
      });
    },
  });

  const handleSaveClinicSettings = () => {
    saveSettingsMutation.mutate({ key: "clinic_info", value: clinicSettings });
  };

  const handleSaveNotifications = () => {
    saveSettingsMutation.mutate({ key: "notifications", value: notifications });
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">
            Manage clinic settings and preferences
          </p>
        </div>

        <Tabs defaultValue="clinic" className="space-y-6">
          <TabsList>
            <TabsTrigger value="clinic" className="gap-2">
              <Building2 className="h-4 w-4" />
              Clinic Info
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="clinic">
            <Card>
              <CardHeader>
                <CardTitle>Clinic Information</CardTitle>
                <CardDescription>
                  Basic information about your clinic that appears on documents and communications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="clinic_name">Clinic Name</Label>
                    <Input
                      id="clinic_name"
                      value={clinicSettings.clinic_name}
                      onChange={(e) =>
                        setClinicSettings((prev) => ({ ...prev, clinic_name: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clinic_phone">Phone Number</Label>
                    <Input
                      id="clinic_phone"
                      value={clinicSettings.clinic_phone}
                      onChange={(e) =>
                        setClinicSettings((prev) => ({ ...prev, clinic_phone: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clinic_email">Email Address</Label>
                    <Input
                      id="clinic_email"
                      type="email"
                      value={clinicSettings.clinic_email}
                      onChange={(e) =>
                        setClinicSettings((prev) => ({ ...prev, clinic_email: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clinic_website">Website</Label>
                    <Input
                      id="clinic_website"
                      value={clinicSettings.clinic_website}
                      onChange={(e) =>
                        setClinicSettings((prev) => ({ ...prev, clinic_website: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinic_address">Address</Label>
                  <Textarea
                    id="clinic_address"
                    value={clinicSettings.clinic_address}
                    onChange={(e) =>
                      setClinicSettings((prev) => ({ ...prev, clinic_address: e.target.value }))
                    }
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="working_hours">Working Hours</Label>
                  <Input
                    id="working_hours"
                    value={clinicSettings.working_hours}
                    onChange={(e) =>
                      setClinicSettings((prev) => ({ ...prev, working_hours: e.target.value }))
                    }
                    placeholder="e.g., Mon-Fri: 08:00-17:00"
                  />
                </div>
                <Button
                  onClick={handleSaveClinicSettings}
                  disabled={saveSettingsMutation.isPending}
                >
                  {saveSettingsMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Configure how patients receive appointment reminders and updates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Reminders</p>
                    <p className="text-sm text-muted-foreground">
                      Send appointment reminders via email
                    </p>
                  </div>
                  <Switch
                    checked={notifications.emailReminders}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, emailReminders: checked }))
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">SMS Reminders</p>
                    <p className="text-sm text-muted-foreground">
                      Send appointment reminders via SMS
                    </p>
                  </div>
                  <Switch
                    checked={notifications.smsReminders}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, smsReminders: checked }))
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Staff Alerts</p>
                    <p className="text-sm text-muted-foreground">
                      Notify staff of new bookings and cancellations
                    </p>
                  </div>
                  <Switch
                    checked={notifications.appointmentAlerts}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, appointmentAlerts: checked }))
                    }
                  />
                </div>
                <Button
                  onClick={handleSaveNotifications}
                  disabled={saveSettingsMutation.isPending}
                >
                  {saveSettingsMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>
                  Manage security and access settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="font-medium">Current User</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="font-medium mb-2">Password</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    To change your password, please use the password reset feature on the login page.
                  </p>
                  <Button variant="outline" disabled>
                    Change Password
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

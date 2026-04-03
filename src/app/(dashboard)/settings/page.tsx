"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  User,
  Users,
  Webhook,
  AlertTriangle,
  Plus,
  Trash2,
  Copy,
  Check,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";

interface Profile {
  name: string;
  email: string;
  company: string;
}

interface SubAccount {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member" | "viewer";
}

interface WebhookConfig {
  url: string;
  secret: string;
  events: {
    sms_sent: boolean;
    sms_failed: boolean;
    sms_received: boolean;
    device_connected: boolean;
    device_disconnected: boolean;
  };
}

const STORAGE_KEY_PROFILE = "sms-hagenhub-settings-profile";
const STORAGE_KEY_TEAM = "sms-hagenhub-settings-team";
const STORAGE_KEY_WEBHOOK = "sms-hagenhub-settings-webhook";

const defaultProfile: Profile = {
  name: "",
  email: "",
  company: "",
};

const defaultWebhook: WebhookConfig = {
  url: "",
  secret: "whsec_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
  events: {
    sms_sent: true,
    sms_failed: true,
    sms_received: false,
    device_connected: false,
    device_disconnected: false,
  },
};

export default function SettingsPage() {
  // Profile
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [profileSaved, setProfileSaved] = useState(false);

  // Team
  const [team, setTeam] = useState<SubAccount[]>([]);
  const [teamDialogOpen, setTeamDialogOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState<SubAccount["role"]>("member");

  // Webhook
  const [webhook, setWebhook] = useState<WebhookConfig>(defaultWebhook);
  const [webhookSaved, setWebhookSaved] = useState(false);
  const [secretVisible, setSecretVisible] = useState(false);
  const [secretCopied, setSecretCopied] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (savedProfile) setProfile(JSON.parse(savedProfile));

      const savedTeam = localStorage.getItem(STORAGE_KEY_TEAM);
      if (savedTeam) setTeam(JSON.parse(savedTeam));

      const savedWebhook = localStorage.getItem(STORAGE_KEY_WEBHOOK);
      if (savedWebhook) setWebhook(JSON.parse(savedWebhook));
    } catch {
      // ignore
    }
  }, []);

  // Profile handlers
  const saveProfile = () => {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  // Team handlers
  const addTeamMember = () => {
    if (!newMemberName || !newMemberEmail) return;
    const newMember: SubAccount = {
      id: Date.now().toString(),
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole,
    };
    const updated = [...team, newMember];
    setTeam(updated);
    localStorage.setItem(STORAGE_KEY_TEAM, JSON.stringify(updated));
    setNewMemberName("");
    setNewMemberEmail("");
    setNewMemberRole("member");
    setTeamDialogOpen(false);
  };

  const removeTeamMember = (id: string) => {
    const updated = team.filter((m) => m.id !== id);
    setTeam(updated);
    localStorage.setItem(STORAGE_KEY_TEAM, JSON.stringify(updated));
  };

  // Webhook handlers
  const saveWebhook = () => {
    localStorage.setItem(STORAGE_KEY_WEBHOOK, JSON.stringify(webhook));
    setWebhookSaved(true);
    setTimeout(() => setWebhookSaved(false), 2000);
  };

  const toggleWebhookEvent = (event: keyof WebhookConfig["events"]) => {
    setWebhook((prev) => ({
      ...prev,
      events: { ...prev.events, [event]: !prev.events[event] },
    }));
  };

  const copySecret = async () => {
    await navigator.clipboard.writeText(webhook.secret);
    setSecretCopied(true);
    setTimeout(() => setSecretCopied(false), 2000);
  };

  const roleBadgeVariant = (role: SubAccount["role"]) => {
    switch (role) {
      case "admin":
        return "default" as const;
      case "member":
        return "secondary" as const;
      case "viewer":
        return "outline" as const;
    }
  };

  const eventLabels: Record<keyof WebhookConfig["events"], string> = {
    sms_sent: "SMS Sent",
    sms_failed: "SMS Failed",
    sms_received: "SMS Received",
    device_connected: "Device Connected",
    device_disconnected: "Device Disconnected",
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-500">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Profile Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <User className="h-5 w-5" />
            Profile
          </CardTitle>
          <CardDescription>
            Update your personal information and company details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="profile-name">Full Name</Label>
              <Input
                id="profile-name"
                placeholder="John Doe"
                value={profile.name}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-email">Email</Label>
              <Input
                id="profile-email"
                type="email"
                placeholder="john@example.com"
                value={profile.email}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="profile-company">Company</Label>
              <Input
                id="profile-company"
                placeholder="Acme Inc."
                value={profile.company}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, company: e.target.value }))
                }
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={saveProfile}>
            {profileSaved ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Saved
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Team Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Users className="h-5 w-5" />
                Team
              </CardTitle>
              <CardDescription>
                Manage sub-accounts and team members.
              </CardDescription>
            </div>
            <Dialog open={teamDialogOpen} onOpenChange={setTeamDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Member
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Team Member</DialogTitle>
                  <DialogDescription>
                    Invite a new member to your team.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                  <div className="space-y-2">
                    <Label htmlFor="member-name">Name</Label>
                    <Input
                      id="member-name"
                      placeholder="Jane Smith"
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="member-email">Email</Label>
                    <Input
                      id="member-email"
                      type="email"
                      placeholder="jane@example.com"
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="member-role">Role</Label>
                    <select
                      id="member-role"
                      value={newMemberRole}
                      onChange={(e) =>
                        setNewMemberRole(e.target.value as SubAccount["role"])
                      }
                      className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                    >
                      <option value="admin">Admin</option>
                      <option value="member">Member</option>
                      <option value="viewer">Viewer</option>
                    </select>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setTeamDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={addTeamMember}
                    disabled={!newMemberName || !newMemberEmail}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Member
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {team.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-8">
              <Users className="h-8 w-8 text-gray-300" />
              <p className="mt-2 text-sm text-gray-500">
                No team members yet. Add your first team member.
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-gray-200">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {team.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">
                        {member.name}
                      </TableCell>
                      <TableCell className="text-gray-500">
                        {member.email}
                      </TableCell>
                      <TableCell>
                        <Badge variant={roleBadgeVariant(member.role)}>
                          {member.role.charAt(0).toUpperCase() +
                            member.role.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:bg-red-50 hover:text-red-600"
                          onClick={() => removeTeamMember(member.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Webhooks Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Webhook className="h-5 w-5" />
            Webhooks
          </CardTitle>
          <CardDescription>
            Configure webhook endpoints to receive real-time event
            notifications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="webhook-url">Webhook URL</Label>
              <Input
                id="webhook-url"
                type="url"
                placeholder="https://your-server.com/webhooks/sms"
                value={webhook.url}
                onChange={(e) =>
                  setWebhook((prev) => ({ ...prev, url: e.target.value }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Webhook Secret</Label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Input
                    readOnly
                    type={secretVisible ? "text" : "password"}
                    value={webhook.secret}
                    className="pr-10 font-mono text-sm"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full"
                    onClick={() => setSecretVisible(!secretVisible)}
                  >
                    {secretVisible ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <Button variant="outline" size="icon" onClick={copySecret}>
                  {secretCopied ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                Use this secret to verify webhook payloads.
              </p>
            </div>

            <div className="space-y-2">
              <Label>Events to Subscribe</Label>
              <div className="space-y-2 rounded-md border border-gray-200 p-3">
                {(
                  Object.keys(webhook.events) as Array<
                    keyof WebhookConfig["events"]
                  >
                ).map((event) => (
                  <label
                    key={event}
                    className="flex cursor-pointer items-center gap-3 rounded px-2 py-1.5 hover:bg-gray-50"
                  >
                    <input
                      type="checkbox"
                      checked={webhook.events[event]}
                      onChange={() => toggleWebhookEvent(event)}
                      className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div>
                      <span className="text-sm font-medium text-gray-700">
                        {eventLabels[event]}
                      </span>
                      <span className="ml-2 text-xs text-gray-400">
                        {event}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={saveWebhook}>
            {webhookSaved ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Saved
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Webhook Settings
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Danger Zone
          </CardTitle>
          <CardDescription>
            Irreversible and destructive actions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4">
            <div>
              <h4 className="text-sm font-medium text-red-800">
                Delete Account
              </h4>
              <p className="text-sm text-red-600">
                Permanently delete your account and all associated data. This
                action cannot be undone.
              </p>
            </div>
            <Button variant="destructive" className="ml-4 shrink-0">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

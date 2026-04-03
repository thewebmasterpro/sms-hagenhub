"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
  Send,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Users,
  Loader2,
} from "lucide-react";

interface Contact {
  id: string;
  name: string;
  phone: string;
}

interface Campaign {
  id: string;
  name: string;
  message: string;
  recipientCount: number;
  status: "draft" | "scheduled" | "sending" | "completed" | "failed";
  sentCount: number;
  failedCount: number;
  createdAt: string;
  scheduledAt?: string;
}

const statusBadgeVariant = (status: Campaign["status"]) => {
  switch (status) {
    case "draft":
      return "secondary";
    case "scheduled":
      return "warning";
    case "sending":
      return "default";
    case "completed":
      return "success";
    case "failed":
      return "destructive";
    default:
      return "outline";
  }
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([]);
  const [manualPhones, setManualPhones] = useState("");
  const [scheduleType, setScheduleType] = useState<"now" | "scheduled">("now");
  const [scheduledAt, setScheduledAt] = useState("");

  const fetchCampaigns = useCallback(async () => {
    try {
      const res = await fetch("/api/campaigns");
      if (res.ok) {
        const data = await res.json();
        setCampaigns(data.campaigns ?? data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchContacts = useCallback(async () => {
    try {
      const res = await fetch("/api/contacts");
      if (res.ok) {
        const data = await res.json();
        setContacts(data.contacts ?? data);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchCampaigns();
    fetchContacts();
  }, [fetchCampaigns, fetchContacts]);

  const resetForm = () => {
    setName("");
    setMessage("");
    setSelectedContactIds([]);
    setManualPhones("");
    setScheduleType("now");
    setScheduledAt("");
  };

  const toggleContact = (id: string) => {
    setSelectedContactIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleCreate = async () => {
    setIsSubmitting(true);
    try {
      const body: Record<string, unknown> = {
        name,
        message,
        contactIds: selectedContactIds,
        manualPhones: manualPhones
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean),
      };
      if (scheduleType === "scheduled" && scheduledAt) {
        body.scheduledAt = scheduledAt;
      }
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setDialogOpen(false);
        resetForm();
        fetchCampaigns();
      }
    } catch {
      // ignore
    } finally {
      setIsSubmitting(false);
    }
  };

  const charCount = message.length;
  const smsSegments = charCount === 0 ? 0 : Math.ceil(charCount / 160);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Campaigns</h2>
          <p className="text-sm text-gray-500">
            Create and manage bulk SMS campaigns
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Campaign</DialogTitle>
              <DialogDescription>
                Set up a bulk SMS campaign to send to multiple recipients.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2">
              {/* Campaign Name */}
              <div className="space-y-2">
                <Label htmlFor="campaign-name">Campaign Name</Label>
                <Input
                  id="campaign-name"
                  placeholder="e.g. Spring Sale Announcement"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="campaign-message">Message</Label>
                <Textarea
                  id="campaign-message"
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>
                    Use <code className="rounded bg-gray-100 px-1">{"{name}"}</code>,{" "}
                    <code className="rounded bg-gray-100 px-1">{"{phone}"}</code> for
                    personalization
                  </span>
                  <span>
                    {charCount} chars / {smsSegments} segment
                    {smsSegments !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* Contact Selection */}
              <div className="space-y-2">
                <Label>Select Contacts</Label>
                {contacts.length > 0 ? (
                  <div className="max-h-40 space-y-1 overflow-y-auto rounded-md border border-gray-200 p-2">
                    {contacts.map((contact) => (
                      <label
                        key={contact.id}
                        className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 hover:bg-gray-50"
                      >
                        <input
                          type="checkbox"
                          checked={selectedContactIds.includes(contact.id)}
                          onChange={() => toggleContact(contact.id)}
                          className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-700">
                          {contact.name}
                        </span>
                        <span className="text-xs text-gray-400">
                          {contact.phone}
                        </span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">
                    No contacts found. Add contacts or use manual phone numbers
                    below.
                  </p>
                )}
              </div>

              {/* Manual Phones */}
              <div className="space-y-2">
                <Label htmlFor="manual-phones">
                  Or Enter Phone Numbers Manually
                </Label>
                <Textarea
                  id="manual-phones"
                  placeholder="+1234567890, +0987654321"
                  value={manualPhones}
                  onChange={(e) => setManualPhones(e.target.value)}
                  rows={2}
                />
                <p className="text-xs text-gray-500">
                  Comma-separated phone numbers
                </p>
              </div>

              {/* Schedule */}
              <div className="space-y-2">
                <Label>Schedule</Label>
                <div className="flex items-center gap-4">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="schedule"
                      checked={scheduleType === "now"}
                      onChange={() => setScheduleType("now")}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm">Send Now</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="schedule"
                      checked={scheduleType === "scheduled"}
                      onChange={() => setScheduleType("scheduled")}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-sm">Schedule</span>
                  </label>
                </div>
                {scheduleType === "scheduled" && (
                  <Input
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                  />
                )}
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setDialogOpen(false);
                  resetForm();
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreate}
                disabled={!name || !message || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    {scheduleType === "now" ? "Send Campaign" : "Schedule Campaign"}
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table / Empty State */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      ) : campaigns.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white py-16">
          <Send className="h-12 w-12 text-gray-300" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            No campaigns yet
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Create your first bulk SMS campaign.
          </p>
          <Button className="mt-4" onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Campaign
          </Button>
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Recipients</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Sent / Failed</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell className="max-w-[200px] truncate text-gray-500">
                    {campaign.message}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-gray-400" />
                      {campaign.recipientCount}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant(campaign.status)}>
                      {campaign.status === "scheduled" && (
                        <Clock className="mr-1 h-3 w-3" />
                      )}
                      {campaign.status === "completed" && (
                        <CheckCircle className="mr-1 h-3 w-3" />
                      )}
                      {campaign.status === "failed" && (
                        <XCircle className="mr-1 h-3 w-3" />
                      )}
                      {campaign.status.charAt(0).toUpperCase() +
                        campaign.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-green-600">{campaign.sentCount}</span>
                    {" / "}
                    <span className="text-red-600">{campaign.failedCount}</span>
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {new Date(campaign.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

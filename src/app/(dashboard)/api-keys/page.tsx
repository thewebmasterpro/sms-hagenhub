"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Key,
  Plus,
  Copy,
  Check,
  Trash2,
  Code,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";

interface ApiKey {
  id: string;
  name: string;
  key: string; // masked
  status: "active" | "inactive";
  lastUsed: string | null;
  createdAt: string;
}

export default function ApiKeysPage() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [newlyCreatedKey, setNewlyCreatedKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});

  const fetchKeys = useCallback(async () => {
    try {
      const res = await fetch("/api/api-keys");
      if (res.ok) {
        const data = await res.json();
        setApiKeys(data.keys ?? data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKeys();
  }, [fetchKeys]);

  const handleCreate = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: keyName }),
      });
      if (res.ok) {
        const data = await res.json();
        setNewlyCreatedKey(data.key ?? data.apiKey);
        setKeyName("");
        fetchKeys();
      }
    } catch {
      // ignore
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/api-keys?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchKeys();
      }
    } catch {
      // ignore
    }
  };

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleKeyVisibility = (id: string) => {
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setNewlyCreatedKey(null);
      setKeyName("");
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">API Keys</h2>
          <p className="text-sm text-gray-500">
            Manage your API keys for programmatic SMS sending
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Generate New Key
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {newlyCreatedKey ? "API Key Created" : "Generate New API Key"}
              </DialogTitle>
              <DialogDescription>
                {newlyCreatedKey
                  ? "Your new API key has been generated."
                  : "Give your API key a name to help you identify it later."}
              </DialogDescription>
            </DialogHeader>

            {newlyCreatedKey ? (
              <div className="space-y-4 py-2">
                <div className="rounded-md border border-yellow-200 bg-yellow-50 p-3">
                  <p className="text-sm font-medium text-yellow-800">
                    Make sure to copy your API key now. You won&apos;t be able to
                    see it again!
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 rounded-md border border-gray-200 bg-gray-50 p-3 text-sm font-mono break-all">
                    {newlyCreatedKey}
                  </code>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(newlyCreatedKey)}
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-2">
                <div className="space-y-2">
                  <Label htmlFor="key-name">Key Name</Label>
                  <Input
                    id="key-name"
                    placeholder="e.g. Production Server"
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <DialogFooter>
              {newlyCreatedKey ? (
                <Button onClick={() => handleDialogClose(false)}>Done</Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => handleDialogClose(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreate}
                    disabled={!keyName || isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Key className="mr-2 h-4 w-4" />
                        Generate Key
                      </>
                    )}
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Keys Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      ) : apiKeys.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white py-16">
          <Key className="h-12 w-12 text-gray-300" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            No API keys yet
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Generate your first API key to start sending SMS programmatically.
          </p>
          <Button className="mt-4" onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Generate New Key
          </Button>
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>API Key</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Used</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiKeys.map((apiKey) => (
                <TableRow key={apiKey.id}>
                  <TableCell className="font-medium">{apiKey.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono text-gray-500">
                        {visibleKeys[apiKey.id]
                          ? apiKey.key
                          : apiKey.key.replace(/./g, (c, i) =>
                              i < 8 ? c : "*"
                            )}
                      </code>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => toggleKeyVisibility(apiKey.id)}
                      >
                        {visibleKeys[apiKey.id] ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        apiKey.status === "active" ? "success" : "secondary"
                      }
                    >
                      {apiKey.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {apiKey.lastUsed
                      ? new Date(apiKey.lastUsed).toLocaleDateString()
                      : "Never"}
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {new Date(apiKey.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:bg-red-50 hover:text-red-600"
                      onClick={() => handleDelete(apiKey.id)}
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

      {/* API Documentation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Code className="h-5 w-5" />
            API Documentation
          </CardTitle>
          <CardDescription>
            Use your API key to send SMS messages programmatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700">Endpoint</h4>
              <code className="mt-1 block rounded-md bg-gray-900 p-3 text-sm text-green-400">
                POST /api/sms
              </code>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700">
                Request Headers
              </h4>
              <code className="mt-1 block rounded-md bg-gray-900 p-3 text-sm text-green-400">
                Authorization: Bearer YOUR_API_KEY
                <br />
                Content-Type: application/json
              </code>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700">
                Request Body
              </h4>
              <pre className="mt-1 rounded-md bg-gray-900 p-3 text-sm text-green-400 overflow-x-auto">
{`{
  "phone": "+1234567890",
  "message": "Hello from TextLink!",
  "deviceId": "optional-device-id"
}`}
              </pre>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700">
                Response Format
              </h4>
              <pre className="mt-1 rounded-md bg-gray-900 p-3 text-sm text-green-400 overflow-x-auto">
{`{
  "success": true,
  "messageId": "msg_abc123",
  "status": "sent"
}`}
              </pre>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-medium text-gray-700">
                Code Examples
              </h4>
              <Tabs defaultValue="nodejs">
                <TabsList>
                  <TabsTrigger value="nodejs">Node.js</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="curl">cURL</TabsTrigger>
                </TabsList>

                <TabsContent value="nodejs">
                  <pre className="rounded-md bg-gray-900 p-4 text-sm text-green-400 overflow-x-auto">
{`const response = await fetch("https://your-domain.com/api/sms", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    phone: "+1234567890",
    message: "Hello from TextLink!",
    deviceId: "optional-device-id",
  }),
});

const data = await response.json();
console.log(data);`}
                  </pre>
                </TabsContent>

                <TabsContent value="python">
                  <pre className="rounded-md bg-gray-900 p-4 text-sm text-green-400 overflow-x-auto">
{`import requests

response = requests.post(
    "https://your-domain.com/api/sms",
    headers={
        "Authorization": "Bearer YOUR_API_KEY",
        "Content-Type": "application/json",
    },
    json={
        "phone": "+1234567890",
        "message": "Hello from TextLink!",
        "deviceId": "optional-device-id",
    },
)

print(response.json())`}
                  </pre>
                </TabsContent>

                <TabsContent value="curl">
                  <pre className="rounded-md bg-gray-900 p-4 text-sm text-green-400 overflow-x-auto">
{`curl -X POST https://your-domain.com/api/sms \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "phone": "+1234567890",
    "message": "Hello from TextLink!",
    "deviceId": "optional-device-id"
  }'`}
                  </pre>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

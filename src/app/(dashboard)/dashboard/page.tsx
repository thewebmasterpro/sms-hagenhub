import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Users,
  Smartphone,
  MessageCircle,
  Send,
  BarChart3,
  Zap,
} from "lucide-react";
import StatsCard from "@/components/dashboard/stats-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  const [
    totalContacts,
    totalDevices,
    totalConversations,
    totalMessages,
    totalCampaigns,
    activeDevices,
    recentConversations,
    recentCampaigns,
  ] = await Promise.all([
    prisma.contact.count({ where: { userId } }),
    prisma.device.count({ where: { userId } }),
    prisma.conversation.count({ where: { userId } }),
    prisma.message.count({
      where: {
        conversation: { userId },
        direction: "outbound",
      },
    }),
    prisma.campaign.count({ where: { userId } }),
    prisma.device.count({ where: { userId, status: "online" } }),
    prisma.conversation.findMany({
      where: { userId },
      orderBy: { lastMessageAt: "desc" },
      take: 5,
      include: { contact: true },
    }),
    prisma.campaign.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatsCard
          title="Total Contacts"
          value={totalContacts}
          icon={Users}
          description="All contacts"
        />
        <StatsCard
          title="Devices"
          value={totalDevices}
          icon={Smartphone}
          description={`${activeDevices} active`}
        />
        <StatsCard
          title="Conversations"
          value={totalConversations}
          icon={MessageCircle}
          description="All threads"
        />
        <StatsCard
          title="Messages Sent"
          value={totalMessages}
          icon={Send}
          description="Outbound SMS"
        />
        <StatsCard
          title="Campaigns"
          value={totalCampaigns}
          icon={BarChart3}
          description="All campaigns"
        />
        <StatsCard
          title="Active Devices"
          value={activeDevices}
          icon={Zap}
          description="Currently online"
        />
      </div>

      {/* Recent Activity + Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Conversations */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Recent Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            {recentConversations.length === 0 ? (
              <p className="text-sm text-gray-500">No conversations yet.</p>
            ) : (
              <div className="space-y-3">
                {recentConversations.map((convo) => (
                  <Link
                    key={convo.id}
                    href={`/conversations/${convo.id}`}
                    className="flex items-center justify-between rounded-lg border border-gray-100 p-3 transition-colors hover:bg-gray-50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {convo.contact.name}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {convo.lastMessage || "No messages"}
                      </p>
                    </div>
                    {convo.unreadCount > 0 && (
                      <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">
                        {convo.unreadCount}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Campaigns */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Recent Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            {recentCampaigns.length === 0 ? (
              <p className="text-sm text-gray-500">No campaigns yet.</p>
            ) : (
              <div className="space-y-3">
                {recentCampaigns.map((campaign) => (
                  <Link
                    key={campaign.id}
                    href={`/campaigns/${campaign.id}`}
                    className="block rounded-lg border border-gray-100 p-3 transition-colors hover:bg-gray-50"
                  >
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {campaign.name}
                      </p>
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          campaign.status === "sent"
                            ? "bg-green-100 text-green-700"
                            : campaign.status === "draft"
                            ? "bg-gray-100 text-gray-700"
                            : campaign.status === "sending"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {campaign.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      {campaign.sentCount}/{campaign.totalCount} sent
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link href="/conversations" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Send className="mr-2 h-4 w-4" />
                  Send SMS
                </Button>
              </Link>
              <Link href="/contacts" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Add Contact
                </Button>
              </Link>
              <Link href="/campaigns" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  New Campaign
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

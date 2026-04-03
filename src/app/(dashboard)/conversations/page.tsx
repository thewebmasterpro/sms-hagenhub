"use client";

import { useState, useEffect, useRef } from "react";
import { formatDistanceToNow, format } from "date-fns";
import {
  Search,
  Send,
  MessageCircle,
  Phone,
  Plus,
  Check,
  CheckCheck,
  Clock,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

interface Message {
  id: string;
  body: string;
  direction: "inbound" | "outbound";
  status: "queued" | "sent" | "delivered" | "failed" | "received";
  createdAt: string;
}

interface Conversation {
  id: string;
  contact: Contact;
  lastMessage?: {
    body: string;
    createdAt: string;
    direction: "inbound" | "outbound";
  };
  unreadCount: number;
  status: "active" | "closed";
}

function getInitials(firstName: string, lastName: string): string {
  return `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() || "?";
}

function StatusIcon({ status }: { status: Message["status"] }) {
  switch (status) {
    case "delivered":
      return <CheckCheck className="h-3.5 w-3.5 text-indigo-400" />;
    case "sent":
      return <Check className="h-3.5 w-3.5 text-gray-400" />;
    case "queued":
      return <Clock className="h-3.5 w-3.5 text-gray-400" />;
    case "failed":
      return <span className="text-xs text-red-500">Failed</span>;
    default:
      return null;
  }
}

export default function ConversationsPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sending, setSending] = useState(false);

  // New conversation dialog state
  const [newConvoOpen, setNewConvoOpen] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactSearch, setContactSearch] = useState("");
  const [contactsLoading, setContactsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  // Load conversations
  useEffect(() => {
    async function fetchConversations() {
      try {
        const res = await fetch("/api/conversations");
        if (res.ok) {
          const data = await res.json();
          setConversations(data);
        }
      } catch (err) {
        console.error("Failed to load conversations:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchConversations();
  }, []);

  // Load messages when active conversation changes
  useEffect(() => {
    if (!activeConversationId) {
      setMessages([]);
      return;
    }

    async function fetchMessages() {
      setMessagesLoading(true);
      try {
        const res = await fetch(
          `/api/conversations/${activeConversationId}/messages`
        );
        if (res.ok) {
          const data = await res.json();
          setMessages(data);
        }
      } catch (err) {
        console.error("Failed to load messages:", err);
      } finally {
        setMessagesLoading(false);
      }
    }
    fetchMessages();
  }, [activeConversationId]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load contacts when new conversation dialog opens
  useEffect(() => {
    if (!newConvoOpen) return;
    async function fetchContacts() {
      setContactsLoading(true);
      try {
        const res = await fetch("/api/contacts");
        if (res.ok) {
          const data = await res.json();
          setContacts(data);
        }
      } catch (err) {
        console.error("Failed to load contacts:", err);
      } finally {
        setContactsLoading(false);
      }
    }
    fetchContacts();
  }, [newConvoOpen]);

  async function handleSendMessage() {
    if (!messageInput.trim() || !activeConversationId || sending) return;

    const body = messageInput.trim();
    setMessageInput("");
    setSending(true);

    try {
      const res = await fetch(
        `/api/conversations/${activeConversationId}/messages`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ body }),
        }
      );

      if (res.ok) {
        const newMessage = await res.json();
        setMessages((prev) => [...prev, newMessage]);

        // Update last message in conversation list
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConversationId
              ? {
                  ...c,
                  lastMessage: {
                    body: newMessage.body,
                    createdAt: newMessage.createdAt,
                    direction: "outbound",
                  },
                }
              : c
          )
        );
      }
    } catch (err) {
      console.error("Failed to send message:", err);
    } finally {
      setSending(false);
    }
  }

  async function handleSelectContact(contact: Contact) {
    setNewConvoOpen(false);
    try {
      const res = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contactId: contact.id }),
      });

      if (res.ok) {
        const newConvo = await res.json();
        setConversations((prev) => {
          const exists = prev.find((c) => c.id === newConvo.id);
          if (exists) return prev;
          return [newConvo, ...prev];
        });
        setActiveConversationId(newConvo.id);
      }
    } catch (err) {
      console.error("Failed to create conversation:", err);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  }

  // Filter conversations by search
  const filteredConversations = conversations.filter((c) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const name =
      `${c.contact.firstName} ${c.contact.lastName}`.toLowerCase();
    return (
      name.includes(q) || c.contact.phoneNumber.includes(q)
    );
  });

  // Filter contacts in dialog
  const filteredContacts = contacts.filter((c) => {
    if (!contactSearch) return true;
    const q = contactSearch.toLowerCase();
    const name = `${c.firstName} ${c.lastName}`.toLowerCase();
    return name.includes(q) || c.phoneNumber.includes(q);
  });

  return (
    <div className="-m-6 flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Left Panel - Conversation List */}
      <div className="flex w-80 flex-col border-r border-gray-200 bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
          <Button
            size="sm"
            onClick={() => setNewConvoOpen(true)}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            New
          </Button>
        </div>

        {/* Search */}
        <div className="border-b border-gray-200 px-4 py-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <MessageCircle className="mb-3 h-10 w-10 text-gray-300" />
              <p className="text-sm font-medium text-gray-600">
                No conversations yet.
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Start a new conversation.
              </p>
            </div>
          ) : (
            filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setActiveConversationId(conversation.id)}
                className={`flex w-full items-start gap-3 border-b border-gray-100 px-4 py-3 text-left transition-colors hover:bg-gray-50 ${
                  activeConversationId === conversation.id
                    ? "bg-indigo-50 hover:bg-indigo-50"
                    : ""
                }`}
              >
                <Avatar className="mt-0.5 h-10 w-10 shrink-0">
                  <AvatarFallback className="bg-indigo-100 text-sm font-medium text-indigo-700">
                    {getInitials(
                      conversation.contact.firstName,
                      conversation.contact.lastName
                    )}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="truncate text-sm font-medium text-gray-900">
                      {conversation.contact.firstName}{" "}
                      {conversation.contact.lastName}
                    </span>
                    {conversation.lastMessage && (
                      <span className="ml-2 shrink-0 text-xs text-gray-400">
                        {formatDistanceToNow(
                          new Date(conversation.lastMessage.createdAt),
                          { addSuffix: true }
                        )}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="truncate text-sm text-gray-500">
                      {conversation.lastMessage?.body ?? "No messages yet"}
                    </p>
                    {conversation.unreadCount > 0 && (
                      <Badge className="ml-2 shrink-0 rounded-full bg-indigo-600 px-1.5 py-0.5 text-[10px] text-white">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Right Panel - Message View */}
      <div className="flex flex-1 flex-col bg-gray-50">
        {!activeConversation ? (
          // No conversation selected
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-gray-100 p-4">
              <MessageCircle className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-700">
              Select a conversation
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Select a conversation or start a new one
            </p>
          </div>
        ) : (
          <>
            {/* Conversation Header */}
            <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-6 py-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-indigo-100 text-sm font-medium text-indigo-700">
                  {getInitials(
                    activeConversation.contact.firstName,
                    activeConversation.contact.lastName
                  )}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-gray-900">
                  {activeConversation.contact.firstName}{" "}
                  {activeConversation.contact.lastName}
                </h3>
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3 text-gray-400" />
                  <span className="text-xs text-gray-500">
                    {activeConversation.contact.phoneNumber}
                  </span>
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${
                      activeConversation.status === "active"
                        ? "bg-green-500"
                        : "bg-gray-300"
                    }`}
                  />
                  <span className="text-xs text-gray-400">
                    {activeConversation.status === "active"
                      ? "Active"
                      : "Closed"}
                  </span>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {messagesLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <MessageCircle className="mb-3 h-8 w-8 text-gray-300" />
                  <p className="text-sm text-gray-400">
                    No messages yet. Send the first message below.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.direction === "outbound"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2.5 ${
                          message.direction === "outbound"
                            ? "rounded-br-md bg-indigo-600 text-white"
                            : "rounded-bl-md bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="whitespace-pre-wrap text-sm">
                          {message.body}
                        </p>
                        <div
                          className={`mt-1 flex items-center gap-1 ${
                            message.direction === "outbound"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <span
                            className={`text-[10px] ${
                              message.direction === "outbound"
                                ? "text-indigo-200"
                                : "text-gray-400"
                            }`}
                          >
                            {format(new Date(message.createdAt), "h:mm a")}
                          </span>
                          {message.direction === "outbound" && (
                            <StatusIcon status={message.status} />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="border-t border-gray-200 bg-white px-6 py-3">
              <div className="flex items-end gap-3">
                <textarea
                  ref={textareaRef}
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  className="flex max-h-32 min-h-[40px] flex-1 resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim() || sending}
                  size="icon"
                  className="h-10 w-10 shrink-0 rounded-lg"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* New Conversation Dialog */}
      <Dialog open={newConvoOpen} onOpenChange={setNewConvoOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>New Conversation</DialogTitle>
            <DialogDescription>
              Select a contact to start a conversation.
            </DialogDescription>
          </DialogHeader>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search contacts..."
              value={contactSearch}
              onChange={(e) => setContactSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="max-h-72 overflow-y-auto">
            {contactsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
              </div>
            ) : filteredContacts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <User className="mb-2 h-8 w-8 text-gray-300" />
                <p className="text-sm text-gray-500">No contacts found.</p>
              </div>
            ) : (
              filteredContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => handleSelectContact(contact)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-gray-50"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-indigo-100 text-xs font-medium text-indigo-700">
                      {getInitials(contact.firstName, contact.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {contact.firstName} {contact.lastName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {contact.phoneNumber}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

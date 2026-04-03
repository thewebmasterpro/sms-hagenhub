import Link from "next/link";
import {
  MessageCircle,
  Smartphone,
  Code,
  Users,
  MonitorSmartphone,
  Shield,
  ArrowRight,
  Check,
  Zap,
  Send,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const features = [
  {
    icon: Send,
    title: "Bulk SMS Campaigns",
    description:
      "Send thousands of personalized SMS messages in minutes. Schedule campaigns, track delivery, and analyze results in real time.",
  },
  {
    icon: MessageCircle,
    title: "Two-Way Conversations",
    description:
      "Engage in real-time conversations with your contacts. Receive replies directly in your inbox and never miss a response.",
  },
  {
    icon: Code,
    title: "REST API Access",
    description:
      "Integrate SMS into your applications with our powerful REST API. Send messages programmatically with simple HTTP requests.",
  },
  {
    icon: Users,
    title: "Contact Management",
    description:
      "Organize contacts into groups, import from CSV, and manage your audience with tags and custom fields.",
  },
  {
    icon: MonitorSmartphone,
    title: "Multi-Device Support",
    description:
      "Connect multiple Android devices to scale your sending capacity. Load balance messages across devices automatically.",
  },
  {
    icon: Shield,
    title: "Team Management",
    description:
      "Invite team members, assign roles, and manage permissions. Collaborate on campaigns with your entire team.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started with SMS messaging.",
    features: [
      "1 connected device",
      "100 messages/day",
      "Basic contact management",
      "Two-way conversations",
      "Community support",
    ],
    cta: "Get Started Free",
    href: "/register",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    description: "For growing businesses that need more power.",
    features: [
      "5 connected devices",
      "Unlimited messages",
      "Bulk SMS campaigns",
      "REST API access",
      "Contact groups & tags",
      "Priority support",
      "Analytics dashboard",
    ],
    cta: "Start Pro Trial",
    href: "/register",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/mo",
    description: "For large teams with advanced needs.",
    features: [
      "Unlimited devices",
      "Unlimited messages",
      "All Pro features",
      "Team management",
      "Sub-accounts",
      "Webhook integrations",
      "Dedicated support",
      "Custom SLA",
    ],
    cta: "Contact Sales",
    href: "/register",
    highlighted: false,
  },
];

const steps = [
  {
    step: "1",
    title: "Install the App",
    description:
      "Download the TextLink companion app on your Android device from the Google Play Store.",
  },
  {
    step: "2",
    title: "Connect Your Device",
    description:
      "Link your Android device to your TextLink dashboard using a simple pairing code.",
  },
  {
    step: "3",
    title: "Start Sending",
    description:
      "Send SMS messages through your own phone number at a fraction of the cost of traditional providers.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <Send className="h-4 w-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">TextLink</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              Pricing
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-sm font-medium">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-indigo-600 text-sm font-medium text-white hover:bg-indigo-700">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 to-white py-20 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-100/40 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
              <Zap className="h-3.5 w-3.5" />
              No SIM card aggregators. Use your own device.
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Send SMS for less than{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                a penny
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600 sm:text-xl">
              Affordable SMS marketing through your own Android device. Skip
              expensive SMS gateways and send messages directly from your phone
              number at near-zero cost.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button
                  size="lg"
                  className="h-12 bg-indigo-600 px-8 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-700"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/api-keys">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base font-semibold"
                >
                  View Documentation
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              No credit card required. Free tier available forever.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              Features
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to manage SMS
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              A complete platform for sending, receiving, and managing SMS
              messages at scale.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group border-gray-200 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50"
              >
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 transition-colors group-hover:bg-indigo-600">
                    <feature.icon className="h-6 w-6 text-indigo-600 transition-colors group-hover:text-white" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="border-y border-gray-100 bg-gray-50 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Get started in three simple steps
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              From signup to your first SMS in under 5 minutes.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {steps.map((step) => (
              <div key={step.step} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white shadow-lg shadow-indigo-600/25">
                  {step.step}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {step.description}
                </p>
                {step.step !== "3" && (
                  <ChevronRight className="absolute -right-4 top-8 hidden h-6 w-6 text-gray-300 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
              Pricing
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start for free, upgrade when you need more. No hidden fees.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative flex flex-col ${
                  tier.highlighted
                    ? "border-2 border-indigo-600 shadow-xl shadow-indigo-100"
                    : "border-gray-200"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {tier.name}
                  </CardTitle>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-4xl font-extrabold text-gray-900">
                      {tier.price}
                    </span>
                    <span className="ml-1 text-sm font-medium text-gray-500">
                      {tier.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {tier.description}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href={tier.href} className="w-full">
                    <Button
                      className={`w-full ${
                        tier.highlighted
                          ? "bg-indigo-600 text-white hover:bg-indigo-700"
                          : ""
                      }`}
                      variant={tier.highlighted ? "default" : "outline"}
                    >
                      {tier.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-gray-100 bg-indigo-600 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to start sending SMS?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-100">
            Join thousands of businesses using TextLink to reach their customers
            with affordable, reliable SMS messaging.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/register">
              <Button
                size="lg"
                className="h-12 bg-white px-8 text-base font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
                  <Send className="h-4 w-4 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">
                  TextLink
                </span>
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Affordable SMS marketing through your own Android device. Send
                messages at a fraction of the cost.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">Product</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="#features"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <Link
                    href="/api-keys"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    API
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">Company</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">Legal</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-900"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} TextLink. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { ReactNode } from "react";
import { MessageSquare } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Branding */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <MessageSquare className="h-8 w-8 text-white" />
          <span className="text-2xl font-bold text-white">TextLink</span>
        </div>

        {/* Card */}
        <div className="rounded-xl bg-white p-8 shadow-2xl">{children}</div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { fetchNotifications } from "@/lib/api";
import { routes } from "@/lib/navigation";

const typeIcons: Record<string, string> = {
  like: "❤️",
  follow: "👤",
  comment: "💬",
  event: "📅",
};

export default async function NotificationsPage() {
  const notifications = await fetchNotifications();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Notifications" description="Stay updated on your network" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <ul className="divide-y divide-white/10">
          {notifications.map((item) => (
            <li key={item.id}>
              <Link
                href={routes.home}
                className="flex items-start gap-3 p-4 transition hover:bg-white/[0.04]"
              >
                <div className="relative shrink-0">
                  <Avatar src={item.avatar} alt={item.user} size={40} />
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-[10px]">
                    {typeIcons[item.type] ?? "🔔"}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-slate-200">
                    <span className="font-semibold text-white">{item.user}</span> {item.text}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.time}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


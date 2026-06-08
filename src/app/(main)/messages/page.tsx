import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { fetchConversations } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function MessagesPage() {
  const conversations = await fetchConversations();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Messages" description="Chat with friends and groups" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <ul className="divide-y divide-white/10">
          {conversations.map((chat) => (
            <li key={chat.id}>
              <Link
                href={routes.messages}
                className="flex items-center gap-3 p-4 transition hover:bg-white/[0.04]"
              >
                <div className="relative shrink-0">
                  <Avatar src={chat.avatar} alt={chat.name} size={48} />
                  {chat.unread > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-bond-500 text-[10px] font-bold text-white">
                      {chat.unread}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate font-semibold text-white">{chat.name}</p>
                    <span className="shrink-0 text-xs text-slate-500">{chat.time}</span>
                  </div>
                  <p className="truncate text-sm text-slate-400">{chat.lastMessage}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


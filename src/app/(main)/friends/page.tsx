import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Avatar } from "@/components/ui/Avatar";
import { fetchFriends, fetchFriendRequests } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function FriendsPage() {
  const friends = await fetchFriends();
  const friendRequests = await fetchFriendRequests();

  return (
    <div className="mx-auto w-full max-w-xl space-y-6">
      <PageHeader title="Friends" description="Manage your connections" />

      {friendRequests.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold text-slate-300">Friend Requests</h2>
          <div className="space-y-2">
            {friendRequests.map((person) => (
              <div
                key={person.username}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <Link href={routes.profile(person.username)} className="flex items-center gap-3">
                  <Avatar src={person.avatar} alt={person.name} size={44} />
                  <div>
                    <p className="font-medium text-white">{person.name}</p>
                    <p className="text-xs text-slate-500">{person.mutual} mutual friends</p>
                  </div>
                </Link>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-bond-500/20 px-3 py-1.5 text-xs font-semibold text-bond-300 transition hover:bg-bond-500/30"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-white/15"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-sm font-semibold text-slate-300">All Friends</h2>
        <div className="space-y-2">
          {friends.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center text-slate-500">
              No friends found. Start making connections!
            </div>
          ) : (
            friends.map((person) => (
              <div
                key={person.username}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]"
              >
                <Link href={routes.profile(person.username)} className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar src={person.avatar} alt={person.name} size={44} />
                    {person.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-900 bg-green-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-white">{person.name}</p>
                    <p className="text-xs text-slate-500">{person.mutual} mutual friends</p>
                  </div>
                </Link>
                <Link
                  href={routes.messages}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/15"
                >
                  Message
                </Link>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}


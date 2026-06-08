import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { AppImage } from "@/components/ui/AppImage";
import { fetchMarketplaceItems } from "@/lib/api";
import { routes } from "@/lib/navigation";

export default async function MarketplacePage() {
  const marketplaceItems = await fetchMarketplaceItems();

  return (
    <div className="mx-auto w-full max-w-xl">
      <PageHeader title="Marketplace" description="Buy and sell in your community" />
      <div className="grid gap-3 sm:grid-cols-2">
        {marketplaceItems.map((item) => (
          <Link
            key={item.title}
            href={routes.marketplace}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-bond-500/30"
          >
            <AppImage src={item.imageUrl} alt={item.title} aspectClass="aspect-square" />
            <div className="p-3">
              <p className="font-semibold text-bond-400">{item.price}</p>
              <p className="mt-0.5 font-medium text-white">{item.title}</p>
              <p className="text-xs text-slate-500">{item.location}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}


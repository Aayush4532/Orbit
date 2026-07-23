import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { requireUser } from "@/lib/auth";

export default async function OrdersPage() {
  const user = await requireUser("buyer");
  return <div className="flex min-h-screen flex-col"><SiteHeader user={user} /><main className="mx-auto w-full max-w-3xl flex-1 px-5 py-16 sm:px-8"><p className="text-sm text-muted-foreground">Orders</p><h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">Your order history</h1><div className="mt-10 rounded-xl border border-dashed border-border p-7"><h2 className="font-medium">Order history is not available yet.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">TODO: the backend defines an order handler, but does not currently register a buyer order-history endpoint. This page will display orders when that route is available.</p></div></main><SiteFooter /></div>;
}

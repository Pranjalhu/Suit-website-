// Cashfree payment helper. The secret key stays on the server; the browser
// only receives a one-time payment_session_id and opens Cashfree's checkout.

const SDK_URL = "https://sdk.cashfree.com/js/v3/cashfree.js";
let sdkPromise: Promise<unknown> | null = null;

type CashfreeFactory = (opts: { mode: string }) => {
  checkout: (o: { paymentSessionId: string; redirectTarget?: string }) => Promise<unknown>;
};

function loadSdk(): Promise<CashfreeFactory> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  const w = window as unknown as { Cashfree?: CashfreeFactory };
  if (w.Cashfree) return Promise.resolve(w.Cashfree);
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SDK_URL; s.async = true;
      s.onload = () => (w.Cashfree ? resolve(w.Cashfree) : reject(new Error("sdk")));
      s.onerror = () => reject(new Error("Payment service could not load. Check your connection."));
      document.head.appendChild(s);
    });
  }
  return sdkPromise as Promise<CashfreeFactory>;
}

export type PayInput = {
  id: string;
  items: { id: string; qty: number }[];
  addr: { name?: string; mobile?: string; email?: string };
};

/** Create a Cashfree order on the server, then open the hosted checkout.
 *  onReady runs once the session is obtained (clear the cart there). */
export async function payWithCashfree(order: PayInput, onReady?: () => void): Promise<void> {
  const r = await fetch("/pay/create-order.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      order_id: order.id,
      items: order.items.map((i) => ({ id: i.id, qty: i.qty })),
      customer: { name: order.addr.name ?? "", mobile: order.addr.mobile ?? "", email: order.addr.email ?? "" },
    }),
  });
  const data = (await r.json().catch(() => ({}))) as { payment_session_id?: string; error?: string };
  if (!r.ok || !data.payment_session_id) {
    throw new Error(data.error === "already_paid" ? "This order is already paid." : "Payment could not be started. Please try again.");
  }
  onReady?.();
  const Cashfree = await loadSdk();
  const cf = Cashfree({ mode: "production" });
  await cf.checkout({ paymentSessionId: data.payment_session_id, redirectTarget: "_self" });
}

/** Ask the server whether an order is paid. */
export async function checkPaid(orderId: string): Promise<"paid" | "pending" | "failed" | "unknown"> {
  try {
    const r = await fetch(`/pay/status.php?id=${encodeURIComponent(orderId)}`);
    const d = (await r.json()) as { status?: string };
    const s = d.status;
    return s === "paid" || s === "pending" || s === "failed" ? s : "unknown";
  } catch {
    return "unknown";
  }
}

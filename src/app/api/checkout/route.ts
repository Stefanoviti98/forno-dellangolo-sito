import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { getProduct, SHIPPING_FLAT_RATE_CENTS } from "@/lib/products";

type CheckoutRequestItem = {
  productId: string;
  quantity: number;
};

export async function POST(request: Request) {
  const body = await request.json();
  const items: CheckoutRequestItem[] = body.items ?? [];

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Carrello vuoto" }, { status: 400 });
  }

  // I prezzi vengono sempre ricalcolati qui dal catalogo server-side:
  // non ci si fida mai di un prezzo mandato dal browser.
  const lineItems = items.map((item) => {
    const product = getProduct(item.productId);
    if (!product) {
      throw new Error(`Prodotto sconosciuto: ${item.productId}`);
    }
    const quantity = Math.max(product.minQuantity, Math.floor(item.quantity));
    return {
      price_data: {
        currency: "eur",
        product_data: {
          name: `${product.name} (al kg)`,
          images: [
            `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}${product.image}`,
          ].filter((url) => url.startsWith("http")),
        },
        unit_amount: product.pricePerKgCents,
      },
      quantity,
      adjustable_quantity: {
        enabled: true,
        minimum: product.minQuantity,
      },
    };
  });

  const origin =
    request.headers.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    shipping_address_collection: {
      allowed_countries: ["IT"],
    },
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: {
            amount: SHIPPING_FLAT_RATE_CENTS,
            currency: "eur",
          },
          display_name: "Spedizione a domicilio",
        },
      },
    ],
    success_url: `${origin}/negozio/successo?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/negozio/annullato`,
  });

  return NextResponse.json({ url: session.url });
}

// Catalogo prodotti in vendita online.
// I prezzi sono in centesimi (formato richiesto da Stripe) e si intendono AL KG.
// Ordine minimo: 1 kg, quantità regolabile a incrementi di 1 kg.
//
// Questo file è la fonte di verità dei prezzi: viene letto anche lato server
// nella creazione della sessione di pagamento, così il prezzo pagato è
// sempre quello reale anche se qualcuno manomettesse i dati dal browser.

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  pricePerKgCents: number;
  image: string;
  unit: "kg";
  minQuantity: number;
};

export const products: Product[] = [
  {
    id: "biscotti-regina",
    name: "Biscotti Regina",
    slug: "biscotti-regina",
    description:
      "I classici biscotti siciliani ricoperti di semi di sesamo, friabili e dal gusto autentico.",
    pricePerKgCents: 1200,
    image: "/images/biscotti-regina.jpg",
    unit: "kg",
    minQuantity: 1,
  },
  {
    id: "saraceni",
    name: "Saraceni",
    slug: "saraceni",
    description:
      "Frollini con un cuore di confettura, un morso che unisce croccantezza e dolcezza.",
    pricePerKgCents: 1800,
    image: "/images/saraceni.jpg",
    unit: "kg",
    minQuantity: 1,
  },
  {
    id: "biscotti-umberto",
    name: "Biscotti Umberto",
    slug: "biscotti-umberto",
    description:
      "Biscotti da forno con la tipica rigatura, semplici e genuini, perfetti per la colazione.",
    pricePerKgCents: 1200,
    image: "/images/biscotti-umberto.jpg",
    unit: "kg",
    minQuantity: 1,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

// Costo di spedizione fisso, in centesimi.
// TODO: valore segnaposto — sostituire con la tariffa reale comunicata da Valentina.
export const SHIPPING_FLAT_RATE_CENTS = 990;

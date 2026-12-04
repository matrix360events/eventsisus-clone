// Verified provider listings. The directory opens category by category as
// partners are empanelled; only verified profiles appear here.
export type Provider = {
  id: string;
  name: string;
  category: string;
  cities: string;
  note: string;
  disclosure?: string;
};

export const providers: Provider[] = [
  {
    id: "matrix-events",
    name: "Matrix Events",
    category: "Full-service planning and production",
    cities: "Kolkata base; events across India and abroad",
    note: "Founding planning provider. Corporate events, dealer meets, offsites, incentives, awards and weddings.",
    disclosure: "A separately operated division of Matrix 360 Pvt Ltd, which also operates eventsisus.",
  },
];

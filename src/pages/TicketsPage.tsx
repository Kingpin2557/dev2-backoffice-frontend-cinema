export type Ticket = {
  id: number;
  customerId: number;
  seatId: number;
  showtimeId: number;
  purchaseDate: Date;
  price: number;
  type: "cosy" | "adult" | "child" | "student";
};

function TicketsPage() {
  return <section className="page">asda</section>;
}

export default TicketsPage;

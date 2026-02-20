import { useState } from "react";
import { Event } from "../data/events";

type Props = {
  event: Event;
  onTicketChange?: (count: number) => void;
};

export function TicketCounter({ event, onTicketChange }: Props) {
  const [ticketCount, setTicketCount] = useState(0);

  const handleIncrement = () => {
    if (ticketCount < 4) {
      const newCount = ticketCount + 1;
      setTicketCount(newCount);
      onTicketChange?.(newCount);
    }
  };

  const handleDecrement = () => {
    if (ticketCount > 0) {
      const newCount = ticketCount - 1;
      setTicketCount(newCount);
      onTicketChange?.(newCount);
    }
  };

  const totalPrice = (ticketCount * event.price).toFixed(2);

  return (
    <div>
      <div>
        <strong>Available Tickets:</strong> {event.availableTickets}
      </div>
      <div className="counter-controls">
        <button onClick={handleDecrement} disabled={ticketCount === 0}>
          −
        </button>
        <span className="count">{ticketCount}</span>
        <button
          onClick={handleIncrement}
          disabled={ticketCount >= 4}
        >
          +
        </button>
      </div>
      <div className="selection-summary">
        <strong>Total Price:</strong> ${totalPrice}
      </div>
    </div>
  );
}

import { Event } from "../data/events";
import { TicketCounter } from "./TicketCounter";

function EventCard({ event }: { event: Event }) {
  return (
    <div className="event-card">
      <h2>{event.title}</h2>
      <p className="event-date">{event.date}</p>
      <p className="event-location">{event.location}</p>
      <p className="event-description">{event.description}</p>
      <p className="event-price">{event.price === 0 ? "Free" : `$${event.price}`}</p>
      <div className="ticket-counter">
        <TicketCounter event={event} />
      </div>
    </div>
  );
}

export default EventCard;
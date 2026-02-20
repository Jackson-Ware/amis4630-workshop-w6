import EventCard from "./EventCard";
import { Event } from "../data/events";

interface EventListProps {
  events: Event[];
}

export function EventList({ events }: EventListProps) {
  if (!events || events.length === 0) {
    return <p>No events available.</p>;
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

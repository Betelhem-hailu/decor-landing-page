import { eventTypes } from "./home-data";

function EventGroup() {
  return (
    <div className="event-ticker-group">
      {eventTypes.map((event) => (
        <span key={event}>
          {event}<i aria-hidden="true">✦</i>
        </span>
      ))}
    </div>
  );
}

export default function EventTicker() {
  return (
    <div className="event-ticker" role="group" aria-label="Our event services">
      <div className="event-ticker-track" aria-hidden="true">
        <EventGroup />
        <EventGroup />
        <EventGroup />
      </div>
      <span className="event-ticker-accessible">{eventTypes.join(", ")}</span>
    </div>
  );
}

import { eventTypes } from "./home-data";

export default function EventTicker() {
  return (
    <div className="event-ticker" aria-label="Our event services">{[...eventTypes, ...eventTypes].map((event, index) => <span key={`${event}-${index}`}>{event}<i>✦</i></span>)}</div>
  );
}

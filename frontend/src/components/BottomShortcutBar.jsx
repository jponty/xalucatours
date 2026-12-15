import React from "react";
import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "./TripBottomNav.css";

export default function BottomShortcutBar({
  label, items, active, contactLabel, contactPath, onContact, testId, className = "",
}) {
  return (
    <nav className={`trip-bottom-nav ${className}`} aria-label={label} data-testid={testId}>
      <ul style={{ "--trip-nav-items": items.length + 1 }}>
        {items.map(({ id, icon: Icon, label: text }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              <span>{text}</span>
            </a>
          </li>
        ))}
        <li>
          <Link className="trip-bottom-nav-contact" to={contactPath} onClick={onContact} data-testid={`${testId}-contact`}>
            <MessageCircle size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>{contactLabel}</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

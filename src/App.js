import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const launchDate = new Date("2026-03-01T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = launchDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      {/* Logo */}
      <h1 className="logo">Royal Chai</h1>

      {/* Tagline */}
      <p className="tagline">Brew the Royal Tradition</p>

      {/* Description */}
      <p className="description">
        A premium instant chai tea premix inspired by the timeless
        traditions of royal Indian households. Rich taste, royal aroma,
        effortless brewing.
      </p>

      {/* Launching Soon */}
      <h2 className="launching">Launching Soon</h2>

      {/* Countdown */}
      <div className="countdown">
        <TimeBox label="Days" value={timeLeft.days} />
        <TimeBox label="Hours" value={timeLeft.hours} />
        <TimeBox label="Minutes" value={timeLeft.minutes} />
        <TimeBox label="Seconds" value={timeLeft.seconds} />
      </div>

      {/* Email Signup */}
      <form className="signup" onSubmit={(e) => e.preventDefault()}>
        <input type="email" placeholder="Enter your email" required />
        <button>Notify Me</button>
      </form>

      {/* Social Icons */}
      <div className="socials">
        <i className="fab fa-instagram"></i>
        <i className="fab fa-facebook-f"></i>
        <i className="fab fa-x-twitter"></i>
      </div>
    </div>
  );
}

function TimeBox({ label, value }) {
  return (
    <div className="time-box">
      <span>{value || "00"}</span>
      <small>{label}</small>
    </div>
  );
}

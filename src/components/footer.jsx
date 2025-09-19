import React, { useEffect, useRef, useState } from "react";

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export default function Footer() {
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [messages, setMessages] = useState([]);
  const speed = 20; // pixels per second, slightly slower for readability

  // Fetch news headlines
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${NEWS_API_KEY}`
        );
        const data = await res.json();
        if (data.articles) {
          const headlines = data.articles.map((a) => a.title).filter(Boolean);
          setMessages(headlines);
        }
      } catch (err) {
        console.error("Failed to fetch news:", err);
      }
    };
    fetchNews();
  }, []);

  // Continuous scrolling
  useEffect(() => {
    if (!messages.length) return;

    let animationFrame;
    let lastTime = performance.now();

    const animate = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      setOffset((prev) => {
        if (!containerRef.current) return prev;

        const width = containerRef.current.scrollWidth / 2;
        let next = prev + speed * delta;
        if (next >= width) next -= width;
        return next;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [messages]);

  // Duplicate messages for seamless loop
  const items = [...messages, ...messages];

  return (
    <footer
      className="bg-[#0b1650] text-white border-t-4 border-[#1e2e8a] overflow-hidden relative"
      style={{ height: "15vh" }} // 15% of screen height
    >
      <div
        ref={containerRef}
        className="flex items-center whitespace-nowrap h-full"
        style={{ transform: `translateX(-${offset}px)` }}
      >
        {items.map((msg, idx) => (
          <span key={idx} className="mx-12 text-lg md:text-2xl">
            {msg}
          </span>
        ))}
      </div>
    </footer>
  );
}

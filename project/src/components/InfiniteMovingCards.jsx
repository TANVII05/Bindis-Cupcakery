import React from 'react';

export default function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
}) {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);
  const [start, setStart] = React.useState(false);

  React.useEffect(() => {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current?.appendChild(duplicatedItem);
      });

      // Set animation direction
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "left" ? "forwards" : "reverse"
      );

      // Set animation speed
      const duration =
        speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s";
      containerRef.current.style.setProperty("--animation-duration", duration);

      setStart(true);
    }
  }, [direction, speed]);

  const renderMedia = (item) => {
    if (item.type === 'video') {
      return (
        <video
          src={item.url}
          className="object-cover absolute inset-0 w-full h-full !opacity-100 !transition-none"
          autoPlay
          muted
          loop
          playsInline
        />
      );
    }
    return (
      <img
        src={item.url || item.image}
        alt={item.title}
        className="object-cover absolute inset-0 w-full h-full !opacity-100 !transition-none"
      />
    );
  };

  return (
    <div
      ref={containerRef}
      className="scroller relative z-20 max-w-7xl mx-auto overflow-hidden flex items-center" // Centered alignment
    >
      <ul
        ref={scrollerRef}
        className={`flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap items-center justify-center ${
          start ? "animate-scroll" : ""
        } ${pauseOnHover ? "hover:[animation-play-state:paused]" : ""}`}
      >
        {items.map((item, idx) => (
          <li
            key={idx}
            className="w-[350px] max-w-full relative rounded-2xl flex-shrink-0 px-4"
          >
            <div className="bg-white rounded-xl overflow-hidden shadow-lg">
              <div className="relative h-64">
                {renderMedia(item)}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-tertiary mb-4 line-clamp-2">{item.description}</p>
                <button 
                  onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-secondary hover:text-accent transition-colors cursor-pointer"
                >
                  Read More →
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
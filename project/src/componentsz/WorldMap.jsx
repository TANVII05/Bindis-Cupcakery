import React from "react";

const locations = [
  { name: "Surat, India", top: "55%", left: "57.5%", image: "public/images and videos/Location Icon Clipart Hd PNG, Vector Location Icon, Location Icons, Location Clipart, Location PNG Image For Free Download.jpeg" },
];

const StaticWorldMap = () => {
  return (
    <div className="relative w-full flex justify-center items-center py-10">
      {/* World Map Image */}
      <div className="w-full flex justify-center">
        <img src="public\images and videos\world map image.jpg" alt="World Map" className="max-w-[10000px] w-[100000px] h-[1000px] rounded-lg shadow-lg" />
      </div>

      {/* Location Markers (Using Small Images) */}
      {locations.map((loc, index) => (
        <img
          key={index}
          src={loc.image}
          alt={loc.name}
          className="absolute w-6 h-6"
          title={loc.name} // Tooltip on hover
          style={{
            top: loc.top,
            left: loc.left,
            transform: "translate(-50%, -50%)", // Center the marker
          }}
        />
      ))}
    </div>
  );
};

export default StaticWorldMap;
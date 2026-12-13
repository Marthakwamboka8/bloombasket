import React from "react";

// Ten flower avatars: [background, petals, centre, number of petals]
const LOOKS = [
  ["#ffd1dc","#ff4f81","#ffd54f",5],["#e1d5ff","#7e57c2","#fff176",6],["#fff3c4","#ff9800","#6d4c41",12],
  ["#d0f0e0","#ffffff","#ffb300",8],["#cfe8ff","#1e88e5","#ffffff",5],["#ffe0cc","#e53935","#5d1010",7],
  ["#f3f3f3","#ec407a","#8e24aa",9],["#dcedc8","#ab47bc","#ffeb3b",4],["#263238","#ff80ab","#ffffff",6],
  ["#fce4ec","#26a69a","#fdd835",10],
];

export const AVATAR_COUNT = LOOKS.length;

const Avatar = ({ id = 0, size = 40 }) => {
  const [bg, petal, centre, n] = LOOKS[id] || LOOKS[0];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`Flower avatar ${id + 1}`}>
      <circle cx="50" cy="50" r="50" fill={bg} />
      {Array.from({ length: n }, (_, i) => (
        <ellipse key={i} cx="50" cy="28" rx={Math.min(14, 60 / n)} ry="20" fill={petal} transform={`rotate(${(360 / n) * i} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="12" fill={centre} />
    </svg>
  );
};

export default Avatar;

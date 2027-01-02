// Picks the slide-in side for items in a grid: first column from the left, last from the right, others from the bottom.
export const dirFor = (i, n = 3) => (i % n === 0 ? "left" : i % n === n - 1 ? "right" : "up");

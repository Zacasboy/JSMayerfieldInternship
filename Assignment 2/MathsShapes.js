// a. Diagonal of a square where each side is 9
let side = 9;
let diagonal = side * Math.sqrt(2);
console.log("Diagonal of the square: " + diagonal);

// b. Area of a triangle with sides 5, 6, and 7 (Heron's formula)
let a = 5;
let b = 6;
let c = 7;
let s = (a + b + c) / 2;
let triangleArea = Math.sqrt(s * (s - a) * (s - b) * (s - c));
console.log("Area of the triangle: " + triangleArea);

// c. Circumference and surface area of a circle with radius 4
let radius = 4;
let circumference = 2 * Math.PI * radius;
let surfaceArea = Math.PI * radius * radius;
console.log("Circumference of the circle: " + circumference);
console.log("Surface area of the circle: " + surfaceArea);

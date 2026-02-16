function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  background(245); // Light grey background

  const u = min(width, height); // Unit for scaling
  const cx = width / 2;
  const cy = height / 2;

  const shapeDimension = u * 0.05; // Define a single dimension for base shapes

  // Face planes and general structure
  // Main face shape (asymmetrical quad for cubist feel)
  fill(230); // Skin tone
  // Make face smaller


  // Forehead / Hair (now long and cubist-inspired)
  fill(70); // Darker color for hair/shadow
  rectMode(CORNER);
  // Main hair mass
  square(cx - shapeDimension * 2.5, cy - shapeDimension * 3, shapeDimension * 5);
  // Additional hair strands/planes
  ellipse(cx - shapeDimension * 3, cy + shapeDimension * 1, shapeDimension * 2, shapeDimension * 4);
  ellipse(cx + shapeDimension * 2, cy + shapeDimension * 0.5, shapeDimension * 1.5, shapeDimension * 3);
  square(cx - shapeDimension * 1.8, cy + shapeDimension * 2, shapeDimension * 2.5);
  square(cx + shapeDimension * 0.5, cy + shapeDimension * 2.5, shapeDimension * 2);

  // Neck - more angular
  fill(220); // Lighter skin tone for neck
  ellipse(cx, cy + shapeDimension * 2.8, shapeDimension * 0.8, shapeDimension * 1.5); // Simple neck as an ellipse, adjusted position/size

  // Eyes - Asymmetrical and almond-shaped using ellipses
  fill(255); // White of the eye
  // Make eyes bigger
  ellipse(cx - shapeDimension * 0.8, cy - shapeDimension * 1.2, shapeDimension * 1.2, shapeDimension * 0.8); // Left eye, increased size
  ellipse(cx + shapeDimension * 1.3, cy - shapeDimension * 1, shapeDimension * 1.3, shapeDimension * 0.9); // Right eye (offset and slightly larger), increased size

  // Pupils
  fill(30); // Pupil color
  circle(cx - shapeDimension * 0.8 - shapeDimension * 0.1, cy - shapeDimension * 1.2, shapeDimension * 0.6); // Left pupil (offset slightly), increased size
  circle(cx + shapeDimension * 1.3 + shapeDimension * 0.15, cy - shapeDimension * 1, shapeDimension * 0.7); // Right pupil (offset and larger), increased size

  // Eyebrows - simple lines/rectangles
  fill(70);
  ellipse(cx - shapeDimension * 1.2, cy - shapeDimension * 1.8, shapeDimension * 0.5, shapeDimension * 0.2); // Left eyebrow, half its size
  ellipse(cx + shapeDimension * 1, cy - shapeDimension * 1.5, shapeDimension * 1.2, shapeDimension * 0.25); // Right eyebrow

  // Eyelashes (adjusted for length and position)
  fill(30); // Eyelash color
  // Left eye eyelashes
  ellipse(cx - shapeDimension * 0.8 - shapeDimension * 0.5, cy - shapeDimension * 1.2 - shapeDimension * 0.4, shapeDimension * 0.1, shapeDimension * 0.5); // Longer, higher
  ellipse(cx - shapeDimension * 0.8 - shapeDimension * 0.3, cy - shapeDimension * 1.2 - shapeDimension * 0.45, shapeDimension * 0.1, shapeDimension * 0.5); // Longer, higher
  ellipse(cx - shapeDimension * 0.8 - shapeDimension * 0.1, cy - shapeDimension * 1.2 - shapeDimension * 0.4, shapeDimension * 0.1, shapeDimension * 0.5); // Longer, higher
  // Right eye eyelashes
  ellipse(cx + shapeDimension * 1.3 - shapeDimension * 0.5, cy - shapeDimension * 1 - shapeDimension * 0.4, shapeDimension * 0.1, shapeDimension * 0.5); // Longer, higher
  ellipse(cx + shapeDimension * 1.3 - shapeDimension * 0.3, cy - shapeDimension * 1 - shapeDimension * 0.45, shapeDimension * 0.1, shapeDimension * 0.5); // Longer, higher
  ellipse(cx + shapeDimension * 1.3 - shapeDimension * 0.1, cy - shapeDimension * 1 - shapeDimension * 0.4, shapeDimension * 0.1, shapeDimension * 0.5); // Longer, higher


  // Nose - angular triangles
  fill(210); // Nose color
  triangle(
    cx - shapeDimension * 0.5, cy - shapeDimension * 0.3,
    cx + shapeDimension * 0.5, cy - shapeDimension * 0.3,
    cx, cy + shapeDimension * 0.3
  );
  // Another plane for nose
  triangle(
    cx + shapeDimension * 0.5, cy - shapeDimension * 0.3,
    cx + shapeDimension * 1.2, cy + shapeDimension * 0.1,
    cx, cy + shapeDimension * 0.3
  );

  // Mouth - bigger and more feminine
  fill(160); // Lip color
  arc(cx, cy + shapeDimension * 0.8, shapeDimension * 1.8, shapeDimension * 0.5, 0, PI); // Upper lip curve, moved up
  ellipse(cx, cy + shapeDimension * 1.1, shapeDimension * 1.8, shapeDimension * 0.4); // Lower lip as an ellipse, moved up

  // Cheeks / Jawline - additional angular planes
  fill(235); // Slightly lighter skin tone for highlights
  triangle(
    cx - shapeDimension * 1.5, cy + shapeDimension * 0.5,
    cx - shapeDimension * 0.8, cy + shapeDimension * 1.8,
    cx - shapeDimension * 1.5, cy + shapeDimension * 1.8
  );
  triangle(
    cx + shapeDimension * 0.9, cy + shapeDimension * 1, // Adjusted x-coordinate for narrower effect
    cx + shapeDimension * 1.3, cy + shapeDimension * 1, // Adjusted x-coordinate for narrower effect
    cx + shapeDimension * 0.9, cy + shapeDimension * 2.5 // Adjusted x-coordinate for narrower effect
  );
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
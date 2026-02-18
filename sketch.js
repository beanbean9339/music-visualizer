let song;

function preload() {
  song = loadSound("music.mp3");
}

function setup() {
  createCanvas(800, 400);
  background(20);
  textAlign(CENTER, CENTER);
  fill(255);
  text("Click to Play", width / 2, height / 2);
}

function draw() {}

function mousePressed() {
  if (song.isPlaying()) {
    song.pause();
  } else {
    song.play();
  }
}

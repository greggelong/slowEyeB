let video;
let constraints = {
  audio: false,
  video: {
    facingMode: {
      exact: "environment",
    },
  },
  // video: {
  // facingMode: "user"
  // }
};

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(15); // make the delay
  video = createCapture(VIDEO, constraints);
  video.size(320, 240); // make smaller to speed up

  video.hide();
}

function draw() {
  tint(255, 7);
  image(video, 0, 0, width, height);
}

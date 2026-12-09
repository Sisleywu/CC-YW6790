let model;
let mCamera;
let mResults = [];

let modelUrl = "https://teachablemachine.withgoogle.com/models/mMPhz5VyL/";

function preload() {
    model = ml5.imageClassifier(modelUrl + "model.json");
    mCamera = createCapture(VIDEO, { flipped: true });
    mCamera.hide();
}

function doneDetecting(results) {
    mResults = results;
    model.classify(mCamera, doneDetecting);
}

function setup() {
    createCanvas(windowWidth, windowHeight);

    mCamera.hide();
    model.classify(mCamera, doneDetecting);
    angleMode(DEGREES);
}

function draw() {
    background(0);
    image(mCamera, 30, 30, 200, 150);
    
    push();
    translate(width / 2, height / 2);

    if (mResults.length > 0) {
        if (mResults[0].label === "Pen") {
        drawPenFlower();
        } else if (mResults[0].label === "Bottle") {
        drawBottleFlower();
        } else if (mResults[0].label === "Paper") {
        drawPaperFlower();
        }
    }
    pop();
}

//pen flower
function drawPenFlower() {
    // Body of the petal
    noStroke()
    for (let i = 0; i < 16; i++) {
        push();
        rotate(i * 360 / 16);
            // Alternate petal colors
            if (i % 2 === 1) {
                fill("#223127");
            } else if (i % 4 === 0) {
                fill("#CE5374");
            } else {
                fill("#9C0D38");
            }
        ellipse(0, -100, 44, 200);
        pop();
    }
    // Flower center
    noStroke();
    fill("#DBBBF5");
    ellipse(0, 0, 44, 44);
}

// bottle flower
function drawBottleFlower() {
    noStroke();
    for (let i = 0; i < 10; i++) {
        push();
        rotate(i * 360 / 6);

        fill("#DDF0FF");
        ellipse(0, -100, 145, 200);

        pop();
    }
    for (let i = 0; i < 6; i++) {
        push();
        rotate(i * 360 / 6 + 30);

        fill("#DBBBF5");
        ellipse(0, -60, 36, 120);

        pop();
    }
    // Flower center
    noStroke();
    fill("#CE5374");
    ellipse(0, 0, 52, 52);
}


// paper flower
function drawPaperFlower() {
    noStroke();
    for (let i = 0; i < 8; i++) {
        push();
        rotate(i * 360 / 8);

        fill("#DBBBF5");
        triangle(0, 0, -52, -126, 0, -200);
        fill("#CE5374");
        triangle(0, 0, 52, -126, 0, -200);

        pop();
    }

    // Flower center
    noStroke();
    fill("#9C0D38");
    ellipse(0, 0, 52, 52);
}
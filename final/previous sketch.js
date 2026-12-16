
let plants = [];

// Temporary data for the prototype
let statuses = [
    "LC", "NT", "VU", "EN", "CR", "EW", "EX",
    "LC", "VU", "EN", "CR", "EW", "EX",
    "NT", "VU", "EN", "CR", "LC"
];

let colors = [
    "#9C0D38",
    "#CE5374",
    "#DBBBF5",
    "#DDF0FF"
];

function setup() {
    createCanvas(windowWidth, windowHeight);
    angleMode(DEGREES);

    // Create plants
    for (let i = 0; i < statuses.length; i++) {

        let x = map(i, 0, statuses.length - 1, 50, width - 50);
        let y = height - random(40, 100);

        plants.push(new Plant(x, y, statuses[i]));
    }
}

function draw() {
    background(0);

    // Display all plants
    for (let i = 0; i < plants.length; i++) {
        plants[i].display();
    }
}


class Plant {

    constructor(x, y, status) {
        this.x = x;
        this.y = y;
        this.status = status;

        this.stemHeight = random(100, 320);
        this.flowerSize = random(30, 65);
        this.petals = floor(random(3, 9));
        this.flowerColor = random(colors);

        this.particles = [];
        this.totalParticles = 500;

        // Conservation status determines particle density
        if (status === "LC") {
            this.density = 1;
        } else if (status === "NT") {
            this.density = 0.8;
        } else if (status === "VU") {
            this.density = 0.6;
        } else if (status === "EN") {
            this.density = 0.4;
        } else if (status === "CR") {
            this.density = 0.15;
        } else if (status === "EW") {
            this.density = 0.05;
        } else if (status === "EX") {
            this.density = 0;
        }

        this.currentDensity = this.density;

        // Generate flower particles
        for (let i = 0; i < this.totalParticles; i++) {

            let angle = random(360);

            let radius =
                this.flowerSize *
                abs(cos(angle * this.petals / 2));

            let r = random(radius);

            let px = cos(angle) * r;
            let py = sin(angle) * r;

            this.particles.push({
                x: px,
                y: py,
                size: random(1, 3)
            });
        }
    }


    display() {

        // Gentle movement
        let sway = sin(frameCount * 0.8 + this.x) * 5;

        let flowerX = this.x + sway;
        let flowerY = this.y - this.stemHeight;

        // Distance between mouse and flower
        let d = dist(mouseX, mouseY, flowerX, flowerY);

        // Restore the flower when mouse is nearby
        if (d < 120) {
            this.currentDensity += 0.015;
        } else {
            this.currentDensity -= 0.008;
        }

        this.currentDensity = constrain(
            this.currentDensity,
            this.density,
            1
        );

        // Extinct plants leave no visible particles
        // unless the viewer approaches
        if (this.currentDensity <= 0) {
            return;
        }

        this.drawStem(sway);
        this.drawLeaves();

        push();
        translate(flowerX, flowerY);

        noStroke();
        fill(this.flowerColor);

        // Number of visible particles
        let visibleParticles = floor(
            this.totalParticles * this.currentDensity
        );

        for (let i = 0; i < visibleParticles; i++) {

            let p = this.particles[i];

            let movement = sin(frameCount + i) * 1.5;

            ellipse(
                p.x + movement,
                p.y,
                p.size
            );
        }

        pop();
    }


    // Draw stem using particles
    drawStem(sway) {

        noStroke();
        fill("#223127");

        for (let i = 0; i < 100; i++) {

            let y = map(
                i, 0, 99,
                this.y,
                this.y - this.stemHeight
            );

            let x = this.x + map(i, 0, 99, 0, sway);

            ellipse(x, y, 3);
        }
    }


    // Draw leaves
    drawLeaves() {

        push();

        translate(
            this.x,
            this.y - this.stemHeight * 0.35
        );

        noStroke();
        fill("#223127");

        push();
        rotate(-45);
        ellipse(-12, -15, 14, 45);
        pop();

        push();
        translate(0, -30);
        rotate(45);
        ellipse(12, -15, 14, 45);
        pop();

        pop();
    }
}

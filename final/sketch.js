let plantData; // Variable to store CSV data of plants.

let particles = []; // Array to store all the particles in the visualization.

// Variables to store plant attributes according to the CSV file columns.
let plantName;
let plantColor;
let plantStatus;
let plantPopulation;
let plantTrend;

//Set the viusalization completeness of plants
let completeness = 1; 


// Preload function to load the CSV file before the sketch starts.
function preload() {
  plantData = loadTable("plants.csv", "csv", "header");
}

// Function to read plant data from the CSV file and determine the completeness of the visualization based on conservation status.
// I created a function for this because then I can easily call it again, not need to repeat in setup. 
function readPlantData(row) {

    //read the plant attributes from the CSV file and store them in variables
    plantName = plantData.getString(row, "name");
    plantColor = plantData.getString(row, "color");
    plantStatus = plantData.getString(row, "status");
    plantPopulation = plantData.getString(row, "population"); //I used this instead of getNum because many plant's population is unknown
    plantTrend = plantData.getString(row, "trend");

    // Set the default completeness to 1 (100% complete)
    completeness = 1;

    //Determine the completeness of the visualization based on conservation status
    if (plantStatus === "Endangered") {
        completeness = 0.75; // 75% complete for endangered plants
    } else if (plantStatus === "Regionally Extinct") {
        completeness = 0.55; // 55% complete for regionally extinct plants
    } else if (plantStatus === "Extinct in Wild") {
        completeness = 0.35; // 35% complete for extinct in wild plants
    }
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    background(0);

    //check if the CSV data is loaded successfully
    console.log(plantData.getRowCount() + " rows loaded.");
    console.log(plantData.getColumnCount() + " columns loaded.");
    // Log the name of the first plant in the CSV file to the console, row index starts at 0.
    console.log(plantData.getString(0,"name"));

    // I want the audiences to "go" into the garden like one of the very first artwork example we say in class
    // So I made the plants clustered together, dividing them into three groups of background, foreground, and middleground. 
    // Variables for plant position and particle index
    let x;
    let y;
    let start;

    //Adjust the gardon size according to window size
    let gardenScale = width / 1500;
    if (height / 850 < gardenScale) {
        gardenScale = height / 850;
    }

    // I didn't go in order of the rows in the CSV, because I want to place the plants in different positions to create a sense of depth
    // ----------Background plants --------------
    // dragon tree
    readPlantData(4);
        x = width * 0.48;
        y = height * 0.43;
        start = particles.length;
    createDracaenadraco(x, y);
    resizePlant(start, x, y, 1.1 * gardenScale);

    //Pritchardia pacifica
    readPlantData(3);
        x = width * 0.68;
        y = height * 0.43
        start = particles.length;
    createPritchardiapacifica(x, y);
    resizePlant(start, x, y, 0.75 * gardenScale);

    //Brugmansia versicolor
    readPlantData(2);
        x = width * 0.34;
        y = height * 0.,12;
        start = particles.length;
    createBrugmansiaversicolor(x, y);
    resizePlant(start, x, y, 0.8 * gardenScale);


    // -----------Middleground Plants ------------
    //Allium jubatum
    readPlantData(1);
        x = width * 0.43;
        y = height * 0.63;
        start = particles.length;
    createAlliumjubatum(x, y);
    resizePlant(start, x, y, 0.75 * gardenScale);

    //Narcissus nevadensis
    readPlantData(8);
        x = width * 0.28;
        y = height * 0.58;
        start = particles.length;
    createNarcissusnevadensis(x, y);
    resizePlant(start, x, y, 0.85 * gardenScale);

    //Campanula vidalii
    readPlantData(5);
        x = width * 0.7;
        y = height * 0.59;
        start = particles.length;
    createCampanulavidalii(x, y);
    resizePlant(start, x, y, 1 * gardenScale);

    //Campanula bohemica
    readPlantData(0);
        x = width * 0.55;
        y = height * 0.62;
        start = particles.length;
    createCampanulabohemica(x, y);
    resizePlant(start, x, y, 0.82 * gardenScale);


    // -----------Foreground Plants ------------
    //Blue Star
    readPlantData(7);
        x = width * 0.37;
        y = height * 0.69;
        start = particles.length;
    createAmsoniaorientalis(x, y);
    resizePlant(start, x, y, 1.1 * gardenScale); 

    //Lithops francisci
    readPlantData(9);
        x = width * 0.46;
        y = height * 0.85;
    createLithopsfrancisci(x, y);
    resizePlant(start, x, y, 0.95 * gardenScale); 

    //Mesembryanthemum namibense
    readPlantData(10);
        x = width * 0.55;
        y = height * 0.80;
    createMesembryanthemumnamibense(x, y);
    resizePlant(start, x, y, 1.35 * gardenScale); 

    //Aster pyrenaeus
    readPlantData(6)
        x = width * 0.64;
        y = height * 0.72;
    createAsterpyrenaeus(x, y);
    resizePlant(start, x, y, 0.86 * gardenScale); 
    
}


// Particle class that define the properties and behaviors of each particle in the visualization.
class Particle {
    constructor(x, y, particleColor) {
        // Initialize particle properties
        this.homeX = x; // Home position X
        this.homeY = y; // Home position Y

        this.x = x; // Current position X
        this.y = y; // Current position Y

        this.size = random(1, 2.5); // Size of the particle
        this.color = color(particleColor); // Color of the particle
        this.alpha = random(100, 255); // Alpha value for transparency
        this.offset = random(1000); // Offset for particle movement

    }

    //update the particle position 
     update() {
        this.x = this.homeX + sin(frameCount * 0.02 + this.offset) * 1.5; // Update X position with noise
        this.y = this.homeY + cos(frameCount * 0.02 + this.offset) * 1.5; // Update Y position with noise
    }
         
    //display the particle on the canvas
    display() {
        noStroke();
        fill(red(this.color), green(this.color), blue(this.color), this.alpha); // Set fill color with alpha
        circle(this.x, this.y, this.size); // Draw the particle
    }
    
}
// I decided to make the plants clustered together, more like a small garden
// changing it's size would make them feel more harmonious
// Function to change the size of an individual plant
function resizePlant(start, x, y, s) {

    // Only resize the particles of the current plant
    for (let i = start; i < particles.length; i++) {

        // Change the particle positions relative to the plant center
        particles[i].homeX = x + (particles[i].homeX - x) * s;
        particles[i].homeY = y + (particles[i].homeY - y) * s;

        // Update the current positions
        particles[i].x = particles[i].homeX;
        particles[i].y = particles[i].homeY;
    }
}

//--------------------------Shape Functions--------------------------//

// Function to create a stem using particles
function createStem(x, y) {
    //Generate particles along a stem
    for (let i = 0; i < 400; i++) {
        // Use bezierPoint to create a curved stem shape
        let t = random(0, 1);
        let px = bezierPoint(x, x - 20, x + 20, x, t);
        let py = bezierPoint(y + 200, y + 100, y - 50, y - 150, t);

        // Add some randomness to the particle position to create a more natural look
        px += random(-2, 2); 
        py += random(-2, 2); 

        if (random(1) < completeness) {// Only create particles based on the completeness value
            particles.push(new Particle(px, py, "#83AE91"));
        }
    }

}

// Function to create a branch using particles
function createBranch(x1, y1, x2, y2){

    for (let i = 0; i < 150; i++) {
        let t = random(0, 1);

        let px = bezierPoint(x1, x1, x2, x2, t);
        let py = bezierPoint(y1, y1 - 40, y2 - 20, y2, t);

        px += random(-1, 1); // Add some randomness to the particle position
        py += random(-1, 1); // Add some randomness to the particle position

        if (random(1) < completeness) {// Only create particles based on the completeness value
            particles.push(new Particle(px, py, "#84ae83"));
        }
    }
}

// Function to create a leaf using particles
// I add the leafColor because I used this function for leafs of different plant, but I want them to have different color
// So I can change the color in functions that are based on this function, then plants will have different color
function createLeaf(x, y, leafLength, leafWidth, angle, leafColor = "#83AE91") {
    for (let i = 0; i < 300; i++) {
        let t = random(0, 1);

        // Calculate the width of the leaf at the given t value
        let w = sin(t * PI) * leafWidth;
        let px = random(-w, w);
        let py = -t * leafLength; // Move the leaf upwards

        //Rotate
        let finalX = x + (px * cos(angle) - py * sin(angle));
        let finalY = y + (px * sin(angle) + py * cos(angle));

        //generate particles for the leaf based on the completeness value of conservation status
        if (random(1) < completeness) {
            particles.push(new Particle(finalX, finalY, leafColor));
        }
    }
}

// Function to create a bell flower using particles
// I categorized the plants according to their shapes, which makes it easier to create different plants using similar functions.
function createBellFlower(x, y, s, angle) {

    for (let i = 0; i < 600; i++) {
        let t = random(0, 1);
        let a = random(TWO_PI);
        let r = 4 + 18 * sin(t * PI * 0.8) + 10 * t;

        let px = cos(a) * r;
        let py = t * 80;

        py += cos(a * 5) * 6 * t * t * t;
        let finalX = x + (px * cos(angle) - py * sin(angle)) * s;
        let finalY = y + (px * sin(angle) + py * cos(angle)) * s;

        if (random(1) < completeness) {
            particles.push(new Particle(finalX, finalY, plantColor));
        }
    }

}

//Functionfor all flowers that have a sphere shape made of smaller flowers
function createSphereFlower(x, y, radius) {

    //Create small flower inside the sphere
    for (let i = 0; i < 180; i++) {

        //direction and length for each small flower
        let a = random(TWO_PI);
        let r = random(radius * 0.25, radius);

        //calculate the position of each small flower
        let flowerX = x + cos(a) * r;
        let flowerY = y + sin(a) * r;

        //create small stems from center
        for (let j = 0; j < 25; j++) {

            let t = random(0, 1);
            let px = cos(a) * r * t;
            let py = sin(a) * r * t;

            if (random(1) < completeness) {
                particles.push(new Particle(x +px, y + py, "#90b263"));
            }
        }

        //create small flowers on the end of each stem
        for (let j = 0; j < 40; j++) {
            let angle = random(TWO_PI);
            let distance = random(0, 1);

            //create the flower shape
            let px = cos(angle) * distance * 8;
            let py = sin(angle) * distance * 3;

            //rotate the flowers to face outwards
            let finalX = flowerX + (px * cos(a) - py * sin(a));
            let finalY = flowerY + (px * sin(a) + py * cos(a));

            //particle completeness based on conservation status 
            if (random(1) < completeness) {
                particles.push(new Particle(finalX, finalY, plantColor));
            }
        }

    }
}

// Function to create a trumpet flower using particles
function createTrumpetFlower(x, y, s, angle) {

    for (let i = 0; i < 1500; i++) {
        //random position along the length of the flower
        let t = random(0, 1);
        let a = random(TWO_PI);

        //gradually increase the width of the flower towards the bottom
        let r = 5 + 8 * t + 35 * t * t * t;

        //position of particles
        let px = cos(a) * r;
        let py = t * 140;

        //create a five point edge at the end of the flower
        py += cos(a * 5) * 12 * t * t * t;

        //rotate and scale the flower
        let finalX = x + (px * cos(angle) - py * sin(angle) * s);
        let finalY = y + (px * sin(angle) + py * cos(angle) * s);

        if (random(1) < completeness) {
            particles.push(new Particle(finalX, finalY, plantColor));
        }
    }
}

//Function for leaf clusters on the tree growing from one point
//Usinf the createLeaf function
function createLeafCluster(x, y, leafLength, leafWidth){
    //arrange leafs in different directions
    for (let a = -1.4; a <= 1.4; a += 0.12) {
        let len = random(leafLength * 0.6, leafLength);
        createLeaf(x, y, len, leafWidth, a);
    }
}

//Function for tree branches, a thick one for the dragon tree
function createTreeBranch(x1, y1, x2, y2, branchWidth){
    for (let i = 0; i < 500; i++) {

        let t = random(0, 1);

        //a curved branch extending outwards
        let px = bezierPoint(x1, x1, x2, x2, t);
        let py = bezierPoint(y1, y1 - 40, y2 + 20, y2, t);

        //make the branch thinner as it goes up
        let w = branchWidth * (1 - t * 0.8);

        px += random(-w, w);
        py += random(-w, w);

        if (random(1) < completeness) {
            particles.push(new Particle(px, py, "#95836D"));
        }
    }
}

//Function just for the long and narrow leafs on the dragon tree
//I tried to used other functions luke fanleaf or daisyflower for this, but it doesn't look good so I created on just for it
function createDragontreeLeaf(x, y, leafLength) {

    //each leaf cluster
    for (let i = 0; i < 35; i++) {
        //leaf spreads upwards and outwards
        let a = random(PI, TWO_PI);
        let len = random(leafLength * 0.6, leafLength);

        //create particles along the leaf
        for (let j = 0; j < 25; j++) {
            let t = random(0, 1);

            let px = x + cos(a) * len * t;
            let py = y + sin(a) * len * t;

            px += random(-1, 1);
            py += random(-1, 1);

            if (random(1) < completeness) {
                particles.push(new Particle(px, py, "#455237"));
            }
        }
    }

}

// Function for the fan leaf on the Pritchardia pacifica
function createFanLeaf(x, y, leafLength, angle){

    //arrange narrow leafs to form a fan shape
    for (let a = -1.3; a <= 1.3; a += 0.15 ){
        createLeaf(x, y, leafLength, 7, angle + a, plantColor);
    }
}

//For this shape, I used polar coordinates and nested loops, because daisy shapes have petals that arranges from center
function createDaisyFlower(x, y, petalLength, petalWidth, petalCount){

    //arrange petals around the center
    for (let i = 0; i < petalCount; i++){
        let angle = i * TWO_PI / petalCount;

        for (let j = 0; j < 100; j++){
            let t = random(0, 1);
            let w = sin(t * PI) * petalWidth;

            let px = 8 + t * petalLength;
            let py = random(-w, w); 

            //rotate all the petals around the center
            let finalX = x + px * cos(angle) - py * sin(angle);
            let finalY = y + px * sin(angle) + py * cos(angle)

            if (random(1) < completeness){
                particles.push(new Particle(finalX, finalY, plantColor));
            }
        } 
    }

    //center of the flower
    for (let i = 0; i < 200; i++){
        let a = random(TWO_PI);
        let r = random(0, 10);

        let px = x + cos(a) * r;
        let py = y + sin(a) * r;

        if (random(1) < completeness){
            particles.push(new Particle(px, py, "#D9BC65"));
        }

    }

}

//I wanted to create a Narcissus shape
//So I combined the trumpet shape and the polar shape(daisy flower) together to mimic a narcissus
function createNarcissusFlower(x, y) {

    //create six petals around the center
    createDaisyFlower(x, y, 40, 12, 6);

    //Use the trumpet shape as the center
    createTrumpetFlower(x, y, 0.35, -0.7);
}

//This function is made for the lithop
//It has two stone like succulent leaf on its bottom so I created this for the round shaped leafs
function createSucculentLeaf(x, y, leafWidth, leafHeight) {
    for (let i = 0; i < 1200; i++) {
        let a = random(TWO_PI);
        let r = random(0, 1);

        //create an oval shape
        let px = x + cos(a) * r * leafWidth;
        let py = y + sin(a) * r * leafHeight;

        if (random(1) < completeness) {
            particles.push(new Particle(px, py, "#83A69C"));
        }
    }
}



//------------------------Each Specific Plant Functions-------------------------//

// Function to create the entire Campanula bohemica
function createCampanulabohemica(x, y) {
    // Create the stem
    createStem(x, y);

    // Create leaves at different positions along the stem
    createLeaf(x, y + 170, 85, 7, -0.8);
    createLeaf(x, y + 130, 75, 6, 0.9);
    createLeaf(x, y + 85, 60, 5, -0.9);
    createLeaf(x, y + 40, 50, 4, 0.8);

    // Create branches at different positions along the stem
    createBranch(x, y - 65, x - 60, y - 100);
    createBranch(x, y - 15, x + 60, y - 50);
    createBranch(x, y + 55, x - 45, y + 20);

    // Create bell flowers at the end of each branch
    createBellFlower(x, y - 150, 1, 0);
    createBellFlower(x - 60, y - 100, 0.9, 0.4);
    createBellFlower(x + 60, y - 50, 0.9, -0.4);
    createBellFlower(x - 45, y + 20, 0.7, 0.3);
}

//Allium jubatum
function createAlliumjubatum(x, y) {
    createStem(x, y);

    //spherical flower head
    createSphereFlower(x, y - 180, 110);

    //create long and narrow leaves
    createLeaf(x, y + 180, 130, 5, -0.5);
    createLeaf(x, y + 160, 150, 6, 0.6);
    createLeaf(x, y + 120, 100, 4, -0.4);
}

//Brugmansia versicolor
function createBrugmansiaversicolor(x, y){
    //create branches to hang the flowers, extending from outside of the canvas
    createBranch(x - 100, -50, x - 100, y);
    createBranch(x, -80, x, y + 20);
    createBranch(x + 100, -60, x + 100, y - 10);

    //create trumpet flowers with different sizes and angles
    createTrumpetFlower(x - 100, y, 1.2, 0.2);
    createTrumpetFlower(x, y + 20, 1.4, -0.1);
    createTrumpetFlower(x + 100, y - 10, 1.2, 0.2);
    createTrumpetFlower(x + 170, y + 10, 0.9, -0.3);

    //a smaller branch hanging from lower to look natural
    createBranch(x - 150, -30, x - 150, y + 180);
    createTrumpetFlower(x - 150, y + 180, 0.7, 0.15);
}

//Pritchardia pacifica
function createPritchardiapacifica(x, y) {

    createStem(x, y);

    //branches for different fan leafs
    createBranch(x, y + 100, x - 100, y - 20);
    createBranch(x, y, x - 120, y - 150);
    createBranch(x, y - 100, x - 30, y - 220);
    createBranch(x, y - 50, x + 80, y - 140);

    //create large fan leafs
    createFanLeaf(x - 100, y - 20, 150, -1.1);
    createFanLeaf(x - 120, y - 150, 160, -0.9);
    createFanLeaf(x - 30, y - 220, 180, 0);
    createFanLeaf(x + 80, y - 140, 140, 0.9);
}

//Dragon Tree
function createDracaenadraco(x, y) {

    //create a thick tree trunk
    for (let i = 0; i < 2200; i++){
        let t = random(0, 1);

        let w = 23 - t * 9;

        let px = x + random(-w, w);
        let py = y + 230 - t * 270;

        if (random(1) < completeness){
            particles.push(new Particle(px, py, "#514537"));
        }
    }

    // this one have a different branching pattern with others, so the createTreeBranch was for this
    //branches spreading out
    for (let i = 0; i < 13; i++) {
        let branchX = x - 240 + i * 40;
        // Make the middle of the canopy higher
        let branchY = y - 100 - sin(i / 12 * PI) * 45;

        createTreeBranch(x, y - 40, branchX, branchY, 10);

        //smaller branches along the canopy
        for (let j = -1; j <= 1; j++) {
            let endX = branchX + j * 22;
            let endY = branchY - random(25, 45);

            createTreeBranch(branchX, branchY + 15, endX, endY, 4);

            //leaf clusters
            createDragontreeLeaf(endX, endY, 40);
        }
    }

    //more leaf clusters on top 
    for (let i = 0; i < 25; i++) {

        let a = random(PI, TWO_PI);
        let r = random(0.2, 1);

        let px = x + cos(a) * r * 230;
        let py = y - 135 + sin(a) * r * 100;

        createDragontreeLeaf(px, py, random(30, 45));
    }
}

//Campanula vidalii
function createCampanulavidalii(x, y) {
    createStem(x, y);

    //branches
    createBranch(x, y - 100, x - 65, y - 150);
    createBranch(x, y - 50, x + 50, y - 100);
    createBranch(x, y + 20, x - 70, y - 20);
    createBranch(x, y + 80, x + 40, y + 40);

    //pink bell shape flowers
    createBellFlower(x - 65, y - 150, 0.65, 0.3);
    createBellFlower(x + 50, y - 100, 0.7, -0.3);
    createBellFlower(x - 70, y - 20, 0.8, 0.4);
    createBellFlower(x + 40, y + 40, 0.65, -0.2);

    //create leafs
    createLeaf(x, y + 150, 70, 12, -0.9);
    createLeaf(x, y + 100, 80, 10, 0.8);
}

//Aster pyrenaeus
function createAsterpyrenaeus(x, y) {

    //create the flowers at different heights
    createDaisyFlower(x - 50, y - 80, 32, 4, 15);
    createDaisyFlower(x + 50, y - 20, 40, 5, 18);
    createDaisyFlower(x - 65, y + 65, 35, 4, 16);

    //branch
    createBranch(x, y + 150, x - 50, y - 80);
    createBranch(x, y + 150, x + 50, y - 20);
    createBranch(x, y + 150, x - 65, y + 65);
}

//Blue Star
//For this one I used the createDaisyFlower function because this is also a polar shape
//Just make it with 5 petals and smaller
function createAmsoniaorientalis(x, y) {

    //smaller flower clusters
    for (let i = 0; i < 18; i++){
        let a = random(TWO_PI);
        let r = random(10, 95);

        let flowerX = x + cos(a) * r;
        let flowerY = y + sin(a) * r;

        //branches
        createBranch(x, y + 130, flowerX, flowerY);

        //create a flower shape five petals
        createDaisyFlower(flowerX, flowerY, 12, 3, 5);
    }

}

//Narcissus nevadensis
//For this one I used the polar shape and the trumpet shape together in the createNarcissusFlower
function createNarcissusnevadensis(x, y) {

    //I used the branch to form two curved flower stems
    createBranch(x, y + 180, x - 30, y - 100);
    createBranch(x + 20, y + 180, x + 50, y + 20);
    
    //leafs
    createLeaf(x, y + 180, 180, 7, -0.2);
    createLeaf(x, y + 180, 150, 6, 0.4);

    //flowers
    createNarcissusFlower(x - 30, y - 100);
    createNarcissusFlower(x + 50, y + 20);
}

//Lithops francisci
function createLithopsfrancisci(x, y) {

    //succulent leafs
    createSucculentLeaf(x - 24, y, 25, 48);
    createSucculentLeaf(x + 24, y, 25, 48);

    //flower
    createDaisyFlower(x, y - 50, 25, 3, 20);
}

//Mesembryanthemum namibense
function createMesembryanthemumnamibense(x, y) {

    //leafs
    createLeaf(x, y + 70, 60, 12, -1.2);
    createLeaf(x, y + 70, 55, 10, 1.1);
    createLeaf(x, y + 70, 70, 10, -0.4);
    createLeaf(x, y + 70, 65, 10, 0.5);

    //short stems using createBranch
    createBranch(x, y + 70, x, y - 30);
    createBranch(x, y + 70, x + 70, y + 10);

    // flowers
    createDaisyFlower(x, y - 30, 40, 2, 28);
    createDaisyFlower(x + 70, y + 10, 30, 2, 24);
}

function draw() {
    background(0);

    for( let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].display();
    }
}
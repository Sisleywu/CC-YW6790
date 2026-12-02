let mortality;

let neighborhoods = [];
let boroughs = [];
let mortalityRates = [];

async function setup() {
    //load CSV data into the table variable
    mortality = await loadTable( "data/mortality.csv", ",", "header");
    createCanvas(windowWidth, windowHeight);
    
    //get data from the table
    let geoTypes = mortality.getColumn("GeoTypePretty");
    let names = mortality.getColumn("Geography");
    let areas = mortality.getColumn("Borough");
    let rate = mortality.getColumn("Age-adjusted rate per 100,000").map(Number);

    //only collect data for neighborhoods choosen
    for (let i = 6; i < geoTypes.length; i++) {
        neighborhoods.push(names[i]);
        boroughs.push(areas[i]);
        mortalityRates.push(rate[i]);
    }

    //check:
    console.log(neighborhoods);
    console.log(boroughs);
    console.log(mortalityRates);
    console.log(mortality.columns);
    console.log(geoTypes);

}

function draw() {
    background(0);

    let columns = 10;
    let rows = 6;
    let spacingX = width / columns ;
    let spacingY = height / rows;
    let size = min(spacingX, spacingY) * 0.35;

    let hovered = -1; //track the index of the flower being hovered over

    let bronxColor = [192, 35, 80];
    let brooklynColor = [206, 130, 138];
    let manhattanColor = [229, 166, 195];
    let queensColor = [203, 198, 235];
    let statenIslandColor = [213, 214, 245];

    //draw flowers:
    for (let i = 0; i < mortalityRates.length; i++) {
        let x = (i % columns) * spacingX + spacingX / 2;
        let y = floor(i / columns) * spacingY + spacingY / 2;

        // Assign colors based on boroughs
        let flowerColor = [255, 255, 255];

        if (boroughs[i] === "Bronx") {
        flowerColor = bronxColor;
        } else if (boroughs[i] === "Brooklyn") {
        flowerColor = brooklynColor;
        } else if (boroughs[i] === "Manhattan") {
        flowerColor = manhattanColor;
        } else if (boroughs[i] === "Queens") {
        flowerColor = queensColor;
        } else if (boroughs[i] === "Staten Island") {
        flowerColor = statenIslandColor;
        }
        drawFlower(x, y, mortalityRates[i], size, flowerColor);

        //check if the mouse is hovering over this flower
        let d = dist(mouseX, mouseY, x, y);
        if (d < size) {
            hovered = i;
        }
    }
    //display information of area on the hovered flower
    if (hovered !== -1) {
        fill(30);
        noStroke();
        rect(mouseX + 15, mouseY + 15, 320, 90, 5);

        fill(255);
        textAlign(LEFT, TOP);
        textSize(12);
        text(neighborhoods[hovered], mouseX + 25, mouseY + 25);
        text(boroughs[hovered], mouseX + 25, mouseY + 45);
        text(mortalityRates[hovered] + " per 100,000", mouseX + 25, mouseY + 65);
    }
}

function drawFlower(x, y, rate, size, flowerColor) {
    push();
    translate(x, y);
    noStroke();

    let num = 180;

    //map mortality rate to become missing particles in the flower
    let missing = map(rate, 50, 550, 0, 165, true);

    for (let i = 0; i < num; i++) {
        let angle = i * 24; //map the index to an angle around the circle
        let r = sqrt(i / num) * (size + size * 0.25 * cos(angle * 6)); //calculate the radius based on the index and angle to create a flower shap
        let px = cos(angle) * r; 
        let py = sin(angle) * r;

        //color
        let c = color(flowerColor);

        //controll particle visibility based on missingParticles
        if ((i * 137) % num < missing) {
            fill(flowerColor[0], flowerColor[1], flowerColor[2], 10);
        } else {
            fill(flowerColor[0], flowerColor[1], flowerColor[2], 255);
        }
        circle(px, py, 2);
    }
    
    //center of flower:
    fill("#F5E6CE");
    circle(0, 0, size * 0.18);

    pop();
}

//this whole project is built using p5.js libraries.





let w = 10;
let states = [];//this array is used to add color visuals
let button, button1, button2, button3;
let slider;
let values = [];


function setup() {
    // Get the container dimensions
    let container = select('#canvas-container');
    let cnv = createCanvas(container.width, container.height);
    cnv.parent('canvas-container');

    slider = createSlider(3, 100, 5); // minValue 3, maxValue 100, initial 5
    slider.parent('speed-slider-container');
    slider.style('width', '150px');

    initializeValues();

    button = select('#bubblesort');
    button.mousePressed(sortItBubble);

    button1 = select("#quicksort");
    button1.mousePressed(sortItQuick);

    button2 = select('#selectionsort');
    button2.mousePressed(sortItSelect);

    button3 = select('#mergesort');
    button3.mousePressed(sortItMerge);
}

function windowResized() {
    let container = select('#canvas-container');
    resizeCanvas(container.width, container.height);
    initializeValues();
}

function initializeValues() {
    // Recalculate number of bars based on width
    values = new Array(floor(width / w));
    states = new Array(values.length);
    for (let i = 0; i < values.length; i++) {
        values[i] = random(height);
        states[i] = -1;
    }
}





// this functions are  used as callbacks for buttons in setup
function sortItBubble() {
    bubbleSort(values, values.length);
}

function sortItQuick() {
    quickSort(values, 0, values.length);
}

function sortItSelect() {
    selectionSort(values);
}

function sortItMerge() {
    mergeSort(values, 0, values.length);
}


//draw() is looping function draw() and setup() are builtin functions in p5.js
function draw() {
    background(0);//dark color
    stroke(0);
    for (let i = 0; i < values.length; i++) {
        if (states[i] == 0) {
            fill(255, 0, 0);
        } else if (states[i] == 1) {
            fill(150, 255, 0);
        }
        else {
            // noStroke();
            fill(255);
        }
        rect(i * w, height - values[i], w, values[i]);
    }
}
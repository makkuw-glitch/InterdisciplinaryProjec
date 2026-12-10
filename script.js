
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// Dynamic Greeting
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function setGreeting() {

    let now = new Date();
    let hours = now.getHours();
    let greeting;

    if (hours < 12) {
        greeting = "Good morning";
    }
    else if (hours < 18) {
        greeting = "Good afternoon";
    }
    else {
        greeting = "Good evening";
    }

    document.getElementById("greetingOutput").textContent = greeting;

    // load greeting
window.addEventListener("load", function() {

    if (document.getElementById("greetingOutput")) {
        setGreeting();
    }

});
}



























//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!// Example 2: Normal Distribution
// Normal Distribution
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

let normalChartInstance = null;


// calculates the height of the curve
function calculateNormalDistribution(x, mean, stdDev) {
//Math. and stdDev are used to access mathematical functions and constants in JavaScript.
    let exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);
    let factor = 1 / (stdDev * Math.sqrt(2 * Math.PI));

    return factor * Math.exp(exponent);

}

// makes the normal graph
function generateBellCurve() {

    let mean = Number(document.getElementById("normalMean").value);
    let stdDev = Number(document.getElementById("normalSD").value);
    let x = Number(document.getElementById("normalX").value);

    // check the numbers
    if (!Number.isFinite(mean) || !Number.isFinite(stdDev) ||
        !Number.isFinite(x) || stdDev <= 0) {
// if the inputs are invalid, alert the user and return
        alert("Enter valid numbers. Standard deviation must be above 0.");
        return;
    }

    // calculate z score
    let zScore = (x - mean) / stdDev;

    document.getElementById("normalResult").textContent =
        "Z-Score: " + zScore.toFixed(3);

    let minX = mean - 4 * stdDev;
    let maxX = mean + 4 * stdDev;

    let steps = 200;
    let stepSize = (maxX - minX) / steps;

    let curveData = [  ];

    // create the points for the graph
    for (let i = 0; i <= steps; i++) {

        let currentX = minX + i * stepSize;

        let y = calculateNormalDistribution(currentX, mean, stdDev);

        curveData.push({
            x: currentX,
            y: y
        });

    }

    // find the dot
    let selectedY = calculateNormalDistribution(x, mean, stdDev);

    let canvas = document.getElementById("myDistribution");

    // the ! operator is used to check if the canvas element exists; if it does not exist, the function will return early and not attempt to draw the graph.
    if (!canvas) {
        return;
    }

    //the ctx variable is used to store the 2D rendering context of the canvas element, which is used to draw shapes, text, and images on the canvas.
    let ctx = canvas.getContext("2d");

    // remove the old graph
    if (normalChartInstance) {
        normalChartInstance.destroy();
    }

    normalChartInstance = new Chart(ctx, {

        type: "line",

        data: {
            datasets: [

                {
                    label: "Normal Distribution",
                    data: curveData,

                    borderColor: "darkblue",
                    backgroundColor: "cyan",

                    borderWidth: 2,
                    pointRadius: 0,
                    fill: true,
                    //tension is used to control the smoothness of the curve; a value of 0.2 creates a slightly curved line.
                    tension: 0.2
                },

                {
                    label: "Selected X Value",

                    data: [{
                        x: x,
                        y: selectedY
                    }],

                    backgroundColor: "red",
                    borderColor: "red",
                    pointRadius: 7,
                    showLine: false
                }

            ]
        },

        // allows to customize the behavior and appearance of the chart, including responsiveness, parsing, plugins, and scales.
        options: {
            //responsive allows the chart to adjust its size and layout based on the available space in the container or viewport.
            responsive: true,
            //parsing allows to control how the data is interpreted and displayed on the chart. 
            parsing: false,
//plugins allows to add additional functionality and features to the chart; titles, legends, etc
            plugins: {
                title: {
                    display: true,
                    text: "Normal Distribution"
                }
            },
//scales allows to customize the axes of the chart, including their type, title, and other properties.
            scales: {
                //x allows to customize the x-axis of the chart, including its type and title.
                x: {
                    type: "linear",
                    title: {
                        display: true,
                        text: "X Values"
                    }
                },
                //y allows to customize the y-axis of the chart, like the title.
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Probability Density"
                    }
                }

            }

        }

    });
    // load normal graph when page opens
window.addEventListener("load", function() {

    if (document.getElementById("myDistribution")) {
        generateBellCurve();
    }
});
}















//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
//Binomial Distribution
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

let binomialChartInstance = null;


// calculates combinations
function binomialCoefficient(n, x) {

    let answer = 1;

    for (let i = 1; i <= x; i++) {
        answer = answer * (n - i + 1) / i;
    }

    return answer;

}


// calculates the probability
function binomialProbability(n, p, x) {

    let combination = binomialCoefficient(n, x);

    let success = Math.pow(p, x);
    let failure = Math.pow(1 - p, n - x);

    return combination * success * failure;

}


// gets the inputs and calculates the answer
function calculateBinomial() {

    let n = Number(document.getElementById("binomialN").value);
    let p = Number(document.getElementById("binomialP").value);
    let x = Number(document.getElementById("binomialX").value);

    // check the inputs if the integers are valid and within the range
    if (!Number.isInteger(n) || !Number.isInteger(x) ||
        n < 1 || n > 50 || x < 0 || x > n ||
        !Number.isFinite(p) || p < 0 || p > 1) {
    // if the inputs are invalid, alert the user and return
        alert("Please enter valid binomial values.");
        return;
    }

    let probability = binomialProbability(n, p, x);

    document.getElementById("binomialResult").textContent =
        "P(X = " + x + ") = " + probability.toFixed(6) +
        " (" + (probability * 100).toFixed(2) + "%)";

    // update graph if it is showing
    let chartArea = document.getElementById("binaryChart");

    if (chartArea && chartArea.style.display === "block") {
        showBiChart();
    }

}


// makes the binomial graph
function showBiChart() {

    let n = Number(document.getElementById("binomialN").value);
    let p = Number(document.getElementById("binomialP").value);
    let x = Number(document.getElementById("binomialX").value);
// check the inputs if the integers are valid and within the range
    if (!Number.isInteger(n) || !Number.isInteger(x) ||
        n < 1 || n > 50 || x < 0 || x > n ||
        !Number.isFinite(p) || p < 0 || p > 1) {
    // if the inputs are invalid, alert the user and return
        alert("Please enter valid binomial values.");
        return;
    }

    // show the graph
    document.getElementById("binaryChart").style.display = "block";

    let discreteData = [];

    // calculate every possible successes
    for (let i = 0; i <= n; i++) {

        let probability = binomialProbability(n, p, i);

        discreteData.push({
            x: i,
            p: probability
        });

    }

    let canvas = document.getElementById("myChart");

    if (!canvas) {
        return;
    }

    let ctx = canvas.getContext("2d");

    if (binomialChartInstance) {
        binomialChartInstance.destroy();
    }

    binomialChartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: discreteData.map(item => item.x),
            datasets: [{
                label: "Probability",
                data: discreteData.map(item => item.p),

                // highlight the selected bar
                backgroundColor: discreteData.map(item =>
                    item.x === x ? "orange" : "darkblue"
                ),

                borderColor: "cyan",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
        plugins: {
                title: {
                    display: true,
                    text: "Binomial Distribution (n = " + n + ", p = " + p + ")"
                }
            },

            scales: {

                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Probability"
                    }
                },

                x: {
                    title: {
                        display: true,
                        text: "Number of Successes"
                    }
                }

            }

        }

    });

}

// hides the graph
function hideBiChart() {

    if (binomialChartInstance) {
        binomialChartInstance.destroy();
        binomialChartInstance = null;
    }

    document.getElementById("binaryChart").style.display = "none";
}





















//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// Sampling Distribution
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

let samplingChartInstance = null;


// calculates the height of the curve
function calculateSamplingDensity(x, mean, stdDev) {
//Math. is used to access mathematical functions and constants in JavaScript.
    let factor = 1 / (stdDev * Math.sqrt(2 * Math.PI));
    let exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);

    return factor * Math.exp(exponent);

}


// makes the graph
function generateSamplingChart() {

    let mean = Number(document.getElementById("populationMean").value);
    let populationSD = Number(document.getElementById("populationSD").value);
    let sampleSize = Number(document.getElementById("sampleSize").value);

    // check the inputs
    if (!Number.isFinite(mean) ||
        !Number.isFinite(populationSD) ||
        !Number.isInteger(sampleSize) ||
        populationSD <= 0 ||
        sampleSize < 1) {

        alert("Please enter valid values.");
        return;
    }

    // center and spread of the sampling distribution
    let center = mean;
    let spread = populationSD / Math.sqrt(sampleSize);

    document.getElementById("samplingCenter").textContent =
        "Center (μx̄): " + center.toFixed(2);

    document.getElementById("samplingSpread").textContent =
        "Spread (σx̄): " + spread.toFixed(2);

    document.getElementById("samplingShape").textContent =
        "Shape: Approximately normal if the population is normal or the sample size is sufficiently large.";

    let minX = center - 4 * spread;
    let maxX = center + 4 * spread;

    let steps = 200;
    let stepSize = (maxX - minX) / steps;

    let curveData = [];

    // make the points for the graph
    for (let i = 0; i <= steps; i++) {

        let currentX = minX + i * stepSize;

        let y = calculateSamplingDensity(currentX, center, spread);

        curveData.push({
            x: currentX,
            y: y
        });

    }

    let canvas = document.getElementById("samplingChart");

    if (!canvas) {
        return;
    }

    let ctx = canvas.getContext("2d");

    if (samplingChartInstance) {
        samplingChartInstance.destroy();
    }

    samplingChartInstance = new Chart(ctx, {

        type: "line",

        data: {

            datasets: [{

                label: "Sampling Distribution of the Mean",

                data: curveData,

                borderColor: "darkblue",
                backgroundColor: "cyan",

                borderWidth: 2,
                pointRadius: 0,
                fill: true,
                tension: 0.2

            }]

        },

        options: {

            responsive: true,
            parsing: false,

            plugins: {
                title: {
                    display: true,
                    text: "Sampling Distribution of the Sample Mean"
                }
            },

            scales: {

                x: {
                    type: "linear",
                    title: {
                        display: true,
                        text: "Sample Mean Values"
                    }
                },

                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Probability Density"
                    }
                }

            }

        }

    });

}


// shows or hides the answer wefigwe
function showSamplingAnswer() {

    let answer = document.getElementById("samplingAnswer");

    if (answer.style.display === "none") {
        answer.style.display = "block";
    }
    else {
        answer.style.display = "none";
    }
// load sampling graph
window.addEventListener("load", function() {

    if (document.getElementById("samplingChart")) {
        generateSamplingChart();
    }

});
}
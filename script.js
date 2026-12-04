function setGreeting() {

   let now = new Date(); //built in class in Javascript
    console.log("i am printing now " +  now.getHours());

    let hours = now.getHours();
    //Good morning <12
    //Good afternoon <18
    //Good evening otherwise

    let greeting;
    if (now.getHours() < 12) {
    greeting ="Good morning"; 
    }
    else if (now.getHours() < 18) {
        greeting = "Good afternoon";
    }
     else {
        greeting = "Good evening";
    }

    console.log(greeting);
    document.getElementById("greetingOutput").textContent = greeting;
}

window.onload = function() {
        setGreeting();
}


const discreteData = [
    {x: 0, p: 0.125},
    {x: 1, p: 0.25},
    {x: 2, p: 0.25},
    {x: 3, p: 0.25},
    {x: 4, p: 0.125}
];

let binomialChartInstance = null;

function showBiChart() {

    // Display the chart
    document.getElementById("binaryChart").style.display = "block";

    // Get canvas context
    const ctx = document.getElementById("myChart").getContext("2d");

    // Create chart
    { new Chart(ctx, {
                type: "bar",
                data: {
                labels: discreteData.map(item => item.x),
                datasets: [{
                label: "Probability",
                data: discreteData.map(item => item.p),
                backgroundColor: "darkblue",
                borderColor: "blue",
                borderWidth: 1
            
            }]
            }
        })
    }
    ;}
function hideBiChart() {
    // 1. Only run if a chart currently exists
    if (binomialChartInstance) {
        binomialChartInstance.destroy();
        binomialChartInstance = null;
        document.getElementById("binaryChart").style.display = "none";
    }}

const ctx = document.getElementById('bellCurve').getContext('2d');


// Example 2: Button Click Event Handling
// <button onclick="setButtonText()">Click Me</button>
//    <!-- Display the updated js code in text-->
//     <div id="buttonClickText"></div>

// Display the current time when a button is clicked
//function setButtonText() {

    // Get the current date and time
//    let now = new Date();

    // Display the current time inside the HTML element
//    document.getElementById("buttonClickText").textContent =
//        "The Time is " + now.toLocaleTimeString();

//}

function generateBellCurve(mean, stdDev, steps = 200) {
        document.getElementById("binaryChart").style.display = "block";

  // Dynamically frame the x-axis to +/- 4 standard deviations
  const minX = mean - 4 * stdDev;
  const maxX = mean + 4 * stdDev;
  const stepSize = (maxX - minX) / steps;

  const fullCurve = [];
  const oneSigmaZone = [];
  const factor = 1 / (stdDev * Math.sqrt(2 * Math.PI));

    for (let i = 0; i <= steps; i++) { 
        
    }

    document.getElementById("bellCurve").style.display = "block";
     // Get canvas context
    const ctx = document.getElementById("myCurve").getContext("2d");

}

function calculateNormalDistribution(x, mean, stdDev) {
        document.getElementById("normalDistribution").style.display = "block";

    const exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);
    return (1 / (stdDev * Math.sqrt(2 * Math.PI))) * Math.exp(exponent);
}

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

function createDiscreteDistributionChart() {
    const ctx = document.getElementById('discreteDistributionChart').getContext('2d');
    const chart = new Chart(ctx)
     if (Math.abs(chart.data.datasets[0].data.reduce((a, b) => a + b, 0) - 1) > 0.0001) {
        alert("The probabilities do not sum to 1. Please check your data.");
        return;
    }
}
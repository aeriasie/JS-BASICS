let numbers = [];

function insertNumber() {
    const input = document.getElementById("numberInput");
    const value = parseInt(input.value);

    if (!isNaN(value)) {
        numbers.push(value);
        input.value = "";
        displayNumbers();
    }
}

function deleteAll() {
    numbers = [];
    displayNumbers();
}

function displayNumbers() {
    const list = document.getElementById("numbersList");
    const sumSpan = document.getElementById("sum");
    const highestSpan = document.getElementById("highest");
    const lowestSpan = document.getElementById("lowest");

    list.innerHTML = "";

    if (numbers.length === 0) {
        sumSpan.textContent = 0;
        highestSpan.textContent = 0;
        lowestSpan.textContent = 0;
        return;
    }

    let sum = 0;
    let highest = numbers[0];
    let lowest = numbers[0];

    numbers.forEach(function(num) {
        list.innerHTML += num + "<br>";
        sum += num;

        if (num > highest) highest = num;
        if (num < lowest) lowest = num;
    });

    sumSpan.textContent = sum;
    highestSpan.textContent = highest;
    lowestSpan.textContent = lowest;
}
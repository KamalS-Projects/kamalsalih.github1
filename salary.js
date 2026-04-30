function calculateSalary() {
    var hourlyWage = document.getElementById("wage").value;
    var hoursPerWeek = document.getElementById("hours").value;

    var parsedWage = parseFloat(hourlyWage);
    var parsedHours = parseFloat(hoursPerWeek);

    var yearlySalary = parsedWage * parsedHours * 52;

    document.getElementById("result").innerHTML = "Estimated yearly salary: $" + yearlySalary;
}
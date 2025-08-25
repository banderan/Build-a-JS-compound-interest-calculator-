
    const principal = document.getElementById('principal');
    const rate = document.getElementById('rate');
    const years = document.getElementById('years');
    const result = document.getElementById('result');

function calculate() {
    let p = Number(principal.value);
    let r = Number(rate.value / 100);
    let y = Number(years.value);
    
    if(isNaN(p) || isNaN(r) || isNaN(y) || p <= 0 || r < 0 || y <= 0) {
        result.textContent = "Please enter positive numbers for principal, rate, and years.";
        return;
    }

    const calculatedInterest = p * Math.pow(1 + r / 1, 1 * y);
    result.textContent = calculatedInterest.toLocaleString(
            undefined, { style: "currency", currency: "USD" });
}
function taxCalculator(rate) {
    function calculateTax(amount) {
        let tax = (amount * rate) / 100;
        return tax;
    }

    return calculateTax;
}
let gst5 = taxCalculator(5);
let gst18 = taxCalculator(18);
console.log("5% Tax:", gst5(1000));
console.log("18% Tax:", gst18(1000));
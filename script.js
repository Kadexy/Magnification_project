document.getElementById('calculator-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const observedSize = parseFloat(document.getElementById('observed-size').value);
    const magnification = parseFloat(document.getElementById('magnification').value);
    const outputUnit = document.getElementById('output-unit').value;
    
    if (isNaN(observedSize) || isNaN(magnification) || magnification === 0) {
        document.getElementById('result').innerHTML = '<p style="color: red;">Please enter valid numbers. Magnification cannot be zero.</p>';
        return;
    }
    
    let actualSize = observedSize / magnification;
    
    if (outputUnit === 'μm') {
        actualSize *= 1000;
    }
    
    document.getElementById('result').innerHTML = `<p>Actual Size: ${actualSize.toFixed(2)} ${outputUnit}</p>`;
});
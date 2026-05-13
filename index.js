document.getElementById('gradeForm').addEventListener('submit', function(e) {
    e.preventDefault();

    
    const math = parseFloat(document.getElementById('math').value);
    const science = parseFloat(document.getElementById('science').value);
    const english = parseFloat(document.getElementById('english').value);

   
    const total = math + science + english;
    const average = total / 3;

    
    let grade = '';
    
    if (average >= 90) {
        grade = 'A';
    } else if (average >= 75) {
        grade = 'B';
    } else if (average >= 60) {
        grade = 'C';
    } else if (average >= 40) {
        grade = 'D';
    } else {
        grade = 'Fail';
    }

    
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h3>Results</h3>
        <p><strong>Total Marks:</strong> ${total}</p>
        <p><strong>Average Score:</strong> ${average.toFixed(2)}</p>
        <p><strong>Final Grade:</strong> <span style="color: #007bff;">${grade}</span></p>
    `;
});
//Wait for the page to fully load
document.addEventListener('DOMContentLoaded', () => {
	//Get all the elements we need
	const currentInput = document.getElementById('current-gdp');
	const previousInput = document.getElementById('previous-gdp');
	const calcButton = document.getElementById('calculate');
	const resultParagraph = document.getElementById('growth-result');
	
	//Add click event to the button
	calcButton.addEventListener('click', () => {
		//Get values and convert to numbers
		const current = parseFloat(currentInput.value);
		const previous = parseFloat(previousInput.value);
		
		//Validate inputs
		if (isNaN(current) || isNaN(previous)) {
			resultParagraph.textContent = "Please enter valid numbers in both fields";
			resultParagraph.style.backgroundColor = "fee";
			resultParagraph.style.color = "c33";
			return;
		}
		
		if (previous === 0) {
			resultParagraph.textContent = "Previous GDP cannot be zero";
			resultParagraph.style.backgroundColor = "#fee";
			resultParagraph.style.color = "#c33";
			return;
		}
		
		//Calculate growth percentage
		const growthRate = ((current - previous) / previous) * 100;
		
		//Display result with color
		resultParagraph.textContent = `GDP Growth: ${growthRate.toFixed(2)}%`;
		
		if (growthRate > 0) {
			resultParagraph.style.backgroundColor = "#d4edda";
			resultParagraph.style.color = "#155724";
		} else if (growthRate < 0) {
			resultParagraph.style.backgroundColor = "#f8d7da";
			resultParagraph.style.color = "#721c24";
		} else {
			resultParagraph.style.backgroundColor = "#fff3cd";
			resultParagraph.style.color = "#856404";
		}
	});
	
	//Optional: Allow Enter key to calculate
	[currentInput, previousInput].forEach(input => {
		input.addEventListener('keypress', (e) => {
			if (e.key === 'Enter') {
				calcButton.click();
			}
		})
	})
})
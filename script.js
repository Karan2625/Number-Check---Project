
/**
 * RETRO TERMINAL v1.0 - Logic Controller
 * -------------------------------------
 * Handles: Theme Toggle, Number Checks, and Input Processing.
 * Logic is kept simple and beginner-friendly using manual loops.
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Element Selectors ---
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    const numberInput = document.getElementById('number-input');
    const checkBtn = document.getElementById('check-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultsSection = document.getElementById('results-section');
    const errorLog = document.getElementById('error-message');

    // Result fields
    const evenOddResult = document.getElementById('even-odd-result');
    const armstrongResult = document.getElementById('armstrong-result');
    const palindromeResult = document.getElementById('palindrome-result');

    // --- 2. Theme Toggle Logic ---
    themeBtn.addEventListener('click', function() {
        // Toggle the light-mode class on the body
        body.classList.toggle('light-mode');
        
        // Update button text accordingly
        if (body.classList.contains('light-mode')) {
            themeBtn.textContent = 'MODE_CONSOLE';
        } else {
            themeBtn.textContent = 'MODE_PAPER';
        }
    });

    // --- 3. Number Analysis Logic ---
    checkBtn.addEventListener('click', function() {
        const rawValue = numberInput.value;
        const num = parseInt(rawValue);

        // Reset display
        errorLog.textContent = "";
        resultsSection.style.display = "none";

        // --- VALIDATION ---
        if (rawValue === "") {
            errorLog.textContent = "ERR: NO_INPUT_DETECTED";
            return;
        }

        if (isNaN(num)) {
            errorLog.textContent = "ERR: INVALID_NUMERIC_DATA";
            return;
        }

        // --- EXECUTION ---
        
        // A. Even/Odd Logic
        if (num % 2 === 0) {
            evenOddResult.textContent = "ID_EVEN";
        } else {
            evenOddResult.textContent = "ID_ODD";
        }

        // B. Armstrong Logic (Manual Loop)
        if (isArmstrong(num)) {
            armstrongResult.textContent = "VERIFIED";
        } else {
            armstrongResult.textContent = "NEGATIVE";
        }

        // C. Palindrome Logic (Manual Reversal Loop)
        if (isPalindrome(num)) {
            palindromeResult.textContent = "VERIFIED";
        } else {
            palindromeResult.textContent = "NEGATIVE";
        }

        // Final UI Step: Reveal results
        resultsSection.style.display = "flex";
    });

    // --- 4. System Clear Logic ---
    resetBtn.addEventListener('click', function() {
        numberInput.value = "";
        errorLog.textContent = "";
        resultsSection.style.display = "none";
        
        // Reset labels
        evenOddResult.textContent = "UNKNOWN";
        armstrongResult.textContent = "UNKNOWN";
        palindromeResult.textContent = "UNKNOWN";
    });

    /**
     * Helper: Manual Armstrong Verification
     */
    function isArmstrong(num) {
        let originalNum = num;
        let sum = 0;
        
        // Determine number of digits
        let tempString = num.toString();
        let powerCount = tempString.length;

        let workingNum = num;
        while (workingNum > 0) {
            let digit = workingNum % 10; // Get last digit
            
            // Calculate manual power (digit ^ powerCount)
            let powerSum = 1;
            for (let i = 0; i < powerCount; i++) {
                powerSum = powerSum * digit;
            }
            
            sum = sum + powerSum;
            workingNum = Math.floor(workingNum / 10); // Move to next digit
        }

        return sum === originalNum;
    }

    /**
     * Helper: Manual Palindrome Verification
     */
    function isPalindrome(num) {
        let originalNum = num;
        let reversedNum = 0;
        let workingNum = num;

        // Reversing the number manually
        while (workingNum > 0) {
            let digit = workingNum % 10;
            reversedNum = (reversedNum * 10) + digit;
            workingNum = Math.floor(workingNum / 10);
        }

        return originalNum === reversedNum;
    }
});
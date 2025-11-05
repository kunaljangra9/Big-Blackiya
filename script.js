// script.js

const RATES = {
    'ig_followers': 6.023, 
    'ig_likes': 6.023,
    'ig_story_views': 0.989,
    'yt_views': 0.546,
    'yt_likes': 5.095, 
    'yt_watchtime': 206.08
};

// --- DOM Element References ---
const categorySelect = document.getElementById('category');
const quantityInput = document.getElementById('quantity');
const linkInput = document.getElementById('link');
const chargeDisplay = document.getElementById('charge');
const balanceError = document.getElementById('balanceError');
const linkError = document.getElementById('linkError'); 
const categoryError = document.getElementById('categoryError'); // NEW
const orderForm = document.getElementById('orderForm');

// --- Mock Data (Simulates 0 Balance) ---
const accountBalance = 0.00; 
const mockBalanceDisplay = document.getElementById('mockBalance');
if(mockBalanceDisplay) {
    mockBalanceDisplay.textContent = 'Balance: ₹' + accountBalance.toFixed(2);
}

// --- Calculation Function (Updated to hide errors on input) ---
function calculateCharge() {
    // Hide errors on input change
    if (balanceError) balanceError.classList.add('d-none');
    if (linkError) linkError.classList.add('d-none');
    
    const selectedOption = categorySelect.options[categorySelect.selectedIndex];
    const serviceKey = selectedOption.value;
    const quantity = parseFloat(quantityInput.value);
    
    // Reset if input is invalid
    if (serviceKey === 'select' || isNaN(quantity) || quantity <= 0) {
        chargeDisplay.value = '0.00';
        return;
    }
    
    const rate = RATES[serviceKey] || 0;
    const charge = (quantity * (rate / 1000));
    chargeDisplay.value = parseFloat(charge).toFixed(2); 
}


// --- Form Submission and Validation Logic (Updated for Fixes 3 & 4) ---
if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // 1. Hide previous errors
        if (balanceError) balanceError.classList.add('d-none');
        if (linkError) linkError.classList.add('d-none');
        if (categoryError) categoryError.classList.add('d-none');

        const finalCharge = parseFloat(chargeDisplay.value);
        const linkValue = linkInput.value.toLowerCase();
        let isValid = true;
        
        // --- Validation Checkpoint ---

        // FIX 4: Validate Category Select
        if (categorySelect.value === 'select') {
            alert('Please select a service category.'); // Use alert for immediate feedback on select box
            categorySelect.focus();
            isValid = false;
        }

        // FIX 3: Validate URL for .com domain
        if (isValid && !linkValue.includes('.com')) {
            if (linkError) linkError.classList.remove('d-none');
            isValid = false;
        }
        
        // Ensure quantity is valid (even if charge calc handles it)
        if (isValid && (finalCharge <= 0 || isNaN(finalCharge))) {
             alert('Please enter a valid quantity.');
             quantityInput.focus();
             isValid = false;
        }


        // 4. Check Funds (The core demo error)
        if (isValid) {
            if (accountBalance < finalCharge) {
                // Insufficient funds error
                if (balanceError) balanceError.classList.remove('d-none');
                isValid = false;
            } else {
                // Funds are theoretically sufficient (not in this demo, but this is the success path)
                alert('Order submitted successfully! (Requires backend processing)');
            }
        }
    });
}

// Attach event listeners for dynamic calculation
if (categorySelect && quantityInput) {
    categorySelect.addEventListener('change', calculateCharge);
    quantityInput.addEventListener('input', calculateCharge);
}

// Run calculation on page load 
if (categorySelect && quantityInput) {
    calculateCharge(); 
}
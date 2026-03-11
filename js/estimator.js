/* ============================================================
   GreenCharge — Estimator Page Logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----- DOM References ----- */
  var roofAreaInput    = document.getElementById('roofArea');
  var monthlyBillInput = document.getElementById('monthlyBill');
  var roofTypeSelect   = document.getElementById('roofType');
  var subsidySelect    = document.getElementById('subsidyEligible');

  var resultCapacity      = document.getElementById('resultCapacity');
  var resultGrossCost     = document.getElementById('resultGrossCost');
  var resultAnnualSavings = document.getElementById('resultAnnualSavings');
  var resultFiveYear      = document.getElementById('resultFiveYearSavings');
  var resultSubsidy       = document.getElementById('resultSubsidy');
  var resultNetCost       = document.getElementById('resultNetCost');
  var resultPayback       = document.getElementById('resultPayback');

  /* ----- Constants ----- */
  var COST_PER_KW = 60000;           // ₹60,000 per kW
  var BILL_OFFSET_RATE = 0.80;       // 80% of electricity bill offset
  var SUBSIDY_RATE = 0.40;           // 40% central subsidy
  var SQ_FT_PER_KW = 100;           // ~100 sq ft per kW

  // Roof type multiplier (affects usable area)
  var ROOF_MULTIPLIERS = {
    flat:   1.00,
    sloped: 0.85,
    metal:  0.90
  };

  /* ----- Calculation ----- */
  function calculateEstimate() {
    var roofArea    = parseFloat(roofAreaInput.value);
    var monthlyBill = parseFloat(monthlyBillInput.value);
    var roofType    = roofTypeSelect.value;
    var subsidyEligible = subsidySelect.value === 'yes';

    // Validate inputs
    var valid = true;

    if (!isValidPositiveNumber(roofArea) || roofArea < 50) {
      showFieldError(roofAreaInput, 'Please enter a valid roof area (minimum 50 sq ft).');
      valid = false;
    } else {
      clearFieldError(roofAreaInput);
    }

    if (!isValidPositiveNumber(monthlyBill) || monthlyBill < 100) {
      showFieldError(monthlyBillInput, 'Please enter a valid monthly bill (minimum ₹100).');
      valid = false;
    } else {
      clearFieldError(monthlyBillInput);
    }

    if (!valid) {
      resetResults();
      return;
    }

    // Usable roof area based on roof type
    var multiplier = ROOF_MULTIPLIERS[roofType] || 1;
    var usableArea = roofArea * multiplier;

    // System capacity
    var capacity = Math.round(usableArea / SQ_FT_PER_KW * 10) / 10;
    if (capacity < 1) capacity = 1;
    if (capacity > 10) capacity = 10;

    // Costs
    var grossCost     = capacity * COST_PER_KW;
    var annualSavings = monthlyBill * 12 * BILL_OFFSET_RATE;
    var fiveYearSavings = annualSavings * 5;

    // Subsidy
    var subsidyAmount = 0;
    if (subsidyEligible) {
      subsidyAmount = grossCost * SUBSIDY_RATE;
    }

    var netCost = grossCost - subsidyAmount;

    // Payback period
    var paybackYears = annualSavings > 0 ? (netCost / annualSavings) : 0;
    paybackYears = Math.round(paybackYears * 10) / 10;

    // Update DOM
    resultCapacity.textContent      = capacity + ' kW';
    resultGrossCost.textContent     = formatCurrency(grossCost);
    resultAnnualSavings.textContent = formatCurrency(annualSavings);
    resultFiveYear.textContent      = formatCurrency(fiveYearSavings);
    resultSubsidy.textContent       = subsidyEligible ? '− ' + formatCurrency(subsidyAmount) : 'N/A';
    resultNetCost.textContent       = formatCurrency(netCost);
    resultPayback.textContent       = paybackYears + ' years';
  }

  function resetResults() {
    resultCapacity.textContent      = '— kW';
    resultGrossCost.textContent     = '—';
    resultAnnualSavings.textContent = '—';
    resultFiveYear.textContent      = '—';
    resultSubsidy.textContent       = '—';
    resultNetCost.textContent       = '—';
    resultPayback.textContent       = '—';
  }

  /* ----- Event Listeners (real-time updates) ----- */
  roofAreaInput.addEventListener('input', calculateEstimate);
  monthlyBillInput.addEventListener('input', calculateEstimate);
  roofTypeSelect.addEventListener('change', calculateEstimate);
  subsidySelect.addEventListener('change', calculateEstimate);

});

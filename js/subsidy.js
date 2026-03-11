/* ============================================================
   GreenCharge — Subsidy Eligibility Checker
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  var stateSelect    = document.getElementById('subsidyState');
  var capacitySelect = document.getElementById('subsidyCapacity');
  var checkBtn       = document.getElementById('checkEligibilityBtn');
  var resultDiv      = document.getElementById('eligibilityResult');

  // States with active subsidy programmes (simplified for demo)
  var HIGH_SUBSIDY_STATES = [
    'delhi', 'gujarat', 'rajasthan', 'maharashtra',
    'karnataka', 'uttar-pradesh', 'madhya-pradesh'
  ];

  var MODERATE_SUBSIDY_STATES = [
    'andhra-pradesh', 'telangana', 'tamil-nadu',
    'kerala', 'west-bengal'
  ];

  /**
   * Calculate estimated subsidy amount based on capacity slab.
   * PM Surya Ghar 2024-25 structure:
   *   Up to 2 kW:  ₹30,000 per kW
   *   2–3 kW:      ₹18,000 per kW (for the kW above 2)
   *   3–10 kW:     Flat ₹78,000
   *   Above 10 kW: Not eligible
   */
  function getSubsidyAmount(capacityKW) {
    if (capacityKW <= 0 || capacityKW > 10) return 0;

    if (capacityKW <= 2) {
      return capacityKW * 30000;
    } else if (capacityKW <= 3) {
      return (2 * 30000) + ((capacityKW - 2) * 18000);
    } else {
      return 78000; // flat for 3–10 kW
    }
  }

  function checkEligibility() {
    var state    = stateSelect.value;
    var capacity = parseFloat(capacitySelect.value);

    // Validate selections
    if (!state || !capacity) {
      resultDiv.className = 'eligibility-result not-eligible';
      resultDiv.style.display = 'block';
      resultDiv.innerHTML = '⚠ Please select both your state and planned system size.';
      return;
    }

    // Above 10 kW — not eligible
    if (capacity > 10) {
      resultDiv.className = 'eligibility-result not-eligible';
      resultDiv.style.display = 'block';
      resultDiv.innerHTML = '✗ Systems above 10 kW are <strong>not eligible</strong> for residential subsidy under PM Surya Ghar.';
      return;
    }

    var subsidyAmount = getSubsidyAmount(capacity);
    var subsidyFormatted = formatCurrency(subsidyAmount);

    if (HIGH_SUBSIDY_STATES.indexOf(state) !== -1) {
      resultDiv.className = 'eligibility-result eligible';
      resultDiv.style.display = 'block';
      resultDiv.innerHTML = '✓ <strong>Eligible!</strong><br>'
        + 'Estimated central subsidy for a <strong>' + capacity + ' kW</strong> system: <strong>' + subsidyFormatted + '</strong>.<br>'
        + '<span style="font-size:0.85rem;font-weight:400;">Your state may offer additional incentives. Contact us for details.</span>';
    } else if (MODERATE_SUBSIDY_STATES.indexOf(state) !== -1) {
      resultDiv.className = 'eligibility-result partial';
      resultDiv.style.display = 'block';
      resultDiv.innerHTML = '⚠ <strong>Likely Eligible</strong><br>'
        + 'Estimated central subsidy: <strong>' + subsidyFormatted + '</strong>.<br>'
        + '<span style="font-size:0.85rem;font-weight:400;">State-level policies may vary. We recommend a free consultation to confirm eligibility.</span>';
    } else {
      resultDiv.className = 'eligibility-result partial';
      resultDiv.style.display = 'block';
      resultDiv.innerHTML = '⚠ <strong>May Be Eligible</strong><br>'
        + 'Central subsidy of up to <strong>' + subsidyFormatted + '</strong> is available nationally.<br>'
        + '<span style="font-size:0.85rem;font-weight:400;">Please contact us to verify eligibility for your specific state.</span>';
    }
  }

  if (checkBtn) {
    checkBtn.addEventListener('click', checkEligibility);
  }

});

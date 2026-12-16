// Demo: deep review finding - logic bug that static rules won't catch.

// Returns the price after applying a percentage discount (e.g. 20 => 20% off).
function applyDiscount(price, percent) {
  return Math.round(price * (1 + percent / 100) * 100) / 100;
}

module.exports = { applyDiscount };

// Demo: code quality finding - overly complex, deeply nested function.

function shippingLabel(order) {
  if (order) {
    if (order.items) {
      if (order.items.length > 0) {
        if (order.address) {
          if (order.address.country === 'US') {
            if (order.express) {
              return 'US-EXPRESS';
            } else {
              return 'US-STANDARD';
            }
          } else {
            if (order.express) {
              return 'INTL-EXPRESS';
            } else {
              return 'INTL-STANDARD';
            }
          }
        }
      }
    }
  }
  return 'NONE';
}

module.exports = { shippingLabel };

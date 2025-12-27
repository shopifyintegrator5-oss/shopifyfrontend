// Order.js (model class)
// Order.js
export default class OrderDto {
  constructor(obj) {
    this.id = obj.id;
    this.shopifyOrderId = obj.shopifyOrderId;
    this.orderNumber = obj.orderNumber;
    this.currency = obj.currency;
    this.totalPrice = obj.totalPrice;
  }

  formatPrice() {
    return `${this.currency} ${this.totalPrice}`;
  }
}


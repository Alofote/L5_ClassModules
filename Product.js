export class Product {
  constructor(name, price, v_nalich) {
    this._name = name;
    this._price = price;
    this._v_nalich = v_nalich;
    this._deleted = false;
  }
  get name() {
    return this._name;
  }
  get price() {
    return this._price;
  }
  get v_nalich() {
    return this._v_nalich;
  }
  set name(value) {
    this._name = value;
  }
  set price(value) {
    this._price = value;
  }
  set v_nalich(value) {
    this._v_nalich = value;
  }
  show() {
    if (this._deleted) {
      console.log("Экземпляр удалён.");
      return;
    }
    else{
      console.log("Название: "+this._name);
      console.log("Цена: "+this._price);
      console.log("В наличии: "+this._v_nalich);
    }
  }
  delete() {
    this._deleted = true;
    for (let key in this) {
      if (key.startsWith('_')) {
        this[key] = null;
      }
    }
  }
  copy() {
    return this;
  }
  static clone(product) {
    return new Product(product.name, product.price, product.v_nalich);
  }
  _calculateDiscount(percent) {
    if (this._deleted) return null;
    return this._price - (this._price * percent / 100);
  }
  getDiscountedPrice(percent) {
    return this._calculateDiscount(percent);
  }
}
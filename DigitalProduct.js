import { Product } from './Product.js';
export class DigitalProduct extends Product {
  constructor(name, price, v_nalich, licenseType) {
    super(name, price, v_nalich);
    this._licenseType = licenseType;
  }
  get licenseType() {
    return this._licenseType;
  }
  set licenseType(value) {
    this._licenseType = value;
  }
  show() {
    if (this._deleted) {
      console.log("Цифровой продукт удалён.");
      return;
    }
    else{
      super.show();
      console.log("Тип лицензии: " + this._licenseType);
    }
  }
  delete() {
    super.delete();
    this._licenseType = null;
  }
  copy() {
    return this;
  }
  static clone(digitalProduct) {
    return new DigitalProduct(
      digitalProduct.name,
      digitalProduct.price,
      digitalProduct.v_nalich,
      digitalProduct.licenseType
    );
  }
}

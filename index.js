import { DigitalProduct } from './DigitalProduct.js';
const p1 = new DigitalProduct("NFT Пиво", 5200, true, "Персональная");
const p2 = new DigitalProduct("NFT Фисташки", 10500, false, "Комерческая");
const mas = [p1,p2];
mas.forEach(produc=>produc.show())
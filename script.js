

const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 1500,
    description: 'A high-performance laptop for all your needs.',
  },
  {
    id: 2,
    name: 'Smartphone',
    price: 700,
    description: 'A modern smartphone with an excellent camera.',
  },
  {
    id: 3,
    name: 'Headphones',
    price: 200,
    description: 'Noise-cancelling headphones for better focus.',
  },
];

const productTamplate = document.querySelector("#products_tamplate")
const visibleList = document.querySelector(".product-list")

const template = Handlebars.compile(productTamplate.innerHTML)

const murkup = template(products)

console.log(murkup)

visibleList.innerHTML = murkup;

// console.log(template)
// console.log(productTamplate)
// console.log(productTamplate.innerHTML)
// console.log(productTamplate.textContent)
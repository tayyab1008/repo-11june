const products = [];
for (let i = 1; i <= 50; i++) {
  products.push({
    name: `Mobile ${i}`,
    price: `$${100 + i * 10}`,
    image: `images/mobile${i}.jpg`
  });
}

const productGrid = document.getElementById("productGrid");

products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>Price: ${product.price}</p>
    <button>Buy Now</button>
  `;

  productGrid.appendChild(card);
});

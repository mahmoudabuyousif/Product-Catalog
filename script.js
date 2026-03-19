const products = [
    { id: 1, name: "Wireless Headphones", category: "electronics", price: 99, img: "https://cdn.mos.cms.futurecdn.net/HMCWShKerkfeNQmYYhE3p7-650-80.jpg.webp" },
    { id: 2, name: "Cotton T-Shirt", category: "fashion", price: 25, img: "https://cdn.shopify.com/s/files/1/1181/5370/files/MIXED-SL-SUPIMA-COTTON-T-SHIRT-HANGER-1-3000px.jpg?v=1650727382" },
    { id: 3, name: "Smart Watch", category: "electronics", price: 199, img: "https://image-cdn.ubuy.com/dusonlap-men-women-smart-watch-with/220_220_100/6739a538be72532d28134ae2.jpg" },
    { id: 4, name: "Coffee Maker", category: "home", price: 85, img: "https://images.philips.com/is/image/philipsconsumer/vrs_fe9884c1057c354f2e54a928c4df4b79af0e3c71?wid=700&hei=700&$pnglarge$" },
    { id: 5, name: "Running Shoes", category: "fashion", price: 120, img: "https://hips.hearstapps.com/hmg-prod/images/mhl-opener-run-shoes-311-67edd9f20e75a.jpg?crop=0.655xw:0.983xh;0.168xw,0&resize=1120:*" },
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');

function displayProducts(filteredList) {
    productGrid.innerHTML = filteredList.map(product => `
        <div class="card">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <div class="price">$${product.price}</div>
        </div>
    `).join('');
}

function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

// Initial Render
displayProducts(products);
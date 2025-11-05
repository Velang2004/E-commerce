 
        
        const products = [
            // Women's Dresses
            { id: 1, name: "Floral Summer Dress", category: "women", price: 49.99, originalPrice: 69.99, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.5, reviews: 142, description: "A beautiful floral dress perfect for summer outings. Made from high-quality, breathable fabric for maximum comfort." },
            { id: 2, name: "Elegant Evening Gown", category: "women", price: 89.99, originalPrice: 129.99, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.8, reviews: 87, description: "An elegant evening gown for special occasions. Features a flattering silhouette and luxurious fabric." },
            { id: 3, name: "Casual Maxi Dress", category: "women", price: 39.99, originalPrice: 59.99, image: "https://images.unsplash.com/photo-1583744946564-b52d01a7b577?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.3, reviews: 203, description: "A comfortable and stylish maxi dress for everyday wear. Perfect for casual outings and weekend activities." },
            { id: 4, name: "Office Formal Dress", category: "women", price: 59.99, originalPrice: 79.99, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.6, reviews: 116, description: "A professional and polished dress for the workplace. Combines style with comfort for all-day wear." },
            
            // Men's Dresses
            { id: 5, name: "Classic Suit", category: "men", price: 129.99, originalPrice: 179.99, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.7, reviews: 94, description: "A classic suit for formal occasions. Tailored for a perfect fit and made from high-quality materials." },
            { id: 6, name: "Casual Shirt", category: "men", price: 34.99, originalPrice: 49.99, image: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.4, reviews: 178, description: "A comfortable casual shirt for everyday wear. Available in multiple colors and patterns." },
            { id: 7, name: "Summer T-Shirt", category: "men", price: 19.99, originalPrice: 29.99, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.2, reviews: 265, description: "A lightweight and breathable t-shirt perfect for summer. Made from soft cotton for maximum comfort." },
            { id: 8, name: "Winter Jacket", category: "men", price: 89.99, originalPrice: 119.99, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.6, reviews: 132, description: "A warm and stylish winter jacket to keep you comfortable in cold weather. Features insulation and water resistance." },
            
            // Kids' Dresses
            { id: 9, name: "Girls Party Dress", category: "kids", price: 29.99, originalPrice: 39.99, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.5, reviews: 87, description: "A beautiful party dress for special occasions. Designed with comfort and style in mind for young girls." },
            { id: 10, name: "Boys Casual Outfit", category: "kids", price: 24.99, originalPrice: 34.99, image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.3, reviews: 76, description: "A comfortable and durable casual outfit for boys. Perfect for playtime and everyday activities." },
            { id: 11, name: "Baby Romper", category: "kids", price: 19.99, originalPrice: 29.99, image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.7, reviews: 98, description: "An adorable and comfortable romper for babies. Made from soft, hypoallergenic materials for sensitive skin." },
            { id: 12, name: "Kids Winter Set", category: "kids", price: 49.99, originalPrice: 69.99, image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.6, reviews: 64, description: "A warm and cozy winter set for kids. Includes a jacket and pants to keep them warm in cold weather." },
            
            // Summer Dresses
            { id: 13, name: "Beach Cover-Up", category: "summer", price: 24.99, originalPrice: 34.99, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.4, reviews: 112, description: "A stylish beach cover-up for summer days. Lightweight and perfect for throwing over your swimsuit." },
            { id: 14, name: "Linen Shirt", category: "summer", price: 39.99, originalPrice: 54.99, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.5, reviews: 89, description: "A breathable linen shirt perfect for hot summer days. Keeps you cool and comfortable while looking stylish." },
            { id: 15, name: "Summer Shorts", category: "summer", price: 29.99, originalPrice: 39.99, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.3, reviews: 156, description: "Comfortable and stylish shorts for summer. Perfect for casual outings and warm weather activities." },
            { id: 16, name: "Sun Hat", category: "summer", price: 19.99, originalPrice: 29.99, image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.6, reviews: 73, description: "A wide-brimmed sun hat to protect you from the sun. Stylish and functional for summer days outdoors." },
            
            // Winter Dresses
            { id: 17, name: "Wool Coat", category: "winter", price: 99.99, originalPrice: 149.99, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.7, reviews: 128, description: "A warm and stylish wool coat for winter. Provides excellent insulation against cold weather." },
            { id: 18, name: "Thermal Underwear", category: "winter", price: 24.99, originalPrice: 34.99, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.4, reviews: 95, description: "Thermal underwear to keep you warm in cold weather. Made from materials that trap body heat effectively." },
            { id: 19, name: "Winter Boots", category: "winter", price: 79.99, originalPrice: 109.99, image: "https://images.unsplash.com/photo-1542280756-74b2f55e73ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.8, reviews: 142, description: "Waterproof winter boots with insulation to keep your feet warm and dry. Perfect for snow and cold conditions." },
            { id: 20, name: "Knit Sweater", category: "winter", price: 44.99, originalPrice: 64.99, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.6, reviews: 167, description: "A cozy knit sweater for winter. Provides warmth while maintaining a stylish appearance." },
            { id: 21, name: "Winter Scarf", category: "winter", price: 19.99, originalPrice: 29.99, image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.5, reviews: 89, description: "A warm and stylish winter scarf. Made from soft materials to keep you comfortable in cold weather." },
            { id: 22, name: "Insulated Gloves", category: "winter", price: 24.99, originalPrice: 34.99, image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.7, reviews: 78, description: "Insulated gloves to keep your hands warm in winter. Features a non-slip grip for better handling." },
            { id: 23, name: "Fleece Jacket", category: "winter", price: 59.99, originalPrice: 79.99, image: "https://images.unsplash.com/photo-1548123378-bde4eca81d52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.4, reviews: 103, description: "A lightweight yet warm fleece jacket. Perfect for layering in cold weather conditions." },
            { id: 24, name: "Winter Beanie", category: "winter", price: 14.99, originalPrice: 24.99, image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80", rating: 4.6, reviews: 92, description: "A warm winter beanie to keep your head and ears protected from the cold. Available in multiple colors." }
        ];

        // Cart array to store added products
        let cart = [];

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            updateCartCount();
        });

        // Render products to the page
        function renderProducts() {
            const womenProductsContainer = document.getElementById('women-products');
            const menProductsContainer = document.getElementById('men-products');
            const kidsProductsContainer = document.getElementById('kids-products');
            const summerProductsContainer = document.getElementById('summer-products');
            const winterProductsContainer = document.getElementById('winter-products');
            
            // Clear existing content
            womenProductsContainer.innerHTML = '';
            menProductsContainer.innerHTML = '';
            kidsProductsContainer.innerHTML = '';
            summerProductsContainer.innerHTML = '';
            winterProductsContainer.innerHTML = '';
            
            // Render products by category
            products.forEach(product => {
                const productElement = createProductElement(product);
                
                if (product.category === 'women') {
                    womenProductsContainer.appendChild(productElement);
                } else if (product.category === 'men') {
                    menProductsContainer.appendChild(productElement);
                } else if (product.category === 'kids') {
                    kidsProductsContainer.appendChild(productElement);
                } else if (product.category === 'summer') {
                    summerProductsContainer.appendChild(productElement);
                } else if (product.category === 'winter') {
                    winterProductsContainer.appendChild(productElement);
                }
            });
        }

        // Create product card element
        function createProductElement(product) {
            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            
            const productElement = document.createElement('div');
            productElement.className = 'product-card';
            productElement.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                        <span class="discount">${discount}% off</span>
                    </div>
                    <div class="product-rating">
                        <div class="rating-stars">
                            ${generateStarRating(product.rating)}
                        </div>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="view-details" onclick="showProductDetail(${product.id})">Details</button>
                    </div>
                </div>
            `;
            
            return productElement;
        }

        // Generate star rating HTML
        function generateStarRating(rating) {
            let stars = '';
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 !== 0;
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            }
            
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<i class="far fa-star"></i>';
            }
            
            return stars;
        }

        // Add product to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                // Check if product already exists in cart
                const existingItem = cart.find(item => item.id === productId);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        quantity: 1,
                        size: 'M' // Default size
                    });
                }
                
                updateCartCount();
                showToast(`${product.name} added to cart!`);
            }
        }

        // Add to cart from detail page
        function addToCartFromDetail() {
            const productId = parseInt(document.getElementById('detail-title').getAttribute('data-id'));
            addToCart(productId);
        }

        // Remove product from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartCount();
            renderCartItems();
            showToast('Item removed from cart');
        }

        // Update quantity of a product in cart
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCartCount();
                    renderCartItems();
                }
            }
        }

        // Update cart count indicator
        function updateCartCount() {
            const cartCount = document.getElementById('cart-count');
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }

        // Render cart items
        function renderCartItems() {
            const cartItemsContainer = document.getElementById('cart-items-container');
            const orderSummaryContainer = document.getElementById('order-summary');
            
            // Clear existing content
            cartItemsContainer.innerHTML = '';
            orderSummaryContainer.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 40px;">Your cart is empty</p>';
                orderSummaryContainer.innerHTML = '<p>No items in cart</p>';
                return;
            }
            
            let subtotal = 0;
            
            // Render each cart item
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h3 class="cart-item-name">${item.name}</h3>
                        <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity} = $${itemTotal.toFixed(2)}</div>
                        <div class="cart-item-actions">
                            <div class="quantity-control">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                        </div>
                    </div>
                `;
                
                cartItemsContainer.appendChild(cartItemElement);
            });
            
            // Calculate order summary
            const shipping = subtotal > 50 ? 0 : 5.99;
            const tax = subtotal * 0.08;
            const total = subtotal + shipping + tax;
            
            // Render order summary
            orderSummaryContainer.innerHTML = `
                <p>Subtotal: $${subtotal.toFixed(2)}</p>
                <p>Shipping: $${shipping.toFixed(2)}</p>
                <p>Tax: $${tax.toFixed(2)}</p>
                <hr>
                <p><strong>Total: $${total.toFixed(2)}</strong></p>
            `;
        }

        // Show product detail
        function showProductDetail(productId) {
            const product = products.find(p => p.id === productId);
            if (product) {
                const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                
                document.getElementById('detail-title').textContent = product.name;
                document.getElementById('detail-title').setAttribute('data-id', product.id);
                document.getElementById('detail-current-price').textContent = `$${product.price.toFixed(2)}`;
                document.getElementById('detail-original-price').textContent = `$${product.originalPrice.toFixed(2)}`;
                document.getElementById('detail-discount').textContent = `${discount}% off`;
                document.getElementById('detail-description').textContent = product.description;
                document.getElementById('detail-main-img').src = product.image;
                
                showPage('product-detail-page');
            }
        }

        // Change product image in detail view
        function changeImage(thumbnail, imageUrl) {
            document.getElementById('detail-main-img').src = imageUrl;
            
            // Update active thumbnail
            const thumbnails = document.querySelectorAll('.thumbnail');
            thumbnails.forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
        }

        // Select size option
        function selectSize(element) {
            const options = document.querySelectorAll('.size-option');
            options.forEach(opt => opt.classList.remove('selected'));
            element.classList.add('selected');
        }

        // Show a page and hide others
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page-container');
            pages.forEach(page => page.style.display = 'none');
            
            // Show the requested page
            document.getElementById(pageId).style.display = 'block';
            
            // Special handling for certain pages
            if (pageId === 'cart-page') {
                renderCartItems();
            } else if (pageId === 'checkout-page') {
                renderCartItems();
            }
            
            // Scroll to top
            window.scrollTo(0, 0);
        }

        // Show category products
        function showCategory(category) {
            // Create a temporary category page
            const categoryPage = document.createElement('div');
            categoryPage.className = 'page-container';
            categoryPage.innerHTML = `
                <div class="category-header">
                    <h2 class="category-title">${category.charAt(0).toUpperCase() + category.slice(1)} Collection</h2>
                    <p class="category-description">Discover our latest ${category} fashion collection</p>
                </div>
                <div class="products" id="category-products"></div>
            `;
            
            // Remove any existing category page
            const existingCategoryPage = document.getElementById('category-page');
            if (existingCategoryPage) {
                existingCategoryPage.remove();
            }
            
            categoryPage.id = 'category-page';
            document.querySelector('.container').appendChild(categoryPage);
            
            // Render category products
            const categoryProducts = products.filter(p => p.category === category);
            const productsContainer = document.getElementById('category-products');
            
            if (categoryProducts.length === 0) {
                productsContainer.innerHTML = '<p style="text-align: center; padding: 40px;">No products found in this category</p>';
            } else {
                categoryProducts.forEach(product => {
                    productsContainer.appendChild(createProductElement(product));
                });
            }
            
            showPage('category-page');
        }

        // Handle search
        function handleSearch() {
            const query = document.getElementById('search-input').value.trim().toLowerCase();
            
            if (query === '') {
                showToast('Please enter a search term');
                return;
            }
            
            // Filter products based on search query
            const searchResults = products.filter(product => 
                product.name.toLowerCase().includes(query) || 
                product.description.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
            
            // Update search results page
            document.getElementById('search-query-display').innerHTML = `Search results for: <span class="highlight">${query}</span>`;
            
            const resultsContainer = document.getElementById('search-results-container');
            resultsContainer.innerHTML = '';
            
            if (searchResults.length === 0) {
                resultsContainer.innerHTML = '<p style="text-align: center; padding: 40px;">No products found matching your search</p>';
            } else {
                searchResults.forEach(product => {
                    resultsContainer.appendChild(createProductElement(product));
                });
            }
            
            showPage('search-results-page');
        }

        // Buy now function
        function buyNow() {
            const productId = parseInt(document.getElementById('detail-title').getAttribute('data-id'));
            addToCart(productId);
            showPage('checkout-page');
        }

        // Place order function
        function placeOrder() {
            // In a real application, you would process the order here
            // For this demo, we'll just show a confirmation
            
            // Clear the cart
            cart = [];
            updateCartCount();
            
            showPage('order-confirmation-page');
        }

        // Toggle dark mode
        function toggleDarkMode() {
            document.body.classList.toggle('dark-mode');
            const modeIcon = document.querySelector('.btn-mode i');
            
            if (document.body.classList.contains('dark-mode')) {
                modeIcon.className = 'fas fa-sun';
                localStorage.setItem('darkMode', 'enabled');
            } else {
                modeIcon.className = 'fas fa-moon';
                localStorage.setItem('darkMode', 'disabled');
            }
        }

        // Check for saved dark mode preference
        if (localStorage.getItem('darkMode') === 'enabled') {
            document.body.classList.add('dark-mode');
            document.querySelector('.btn-mode i').className = 'fas fa-sun';
        }

        // Show toast notification
        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.style.animation = 'none';
            setTimeout(() => {
                toast.style.animation = 'toastIn 0.3s ease, toastOut 0.3s ease 2.7s';
            }, 10);
        }
    
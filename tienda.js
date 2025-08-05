document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('.theme-text');
    const body = document.body;

    // Get modal elements
    const sizeModal = document.getElementById('size-modal');
    const closeModalButtons = document.querySelectorAll('.close-button'); // For size modal
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductPrice = document.getElementById('modal-product-price');
    const sizeOptionsContainer = document.getElementById('size-options');
    const addToCartModalBtn = document.getElementById('add-to-cart-modal-btn');
    const cartCountSpan = document.getElementById('cart-count');

    // Custom Alert Modal elements
    const customAlertModal = document.getElementById('custom-alert-modal');
    const customAlertMessage = document.getElementById('custom-alert-message');
    const customAlertOkBtn = document.getElementById('custom-alert-ok-btn');
    const closeAlertButton = document.querySelector('.close-button-alert');

    // Shopping Cart View Modal elements
    const cartViewModal = document.getElementById('cart-view-modal');
    const closeCartViewButton = document.querySelector('.close-button-cart');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalSpan = document.getElementById('cart-total');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Filter Modal elements
    const filterOptionsLink = document.getElementById('filter-options-link');
    const filterModal = document.getElementById('filter-modal');
    const closeFilterButton = document.querySelector('.close-button-filter');
    const stylesOptionsContainer = document.getElementById('styles-options-container');
    const brandsOptionsContainer = document.getElementById('brands-options-container');
    const filterApplyBtn = document.getElementById('filter-apply-btn');


    let currentProduct = {}; // To store the product being added to cart
    let selectedSize = null; // To store the selected size

    // Available shoe sizes (can be fetched from a database in a real application)
    const availableSizes = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

    // Data for filter options, mirroring the aside bar content
    const filterOptions = {
        Estilos: [
            'Sneakers', 'Zapatillas', 'Retro-Style', 'New Casual', 'Running',
            'Exclusivas', 'Collabs', 'DROPS', 'Otros'
        ],
        Marcas: [
            'Nike', 'Puma', 'Adidas', 'New Balance', 'Reebok', 'Skechers', 'Vans', 'ASICS', 'Converse', 'Under Armour', 'Otras'
        ]
    };

    // Function to set the theme and update button text/icon
    function setTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-theme');
            body.classList.remove('light-theme');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun'); // Sun icon for dark mode
            themeText.textContent = 'Modo Claro'; // Text for dark mode
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.add('light-theme');
            body.classList.remove('dark-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon'); // Moon icon for light mode
            themeText.textContent = 'Modo Oscuro'; // Text for light mode
            localStorage.setItem('theme', 'light');
        }
    }

    // Function to show custom alert modal
    function showCustomAlert(message) {
        customAlertMessage.textContent = message;
        customAlertModal.style.display = 'flex';
    }

    // Function to hide custom alert modal
    function hideCustomAlert() {
        customAlertModal.style.display = 'none';
    }

    // Check for saved theme in localStorage on page load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // If no saved theme, check user's system preference
        setTheme('dark');
    } else {
        // Default to light theme if no preference found
        setTheme('light');
    }

    // Event listener for the theme toggle button
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    });

    // --- Your existing JavaScript code for sublist toggling ---

    // Get all list items that could precede a sublista
    const parentListItems = document.querySelectorAll('.barra ul li');

    parentListItems.forEach(item => {
        const sublista = item.nextElementSibling;

        // Ensure there is a sublista and it has the class 'sublista'
        if (sublista && sublista.classList.contains('sublista')) {
            const wrapper = document.createElement('div');
            wrapper.classList.add('menu-item-wrapper');

            item.parentNode.insertBefore(wrapper, item);
            wrapper.appendChild(item);
            wrapper.appendChild(sublista);

            const showSublista = () => {
                sublista.style.display = 'block';
            };

            const hideSublista = () => {
                sublista.style.display = 'none';
            };

            wrapper.addEventListener('mouseenter', showSublista);
            wrapper.addEventListener('mouseleave', hideSublista);

            item.addEventListener('click', (event) => {
                event.preventDefault(); // Prevent default link behavior if li contains a link
                if (sublista.style.display === 'none' || sublista.style.display === '') {
                    showSublista();
                } else {
                    hideSublista();
                }
            });
        }
    });

    // JavaScript for the newsletter subscription
    const subscribeButton = document.getElementById('subscribirse');
    if (subscribeButton) {
        subscribeButton.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent form submission for this example
            const emailInput = document.getElementById('email');
            const genderSelect = document.getElementById('genero');
            const ageCheckbox = document.getElementById('edad');
            const termsCheckbox = document.getElementById('terminos');

            if (emailInput.value && genderSelect.value && ageCheckbox.checked && termsCheckbox.checked) {
                showCustomAlert('¡Gracias por suscribirte!');
                // Here you would typically send the data to a server
            } else {
                showCustomAlert('Por favor, completa todos los campos y acepta los términos.');
            }
        });
    }

    // Cart functionality
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

    function updateCartCount() {
        cartCountSpan.textContent = cart.length;
    }

    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
    }

    function renderCartItems() {
        cartItemsList.innerHTML = ''; // Clear previous items
        let totalAmount = 0;

        if (cart.length === 0) {
            const noItemsMessage = document.createElement('li');
            noItemsMessage.textContent = 'Tu cesta está vacía.';
            cartItemsList.appendChild(noItemsMessage);
        } else {
            cart.forEach((item, index) => {
                const cartItemDiv = document.createElement('li');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-thumbnail">
                        <span>${item.name} (Talla: ${item.size})</span>
                    </div>
                    <div class="cart-item-price">$${item.price.toLocaleString('es-CO')} COP</div>
                    <button class="remove-item-btn" data-index="${index}">&times;</button>
                `;
                cartItemsList.appendChild(cartItemDiv);
                totalAmount += item.price;
            });
        }

        cartTotalSpan.textContent = `$${totalAmount.toLocaleString('es-CO')} COP`;

        // Add event listeners for remove buttons after rendering
        document.querySelectorAll('.remove-item-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const indexToRemove = parseInt(event.target.dataset.index);
                cart.splice(indexToRemove, 1); // Remove item from array
                saveCart();
                updateCartCount();
                renderCartItems(); // Re-render cart
            });
        });
    }

    // Initialize cart count on page load
    updateCartCount();

    // Event listeners for "Agregar al carrito" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productName = event.target.dataset.productName;
            const productPrice = parseFloat(event.target.dataset.productPrice);
            const productImage = event.target.dataset.productImage; // Get the image URL

            currentProduct = { name: productName, price: productPrice, image: productImage };
            selectedSize = null; // Reset selected size

            modalProductName.textContent = productName;
            modalProductPrice.textContent = `$${productPrice.toLocaleString('es-CO')} COP`; // Format currency

            // Clear previous size options and render new ones
            sizeOptionsContainer.innerHTML = '';
            availableSizes.forEach(size => {
                const sizeBtn = document.createElement('button');
                sizeBtn.textContent = size;
                sizeBtn.classList.add('size-option-btn');
                sizeBtn.addEventListener('click', () => {
                    // Remove 'selected' class from all size buttons
                    document.querySelectorAll('.size-option-btn').forEach(btn => {
                        btn.classList.remove('selected');
                    });
                    // Add 'selected' class to the clicked button
                    sizeBtn.classList.add('selected');
                    selectedSize = size;
                });
                sizeOptionsContainer.appendChild(sizeBtn);
            });

            sizeModal.style.display = 'flex'; // Show the modal
        });
    });

    // Close size modal when close button or outside click
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            sizeModal.style.display = 'none';
        });
    });

    window.addEventListener('click', (event) => {
        if (event.target == sizeModal) {
            sizeModal.style.display = 'none';
        }
        if (event.target == customAlertModal) {
            hideCustomAlert();
        }
        if (event.target == cartViewModal) {
            cartViewModal.style.display = 'none';
        }
        if (event.target == filterModal) { // Close filter modal on outside click
            filterModal.style.display = 'none';
        }
    });

    // Add to cart from modal button
    addToCartModalBtn.addEventListener('click', () => {
        if (selectedSize) {
            const itemToAdd = {
                name: currentProduct.name,
                price: currentProduct.price,
                size: selectedSize,
                image: currentProduct.image // Add image to the item
            };
            cart.push(itemToAdd);
            saveCart();
            updateCartCount();
            sizeModal.style.display = 'none';
            showCustomAlert(`"${currentProduct.name}" (Talla: ${selectedSize}) ha sido añadido a tu cesta.`);
        } else {
            showCustomAlert('Por favor, selecciona una talla.');
        }
    });

    // Event listener for custom alert OK button
    customAlertOkBtn.addEventListener('click', hideCustomAlert);
    closeAlertButton.addEventListener('click', hideCustomAlert);

    // Functionality for the "Mi Cesta" link
    const miCestaLink = document.getElementById('micesta');
    if (miCestaLink) {
        miCestaLink.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            renderCartItems(); // Render items in the cart view modal
            cartViewModal.style.display = 'flex'; // Show the cart view modal
        });
    }

    // Close cart view modal
    closeCartViewButton.addEventListener('click', () => {
        cartViewModal.style.display = 'none';
    });

    // Clear Cart button functionality
    clearCartBtn.addEventListener('click', () => {
        cart = []; // Empty the cart array
        saveCart();
        updateCartCount();
        renderCartItems(); // Re-render to show empty cart
        showCustomAlert('Tu cesta ha sido vaciada.');
    });

    // Checkout button functionality (placeholder)
    checkoutBtn.addEventListener('click', () => {
        showCustomAlert('¡Gracias por tu compra! (Funcionalidad de pago no implementada)');
        // Here you would typically redirect to a checkout page or process the order.
        cart = []; // Optionally clear cart after checkout
        saveCart();
        updateCartCount();
        renderCartItems();
        cartViewModal.style.display = 'none';
    });

    // --- Filter Modal Functionality ---

    // Function to populate the filter modal with checkboxes
    function populateFilterModal() {
        stylesOptionsContainer.innerHTML = ''; // Clear existing styles
        brandsOptionsContainer.innerHTML = ''; // Clear existing brands

        // Populate Styles
        filterOptions.Estilos.forEach(style => {
            const checkboxItem = document.createElement('div');
            checkboxItem.classList.add('checkbox-item');
            checkboxItem.innerHTML = `
                <input type="checkbox" id="style-${style.replace(/\s+/g, '-')}" value="${style}">
                <label for="style-${style.replace(/\s+/g, '-')}" class="checkbox-label">${style}</label>
            `;
            stylesOptionsContainer.appendChild(checkboxItem);
        });

        // Populate Brands
        filterOptions.Marcas.forEach(brand => {
            const checkboxItem = document.createElement('div');
            checkboxItem.classList.add('checkbox-item');
            checkboxItem.innerHTML = `
                <input type="checkbox" id="brand-${brand.replace(/\s+/g, '-')}" value="${brand}">
                <label for="brand-${brand.replace(/\s+/g, '-')}" class="checkbox-label">${brand}</label>
            `;
            brandsOptionsContainer.appendChild(checkboxItem);
        });
    }

    // Event listener for "Opciones" link to open filter modal
    if (filterOptionsLink) {
        filterOptionsLink.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            populateFilterModal(); // Populate options before showing
            filterModal.style.display = 'flex'; // Show the filter modal
        });
    }

    // Close filter modal when close button is clicked
    if (closeFilterButton) {
        closeFilterButton.addEventListener('click', () => {
            filterModal.style.display = 'none';
        });
    }

    // Event listener for "Filtrar" button in the filter modal
    if (filterApplyBtn) {
        filterApplyBtn.addEventListener('click', () => {
            const selectedStyles = [];
            document.querySelectorAll('#styles-options-container input[type="checkbox"]:checked').forEach(checkbox => {
                selectedStyles.push(checkbox.value);
            });

            const selectedBrands = [];
            document.querySelectorAll('#brands-options-container input[type="checkbox"]:checked').forEach(checkbox => {
                selectedBrands.push(checkbox.value);
            });

            // Construct URL parameters
            const params = new URLSearchParams();
            if (selectedStyles.length > 0) {
                params.append('styles', selectedStyles.join(','));
            }
            if (selectedBrands.length > 0) {
                params.append('brands', selectedBrands.join(','));
            }

            // Redirect to compras.html with filter parameters
            window.location.href = `compras.html?${params.toString()}`;
        });
    }
});
(function () {
  "use strict";

  const CART_KEY = "nkxus_cart";

  function getCart() {
    try {
      const savedCart = localStorage.getItem(CART_KEY);

      return savedCart
        ? JSON.parse(savedCart)
        : [];
    } catch (error) {
      console.error("Unable to read cart:", error);
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(
      CART_KEY,
      JSON.stringify(cart)
    );

    updateCartCount();
    renderCartDrawer();
  }

  function cleanPrice(price) {
    if (price === undefined || price === null) {
      return 0;
    }

    const cleaned = String(price)
      .replace(/[₹$,\s]/g, "");

    return Number(cleaned) || 0;
  }

  function formatCurrency(amount) {
    return "₹" + Number(amount).toFixed(2);
  }

  function getTotalItemCount(cart) {
    return cart.reduce(function (total, item) {
      return total + Number(item.cartQuantity || 1);
    }, 0);
  }

  function getCartTotal(cart) {
    return cart.reduce(function (total, item) {
      const price = cleanPrice(item.price);
      const cartQuantity = Number(item.cartQuantity || 1);

      return total + price * cartQuantity;
    }, 0);
  }

  function updateCartCount() {
    const cart = getCart();
    const totalItems = getTotalItemCount(cart);

    document
      .querySelectorAll(
        "#cartCount, #headerCartCount, .cart-count"
      )
      .forEach(function (element) {
        element.textContent = totalItems;

        element.style.display =
          totalItems > 0
            ? "inline-flex"
            : "none";
      });
  }

  function createProductId(
    serviceName,
    packageName,
    quantity,
    pageUrl
  ) {
    return [
      serviceName,
      packageName,
      quantity,
      pageUrl
    ]
      .join("-")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function getSelectedProduct(button) {
    const pricingCard =
      button.closest(".pricing-card") || document;

    const activeTab =
      pricingCard.querySelector(".pricing-tab.active") ||
      document.querySelector(".pricing-tab.active");

    const activeQuantity =
      pricingCard.querySelector(".qty-btn.active") ||
      document.querySelector(".qty-btn.active");

    const priceElement =
      pricingCard.querySelector("#salePrice") ||
      document.getElementById("salePrice");

    const pageHeading =
      document.querySelector("[data-service-name]") ||
      document.querySelector("h1");

    const serviceName =
      button.dataset.service ||
      document.body.dataset.service ||
      (
        pageHeading
          ? pageHeading.textContent.trim()
          : document.title
      );

    const packageName =
      button.dataset.package ||
      (
        activeTab
          ? activeTab.textContent.trim()
          : "Standard Package"
      );

    const quantity =
      button.dataset.quantity ||
      (
        activeQuantity
          ? activeQuantity.dataset.qty ||
            activeQuantity.textContent
              .trim()
              .replace(/[^\d]/g, "")
          : "1"
      );

    const price =
      button.dataset.price ||
      (
        priceElement
          ? priceElement.textContent.trim()
          : "0"
      );

    const pageUrl = window.location.pathname;

    return {
      id: createProductId(
        serviceName,
        packageName,
        quantity,
        pageUrl
      ),
      serviceName: serviceName,
      packageName: packageName,
      quantity: quantity,
      price: price,
      cartQuantity: 1,
      pageUrl: pageUrl
    };
  }

  function addToCart(button) {
    const cart = getCart();
    const product = getSelectedProduct(button);

    const existingItem = cart.find(function (item) {
      return item.id === product.id;
    });

    if (existingItem) {
      existingItem.cartQuantity =
        Number(existingItem.cartQuantity || 1) + 1;
    } else {
      cart.push(product);
    }

    saveCart(cart);
    showAddedMessage(button);
    openCart();
  }

  function showAddedMessage(button) {
    if (!button) return;

    const originalText =
      button.dataset.originalText ||
      button.innerHTML;

    button.dataset.originalText = originalText;
    button.innerHTML = "✓ Added to Cart";
    button.classList.add("added-to-cart");
    button.disabled = true;

    setTimeout(function () {
      button.innerHTML = originalText;
      button.classList.remove("added-to-cart");
      button.disabled = false;
    }, 1400);
  }

  function getPlatformIcon(serviceName) {
    const name = String(serviceName || "").toLowerCase();

    if (name.includes("instagram")) return "📸";
    if (name.includes("tiktok")) return "♪";
    if (name.includes("youtube")) return "▶";
    if (name.includes("linkedin")) return "in";
    if (name.includes("facebook")) return "f";

    return "🚀";
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value || "");
    return div.innerHTML;
  }

  function renderCartDrawer() {
    const itemsContainer =
      document.getElementById("addedCartItems");

    const emptySection =
      document.getElementById("emptyCartSection");

    const totalItemsElement =
      document.getElementById("totalItems");

    const cartTotalElement =
      document.getElementById("cartTotal");

    const clearButton =
      document.getElementById("clearCartButton");

    const checkoutButton =
      document.getElementById("checkoutButton");

    if (
      !itemsContainer ||
      !emptySection ||
      !totalItemsElement ||
      !cartTotalElement
    ) {
      return;
    }

    const cart = getCart();
    const totalCount = getTotalItemCount(cart);
    const totalPrice = getCartTotal(cart);

    itemsContainer.innerHTML = "";

    totalItemsElement.textContent =
      totalCount === 1
        ? "1 item"
        : totalCount + " items";

    cartTotalElement.textContent =
      formatCurrency(totalPrice);

    if (clearButton) {
      clearButton.disabled = cart.length === 0;
    }

    if (checkoutButton) {
      checkoutButton.disabled = cart.length === 0;
    }

    if (cart.length === 0) {
      emptySection.classList.add("show");
      itemsContainer.style.display = "none";
      return;
    }

    emptySection.classList.remove("show");
    itemsContainer.style.display = "flex";

    cart.forEach(function (item) {
      const itemElement =
        document.createElement("article");

      itemElement.className = "drawer-cart-item";

      const cartQuantity =
        Number(item.cartQuantity || 1);

      const itemTotal =
        cleanPrice(item.price) * cartQuantity;

      itemElement.innerHTML = `
        <div class="drawer-cart-icon">
          ${getPlatformIcon(item.serviceName)}
        </div>

        <div class="drawer-cart-info">
          <h3>
            ${escapeHtml(item.serviceName || "NKXUS Service")}
          </h3>

          <p class="drawer-package-name">
            ${escapeHtml(item.packageName || "Standard Package")}
          </p>

          <span class="drawer-service-quantity">
            Service quantity:
            ${escapeHtml(item.quantity || "1")}
          </span>

          <div class="drawer-item-bottom">
            <div class="drawer-quantity-control">
              <button
                type="button"
                class="drawer-quantity-button decrease-cart-item"
                data-id="${escapeHtml(item.id)}"
              >
                −
              </button>

              <span class="drawer-quantity-number">
                ${cartQuantity}
              </span>

              <button
                type="button"
                class="drawer-quantity-button increase-cart-item"
                data-id="${escapeHtml(item.id)}"
              >
                +
              </button>
            </div>

            <div class="drawer-price-area">
              <span class="drawer-price">
                ${formatCurrency(itemTotal)}
              </span>

              <button
                type="button"
                class="drawer-remove-button remove-cart-item"
                data-id="${escapeHtml(item.id)}"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      `;

      itemsContainer.appendChild(itemElement);
    });
  }

  function changeCartQuantity(itemId, change) {
    const cart = getCart();

    const item = cart.find(function (cartItem) {
      return cartItem.id === itemId;
    });

    if (!item) return;

    item.cartQuantity =
      Number(item.cartQuantity || 1) +
      Number(change);

    if (item.cartQuantity <= 0) {
      const updatedCart = cart.filter(function (cartItem) {
        return cartItem.id !== itemId;
      });

      saveCart(updatedCart);
      return;
    }

    saveCart(cart);
  }

  function removeCartItem(itemId) {
    const updatedCart = getCart().filter(function (item) {
      return item.id !== itemId;
    });

    saveCart(updatedCart);
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);

    updateCartCount();
    renderCartDrawer();
  }

  function openCart() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");

    if (!drawer || !overlay) return;

    renderCartDrawer();

    drawer.classList.add("open");
    overlay.classList.add("open");

    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("cart-open");
  }

  function closeCart() {
    const drawer = document.getElementById("cartDrawer");
    const overlay = document.getElementById("cartOverlay");

    if (!drawer || !overlay) return;

    drawer.classList.remove("open");
    overlay.classList.remove("open");

    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cart-open");
  }

  document.addEventListener("click", function (event) {
    const addButton =
      event.target.closest(".btn-add-cart");

    const openButton =
      event.target.closest(
        "#openCartButton, .header-cart-btn"
      );

    const closeButton =
      event.target.closest("#closeCartButton");

    const overlay =
      event.target.closest("#cartOverlay");

    const increaseButton =
      event.target.closest(".increase-cart-item");

    const decreaseButton =
      event.target.closest(".decrease-cart-item");

    const removeButton =
      event.target.closest(".remove-cart-item");

    const clearButton =
      event.target.closest("#clearCartButton");

    const checkoutButton =
      event.target.closest("#checkoutButton");

    if (addButton) {
      event.preventDefault();
      addToCart(addButton);
      return;
    }

    if (openButton) {
      event.preventDefault();
      openCart();
      return;
    }

    if (closeButton || overlay) {
      closeCart();
      return;
    }

    if (increaseButton) {
      changeCartQuantity(
        increaseButton.dataset.id,
        1
      );
      return;
    }

    if (decreaseButton) {
      changeCartQuantity(
        decreaseButton.dataset.id,
        -1
      );
      return;
    }

    if (removeButton) {
      removeCartItem(removeButton.dataset.id);
      return;
    }

    if (clearButton) {
      if (getCart().length === 0) return;

      const confirmed = confirm(
        "Are you sure you want to clear your cart?"
      );

      if (confirmed) {
        clearCart();
      }

      return;
    }

    if (checkoutButton) {
      if (getCart().length === 0) {
        alert("Your cart is empty.");
        return;
      }

      window.location.href = "details.html";
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeCart();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();

    setTimeout(function () {
      updateCartCount();
      renderCartDrawer();
    }, 400);
  });

  window.addEventListener("storage", function (event) {
    if (event.key === CART_KEY) {
      updateCartCount();
      renderCartDrawer();
    }
  });

  window.openCart = openCart;
  window.closeCart = closeCart;
  window.addToCart = addToCart;
})();
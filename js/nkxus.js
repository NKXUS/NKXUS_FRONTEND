/* ============================================================
   NKXUS — Shared JavaScript
   Loads header, right-side cart drawer and footer on every page.
============================================================ */

(function () {
  "use strict";

  const CART_KEY = "nkxusCart";

  const AUTH_PAGES = [
    "signin.html",
    "sign-in.html",
    "signup.html",
    "sign-up.html"
  ];

  let cart = [];
  let currentPlatform = "instagram";

  /* ============================================================
     SUGGESTED CART PRODUCTS
  ============================================================ */

  const products = {
    instagram: [
      {
        id: "instagram-likes-1000",
        platform: "instagram",
        title: "1000 Premium Likes",
        quantityLabel: "1K",
        icon: "♡",
        price: 499,
        oldPrice: 999
      },
      {
        id: "instagram-followers-1000",
        platform: "instagram",
        title: "1000 Active Followers",
        quantityLabel: "1K",
        icon: "♙",
        price: 899,
        oldPrice: 1499
      },
      {
        id: "instagram-views-5000",
        platform: "instagram",
        title: "5000 Instagram Views",
        quantityLabel: "5K",
        icon: "◉",
        price: 399,
        oldPrice: 799
      }
    ],

    tiktok: [
      {
        id: "tiktok-followers-1000",
        platform: "tiktok",
        title: "1000 TikTok Followers",
        quantityLabel: "1K",
        icon: "♪",
        price: 999,
        oldPrice: 1699
      },
      {
        id: "tiktok-likes-2500",
        platform: "tiktok",
        title: "2500 TikTok Likes",
        quantityLabel: "2.5K",
        icon: "♡",
        price: 649,
        oldPrice: 1199
      },
      {
        id: "tiktok-views-10000",
        platform: "tiktok",
        title: "10000 TikTok Views",
        quantityLabel: "10K",
        icon: "▶",
        price: 399,
        oldPrice: 899
      }
    ],

    youtube: [
      {
        id: "youtube-subscribers-1000",
        platform: "youtube",
        title: "1000 YouTube Subscribers",
        quantityLabel: "1K",
        icon: "▶",
        price: 1999,
        oldPrice: 3499
      },
      {
        id: "youtube-views-5000",
        platform: "youtube",
        title: "5000 YouTube Views",
        quantityLabel: "5K",
        icon: "◉",
        price: 799,
        oldPrice: 1399
      },
      {
        id: "youtube-likes-1000",
        platform: "youtube",
        title: "1000 YouTube Likes",
        quantityLabel: "1K",
        icon: "♡",
        price: 549,
        oldPrice: 999
      }
    ],

    linkedin: [
      {
        id: "linkedin-followers-1000",
        platform: "linkedin",
        title: "1000 LinkedIn Followers",
        quantityLabel: "1K",
        icon: "in",
        price: 999,
        oldPrice: 1699
      },
      {
        id: "linkedin-likes-1000",
        platform: "linkedin",
        title: "1000 LinkedIn Post Likes",
        quantityLabel: "1K",
        icon: "♡",
        price: 699,
        oldPrice: 1199
      },
      {
        id: "linkedin-connections-1000",
        platform: "linkedin",
        title: "1000 LinkedIn Connections",
        quantityLabel: "1K",
        icon: "♙",
        price: 1499,
        oldPrice: 2499
      }
    ],

    facebook: [
      {
        id: "facebook-page-likes-1000",
        platform: "facebook",
        title: "1000 Facebook Page Likes",
        quantityLabel: "1K",
        icon: "f",
        price: 799,
        oldPrice: 1399
      },
      {
        id: "facebook-followers-1000",
        platform: "facebook",
        title: "1000 Facebook Followers",
        quantityLabel: "1K",
        icon: "♙",
        price: 899,
        oldPrice: 1499
      },
      {
        id: "facebook-post-likes-1000",
        platform: "facebook",
        title: "1000 Facebook Post Likes",
        quantityLabel: "1K",
        icon: "♡",
        price: 599,
        oldPrice: 999
      }
    ]
  };

  /* ============================================================
     COMPONENT LOADER
  ============================================================ */

  function inject(url, position) {
    return fetch(url)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Unable to load " + url);
        }

        return response.text();
      })
      .then(function (html) {
        document.body.insertAdjacentHTML(
          position === "start"
            ? "afterbegin"
            : "beforeend",
          html
        );
      })
      .catch(function (error) {
        console.error(error);
      });
  }

  function currentPage() {
    return window.location.pathname
      .split("/")
      .pop()
      .toLowerCase();
  }

  /* ============================================================
     GENERAL WEBSITE FUNCTIONS
  ============================================================ */

  function initGeneralWebsite() {
    /* SIGN-IN REDIRECT */

    const signInButton =
      document.querySelector(".auth-btn");

    if (signInButton) {
      signInButton.addEventListener(
        "click",
        function (event) {
          event.preventDefault();

          window.location.href =
            "dashboard.html";
        }
      );
    }

    /* DROPDOWN CLICK */

    document
      .querySelectorAll(".dropbtn")
      .forEach(function (button) {
        button.addEventListener(
          "click",
          function (event) {
            event.stopPropagation();

            const menu =
              button.nextElementSibling;

            if (!menu) {
              return;
            }

            const wasOpen =
              menu.classList.contains("open");

            document
              .querySelectorAll(".dropmenu")
              .forEach(function (item) {
                item.classList.remove("open");
              });

            if (!wasOpen) {
              menu.classList.add("open");
            }
          }
        );
      });

    document.addEventListener(
      "click",
      function () {
        document
          .querySelectorAll(".dropmenu")
          .forEach(function (menu) {
            menu.classList.remove("open");
          });
      }
    );

    document
      .querySelectorAll(".dropmenu")
      .forEach(function (menu) {
        menu.addEventListener(
          "click",
          function (event) {
            event.stopPropagation();
          }
        );
      });

    /* DESKTOP HOVER DROPDOWN */

    document
      .querySelectorAll(".drop")
      .forEach(function (drop) {
        if (window.innerWidth <= 768) {
          return;
        }

        let closeTimer;

        drop.addEventListener(
          "mouseenter",
          function () {
            clearTimeout(closeTimer);

            const menu =
              drop.querySelector(".dropmenu");

            if (menu) {
              menu.classList.add("open");
            }
          }
        );

        drop.addEventListener(
          "mouseleave",
          function () {
            const menu =
              drop.querySelector(".dropmenu");

            closeTimer = setTimeout(
              function () {
                if (menu) {
                  menu.classList.remove("open");
                }
              },
              250
            );
          }
        );
      });

    /* SIDE MENU */

    const menuButton =
      document.getElementById("menuBtn");

    const sideMenu =
      document.getElementById("sideMenu");

    const closeButton =
      document.getElementById("closeBtn");

    if (menuButton && sideMenu) {
      menuButton.addEventListener(
        "click",
        function () {
          sideMenu.classList.toggle("active");
        }
      );
    }

    if (closeButton && sideMenu) {
      closeButton.addEventListener(
        "click",
        function () {
          sideMenu.classList.remove("active");
        }
      );
    }

    if (sideMenu) {
      sideMenu
        .querySelectorAll("a")
        .forEach(function (link) {
          link.addEventListener(
            "click",
            function () {
              sideMenu.classList.remove("active");
            }
          );
        });
    }

    /* HAMBURGER MENU */

    const hamburgerButton =
      document.getElementById(
        "hamburgerBtn"
      );

    const hamburgerPanel =
      document.getElementById(
        "hamburgerPanel"
      );

    const hamburgerOverlay =
      document.getElementById(
        "hamburgerOverlay"
      );

    if (
      hamburgerButton &&
      hamburgerPanel
    ) {
      hamburgerButton.addEventListener(
        "click",
        function (event) {
          event.stopPropagation();

          if (
            hamburgerPanel.classList.contains(
              "open"
            )
          ) {
            window.closeHamburger();
            return;
          }

          hamburgerPanel.classList.add(
            "open"
          );

          hamburgerButton.classList.add(
            "open"
          );

          if (hamburgerOverlay) {
            hamburgerOverlay.classList.add(
              "open"
            );
          }

          if (sideMenu) {
            sideMenu.classList.remove(
              "active"
            );
          }
        }
      );
    }

    if (hamburgerOverlay) {
      hamburgerOverlay.addEventListener(
        "click",
        window.closeHamburger
      );
    }

    if (hamburgerPanel) {
      hamburgerPanel
        .querySelectorAll("a")
        .forEach(function (link) {
          link.addEventListener(
            "click",
            window.closeHamburger
          );
        });
    }

    /* READ MORE BUTTONS */

    document
      .querySelectorAll(".read-toggle")
      .forEach(function (button) {
        button.addEventListener(
          "click",
          function () {
            const card = button.closest(
              ".expand-card, .card"
            );

            if (!card) {
              return;
            }

            card.classList.toggle(
              "expanded"
            );

            button.textContent =
              card.classList.contains(
                "expanded"
              )
                ? "− Less"
                : "+ More";
          }
        );
      });

    /* STAR RATING */

    const stars =
      document.querySelectorAll(
        ".star-rating-row .star"
      );

    stars.forEach(function (star) {
      star.addEventListener(
        "mouseenter",
        function () {
          const value =
            parseInt(
              star.dataset.value,
              10
            );

          stars.forEach(function (item) {
            item.classList.toggle(
              "lit",
              parseInt(
                item.dataset.value,
                10
              ) <= value
            );
          });
        }
      );

      star.addEventListener(
        "mouseleave",
        function () {
          const ratingRow =
            document.querySelector(
              ".star-rating-row"
            );

          const selected =
            parseInt(
              ratingRow
                ? ratingRow.dataset
                    .selected || "0"
                : "0",
              10
            );

          stars.forEach(function (item) {
            item.classList.toggle(
              "lit",
              parseInt(
                item.dataset.value,
                10
              ) <= selected
            );
          });
        }
      );

      star.addEventListener(
        "click",
        function () {
          const row = star.closest(
            ".star-rating-row"
          );

          if (!row) {
            return;
          }

          row.dataset.selected =
            star.dataset.value;

          stars.forEach(function (item) {
            item.classList.toggle(
              "lit",
              parseInt(
                item.dataset.value,
                10
              ) <=
                parseInt(
                  star.dataset.value,
                  10
                )
            );
          });
        }
      );
    });
  }

  /* ============================================================
     HAMBURGER HELPERS
  ============================================================ */

  window.closeHamburger =
    function () {
      const panel =
        document.getElementById(
          "hamburgerPanel"
        );

      const overlay =
        document.getElementById(
          "hamburgerOverlay"
        );

      const button =
        document.getElementById(
          "hamburgerBtn"
        );

      if (panel) {
        panel.classList.remove("open");
      }

      if (overlay) {
        overlay.classList.remove("open");
      }

      if (button) {
        button.classList.remove("open");
      }
    };

  window.toggleMobGroup =
    function (button) {
      const links =
        button.nextElementSibling;

      if (!links) {
        return;
      }

      const wasOpen =
        links.classList.contains("open");

      document
        .querySelectorAll(
          ".mob-service-links"
        )
        .forEach(function (item) {
          item.classList.remove("open");
        });

      document
        .querySelectorAll(
          ".mob-service-title"
        )
        .forEach(function (item) {
          item.classList.remove(
            "expanded"
          );
        });

      if (!wasOpen) {
        links.classList.add("open");

        button.classList.add(
          "expanded"
        );
      }
    };

  /* ============================================================
     CART STORAGE
  ============================================================ */

  function loadCart() {
    try {
      const saved =
        localStorage.getItem(CART_KEY);

      const parsed =
        saved
          ? JSON.parse(saved)
          : [];

      return Array.isArray(parsed)
        ? parsed
        : [];
    } catch (error) {
      console.error(
        "Cart could not be loaded:",
        error
      );

      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
      );
    } catch (error) {
      console.error(
        "Cart could not be saved:",
        error
      );
    }

    renderCart();
    updateCartCount();
  }

  /* ============================================================
     PRICE HELPERS
  ============================================================ */

  function cleanPrice(value) {
    return (
      Number(
        String(value || "0").replace(
          /[₹$,\s]/g,
          ""
        )
      ) || 0
    );
  }

  function formatPrice(value) {
    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    ).format(Number(value) || 0);
  }

  /* ============================================================
     CART TOTALS
  ============================================================ */

  function totalQuantity() {
    return cart.reduce(
      function (total, item) {
        return (
          total +
          Number(item.quantity || 1)
        );
      },
      0
    );
  }

  function totalPrice() {
    return cart.reduce(
      function (total, item) {
        return (
          total +
          cleanPrice(item.price) *
            Number(item.quantity || 1)
        );
      },
      0
    );
  }

  function updateCartCount() {
    const count = totalQuantity();

    document
      .querySelectorAll(
        "#headerCartCount, #cartCount, .cart-count"
      )
      .forEach(function (element) {
        element.textContent = count;

        element.style.display =
          count > 0
            ? "inline-flex"
            : "none";
      });
  }

  /* ============================================================
     PLATFORM HELPERS
  ============================================================ */

  function detectPlatform(text) {
    const value =
      String(text || "").toLowerCase();

    if (
      value.includes("instagram")
    ) {
      return "instagram";
    }

    if (
      value.includes("tiktok")
    ) {
      return "tiktok";
    }

    if (
      value.includes("youtube")
    ) {
      return "youtube";
    }

    if (
      value.includes("linkedin")
    ) {
      return "linkedin";
    }

    if (
      value.includes("facebook")
    ) {
      return "facebook";
    }

    return "other";
  }

  function platformSymbol(platform) {
    if (platform === "instagram") {
      return "◎";
    }

    if (platform === "tiktok") {
      return "♪";
    }

    if (platform === "youtube") {
      return "▶";
    }

    if (platform === "linkedin") {
      return "in";
    }

    if (platform === "facebook") {
      return "f";
    }

    return "●";
  }

  /* ============================================================
     SUGGESTED PRODUCTS
  ============================================================ */

  function allProducts() {
    return Object.values(
      products
    ).flat();
  }

  function addSuggestedProduct(
    productId
  ) {
    const product =
      allProducts().find(
        function (item) {
          return (
            item.id === productId
          );
        }
      );

    if (!product) {
      return;
    }

    const existing =
      cart.find(function (item) {
        return (
          item.id === product.id
        );
      });

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    saveCart();
    renderSuggestions();
    openCart();
  }

  /* ============================================================
     CREATE PRODUCT FROM SERVICE PAGE
  ============================================================ */

  function createPageProduct(button) {
    const card =
      button.closest(
        ".pricing-card"
      ) || document;

    const activeTab =
      card.querySelector(
        ".pricing-tab.active"
      ) ||
      document.querySelector(
        ".pricing-tab.active"
      );

    const activeQuantity =
      card.querySelector(
        ".qty-btn.active"
      ) ||
      document.querySelector(
        ".qty-btn.active"
      );

    const priceElement =
      card.querySelector(
        "#salePrice"
      ) ||
      document.getElementById(
        "salePrice"
      );

    const heading =
      document.querySelector(
        "[data-service-name]"
      ) ||
      document.querySelector(
        ".hero h1"
      ) ||
      document.querySelector("h1");

    const serviceName =
      button.dataset.service ||
      document.body.dataset.service ||
      (
        heading
          ? heading.textContent.trim()
          : document.title
      );

    const packageName =
      button.dataset.package ||
      (
        activeTab
          ? activeTab.textContent.trim()
          : "Standard Package"
      );

    const serviceQuantity =
      button.dataset.quantity ||
      (
        activeQuantity
          ? activeQuantity.dataset.qty ||
            activeQuantity.textContent
              .replace(
                /[^\d]/g,
                ""
              )
          : "1"
      );

    const price =
      button.dataset.price ||
      (
        priceElement
          ? cleanPrice(
              priceElement.textContent
            )
          : 0
      );

    const platform =
      detectPlatform(serviceName);

    const id = [
      serviceName,
      packageName,
      serviceQuantity,
      window.location.pathname
    ]
      .join("-")
      .toLowerCase()
      .replace(
        /[^a-z0-9]+/g,
        "-"
      )
      .replace(
        /^-|-$/g,
        ""
      );

    return {
      id: id,
      platform: platform,
      title:
        serviceName +
        " - " +
        serviceQuantity,
      packageName: packageName,
      quantityLabel:
        serviceQuantity,
      icon:
        platformSymbol(platform),
      price: cleanPrice(price),
      oldPrice: cleanPrice(price),
      quantity: 1,
      pageUrl:
        window.location.pathname
    };
  }

  /* ============================================================
     ADD PRODUCT FROM SERVICE PAGE
  ============================================================ */

  function addPageProduct(button) {
    const product =
      createPageProduct(button);

    const existing =
      cart.find(function (item) {
        return (
          item.id === product.id
        );
      });

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push(product);
    }

    saveCart();

    const originalText =
      button.dataset.originalText ||
      button.innerHTML;

    button.dataset.originalText =
      originalText;

    button.innerHTML =
      "✓ Added to Cart";

    button.classList.add(
      "added-to-cart"
    );

    button.disabled = true;

    setTimeout(function () {
      button.innerHTML =
        originalText;

      button.classList.remove(
        "added-to-cart"
      );

      button.disabled = false;
    }, 1400);

    openCart();
  }

  /* ============================================================
     CHANGE CART QUANTITY
  ============================================================ */

  function changeQuantity(
    productId,
    amount
  ) {
    const item =
      cart.find(function (
        cartItem
      ) {
        return (
          cartItem.id === productId
        );
      });

    if (!item) {
      return;
    }

    item.quantity =
      Number(item.quantity || 1) +
      Number(amount);

    if (item.quantity <= 0) {
      cart =
        cart.filter(
          function (cartItem) {
            return (
              cartItem.id !==
              productId
            );
          }
        );
    }

    saveCart();
    renderSuggestions();
  }

  /* ============================================================
     REMOVE CART PRODUCT
  ============================================================ */

  function removeProduct(
    productId
  ) {
    cart =
      cart.filter(
        function (item) {
          return (
            item.id !== productId
          );
        }
      );

    saveCart();
    renderSuggestions();
  }

  /* ============================================================
     CLEAR CART
  ============================================================ */

  function clearCart() {
    cart = [];

    saveCart();
    renderSuggestions();
  }

  /* ============================================================
     OPEN CART DRAWER
  ============================================================ */

  function openCart() {
    const drawer =
      document.getElementById(
        "cartDrawer"
      );

    const overlay =
      document.getElementById(
        "cartOverlay"
      );

    if (!drawer || !overlay) {
      return;
    }

    renderCart();

    drawer.classList.add(
      "active"
    );

    overlay.classList.add(
      "active"
    );

    document.body.classList.add(
      "cart-open"
    );

    drawer.setAttribute(
      "aria-hidden",
      "false"
    );

    overlay.setAttribute(
      "aria-hidden",
      "false"
    );
  }

  /* ============================================================
     CLOSE CART DRAWER
  ============================================================ */

  function closeCart() {
    const drawer =
      document.getElementById(
        "cartDrawer"
      );

    const overlay =
      document.getElementById(
        "cartOverlay"
      );

    if (!drawer || !overlay) {
      return;
    }

    drawer.classList.remove(
      "active"
    );

    overlay.classList.remove(
      "active"
    );

    document.body.classList.remove(
      "cart-open"
    );

    drawer.setAttribute(
      "aria-hidden",
      "true"
    );

    overlay.setAttribute(
      "aria-hidden",
      "true"
    );
  }

  /* ============================================================
     RENDER CART PRODUCTS
  ============================================================ */

  function renderCart() {
    const itemsContainer =
      document.getElementById(
        "addedCartItems"
      );

    const emptySection =
      document.getElementById(
        "emptyCartSection"
      );

    const footer =
      document.getElementById(
        "cartDrawerFooter"
      );

    const clearButton =
      document.getElementById(
        "clearCartButton"
      );

    const checkoutButton =
      document.getElementById(
        "checkoutButton"
      );

    const totalItems =
      document.getElementById(
        "totalItems"
      );

    const cartTotal =
      document.getElementById(
        "cartTotal"
      );

    updateCartCount();

    if (
      !itemsContainer ||
      !emptySection ||
      !footer
    ) {
      return;
    }

    const count =
      totalQuantity();

    if (totalItems) {
      totalItems.textContent =
        count === 1
          ? "1 item"
          : count + " items";
    }

    if (cartTotal) {
      cartTotal.textContent =
        formatPrice(
          totalPrice()
        );
    }

    if (clearButton) {
      clearButton.disabled =
        cart.length === 0;
    }

    if (checkoutButton) {
      checkoutButton.disabled =
        cart.length === 0;
    }

    if (cart.length === 0) {
      emptySection.classList.remove(
        "hidden"
      );

      emptySection.classList.add(
        "show"
      );

      footer.classList.remove(
        "visible"
      );

      itemsContainer.innerHTML =
        "";

      return;
    }

    emptySection.classList.add(
      "hidden"
    );

    emptySection.classList.remove(
      "show"
    );

    footer.classList.add(
      "visible"
    );

    itemsContainer.innerHTML =
      cart
        .map(function (item) {
          return `
            <article class="cart-product">

              <div class="cart-product-icon">
                ${item.icon || "●"}
              </div>

              <div class="cart-product-details">

                <h4>
                  ${item.title}
                </h4>

                ${
                  item.packageName
                    ? `
                      <div class="cart-product-package">
                        ${item.packageName}
                      </div>
                    `
                    : ""
                }

                <div class="cart-product-price">
                  ${formatPrice(
                    cleanPrice(
                      item.price
                    ) *
                      Number(
                        item.quantity ||
                          1
                      )
                  )}
                </div>

              </div>

              <div class="cart-product-actions">

                <div class="quantity-control">

                  <button
                    type="button"
                    class="quantity-button decrease-button"
                    data-product-id="${item.id}"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span class="quantity-number">
                    ${Number(
                      item.quantity || 1
                    )}
                  </span>

                  <button
                    type="button"
                    class="quantity-button increase-button"
                    data-product-id="${item.id}"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>

                </div>

                <button
                  type="button"
                  class="remove-item-button"
                  data-product-id="${item.id}"
                  aria-label="Remove product"
                >
                  ×
                </button>

              </div>

            </article>
          `;
        })
        .join("");
  }

  /* ============================================================
     RENDER SERVICE SUGGESTIONS
  ============================================================ */

  function renderSuggestions() {
    const container =
      document.getElementById(
        "serviceSuggestions"
      );

    if (!container) {
      return;
    }

    const list =
      products[currentPlatform] ||
      [];

    container.innerHTML =
      list
        .map(function (product) {
          const exists =
            cart.some(
              function (item) {
                return (
                  item.id ===
                  product.id
                );
              }
            );

          return `
            <article class="shopping-option">

              <div class="option-icon">
                <span>
                  ${product.icon}
                </span>

                <small>
                  ${product.quantityLabel}
                </small>
              </div>

              <div class="option-information">

                <h3 class="option-title">
                  ${product.title}

                  <span class="option-platform">
                    ${platformSymbol(
                      product.platform
                    )}
                  </span>
                </h3>

                <div class="option-price">

                  ${formatPrice(
                    product.price
                  )}

                  <span class="option-old-price">
                    ${formatPrice(
                      product.oldPrice
                    )}
                  </span>

                </div>

              </div>

              <button
                type="button"
                class="add-item-button ${
                  exists
                    ? "added"
                    : ""
                }"
                data-product-id="${product.id}"
              >
                ${
                  exists
                    ? "Added"
                    : "+ Add"
                }
              </button>

            </article>
          `;
        })
        .join("");
  }

  /* ============================================================
     INITIALISE CART EVENTS
  ============================================================ */

  function initCart() {
    cart = loadCart();

    renderCart();
    renderSuggestions();
    updateCartCount();

    document.addEventListener(
      "click",
      function (event) {
        const addPageButton =
          event.target.closest(
            ".btn-add-cart"
          );

        const addSuggestedButton =
          event.target.closest(
            ".add-item-button"
          );

        const openButton =
          event.target.closest(
            "#openCartButton, #openCartPageButton, .header-cart-btn, .cart-button"
          );

        const closeButton =
          event.target.closest(
            "#closeCartButton"
          );

        const overlay =
          event.target.closest(
            "#cartOverlay"
          );

        const increaseButton =
          event.target.closest(
            ".increase-button"
          );

        const decreaseButton =
          event.target.closest(
            ".decrease-button"
          );

        const removeButton =
          event.target.closest(
            ".remove-item-button"
          );

        const clearButton =
          event.target.closest(
            "#clearCartButton"
          );

        const checkoutButton =
          event.target.closest(
            "#checkoutButton"
          );

        const platformTab =
          event.target.closest(
            ".platform-tab"
          );

        /* ADD FROM SERVICE PAGE */

        if (addPageButton) {
          event.preventDefault();

          addPageProduct(
            addPageButton
          );

          return;
        }

        /* ADD SUGGESTED PRODUCT */

        if (addSuggestedButton) {
          event.preventDefault();

          addSuggestedProduct(
            addSuggestedButton
              .dataset.productId
          );

          return;
        }

        /* OPEN CART */

        if (openButton) {
          event.preventDefault();

          openCart();

          return;
        }

        /* CLOSE CART */

        if (
          closeButton ||
          overlay
        ) {
          closeCart();

          return;
        }

        /* INCREASE QUANTITY */

        if (increaseButton) {
          changeQuantity(
            increaseButton
              .dataset.productId,
            1
          );

          return;
        }

        /* DECREASE QUANTITY */

        if (decreaseButton) {
          changeQuantity(
            decreaseButton
              .dataset.productId,
            -1
          );

          return;
        }

        /* REMOVE PRODUCT */

        if (removeButton) {
          removeProduct(
            removeButton
              .dataset.productId
          );

          return;
        }

        /* CLEAR CART */

        if (clearButton) {
          if (
            cart.length > 0 &&
            confirm(
              "Clear all cart items?"
            )
          ) {
            clearCart();
          }

          return;
        }

        /* CHECKOUT */

        if (checkoutButton) {
          if (cart.length > 0) {
            window.location.href =
              "details.html";
          }

          return;
        }

        /* PLATFORM TABS */

        if (platformTab) {
          document
            .querySelectorAll(
              ".platform-tab"
            )
            .forEach(
              function (tab) {
                tab.classList.remove(
                  "active"
                );
              }
            );

          platformTab.classList.add(
            "active"
          );

          currentPlatform =
            platformTab.dataset
              .platform ||
            "instagram";

          renderSuggestions();
        }
      }
    );

    /* ESCAPE KEY CLOSES CART */

    document.addEventListener(
      "keydown",
      function (event) {
        if (event.key === "Escape") {
          closeCart();
        }
      }
    );

    /* UPDATE BETWEEN BROWSER TABS */

    window.addEventListener(
      "storage",
      function (event) {
        if (
          event.key === CART_KEY
        ) {
          cart = loadCart();

          renderCart();
          renderSuggestions();
          updateCartCount();
        }
      }
    );
  }

  /* ============================================================
     GLOBAL FUNCTIONS
  ============================================================ */

  window.openCart = openCart;

  window.closeCart = closeCart;

  window.updateCartCount =
    updateCartCount;

  /* ============================================================
     START WEBSITE
  ============================================================ */

  document.addEventListener(
    "DOMContentLoaded",
    function () {
      const page =
        currentPage();

      const loaders = [];

      /*
        Do not load header and cart drawer
        on Sign In and Sign Up pages.
      */

      if (
        !AUTH_PAGES.includes(page)
      ) {
        loaders.push(
          inject(
            "includes/header.html",
            "start"
          )
        );

        loaders.push(
          inject(
            "includes/cart.html",
            "end"
          )
        );
      }

      /*
        Footer loads on all pages.
      */

      loaders.push(
        inject(
          "includes/footer.html",
          "end"
        )
      );

      /*
        Initialise everything only after
        header/cart/footer have loaded.
      */

      Promise.all(loaders).then(
        function () {
          initGeneralWebsite();

          if (
            !AUTH_PAGES.includes(
              page
            )
          ) {
            initCart();
          }
        }
      );
    }
  );
})();
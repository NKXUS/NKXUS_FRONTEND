document.addEventListener("DOMContentLoaded", function () {

  /* =========================================
     ELEMENTS
  ========================================= */

  const mobileMenuButton =
    document.getElementById("mobileMenuButton");

  const dashboardNavigation =
    document.getElementById("dashboardNavigation");

  const moreButton =
    document.getElementById("moreButton");

  const moreDropdown =
    document.getElementById("moreDropdown");

  const logoutButton =
    document.getElementById("logoutButton");

  const cardsButton =
    document.getElementById("cardsButton");

  const settingsButton =
    document.getElementById("settingsButton");

  const newOrderButton =
    document.getElementById("newOrderButton");

  const orderSearchInput =
    document.getElementById("orderSearchInput");

  const orderStatusFilter =
    document.getElementById("orderStatusFilter");

  const ordersTableBody =
    document.getElementById("ordersTableBody");

  const emptyOrders =
    document.getElementById("emptyOrders");

  const modalOverlay =
    document.getElementById("dashboardModalOverlay");

  const modalCloseButton =
    document.getElementById("modalCloseButton");

  const modalActionButton =
    document.getElementById("modalActionButton");

  const modalTitle =
    document.getElementById("modalTitle");

  const modalMessage =
    document.getElementById("modalMessage");

  const modalIcon =
    document.getElementById("modalIcon");

  const dashboardUserName =
    document.getElementById("dashboardUserName");


  /* =========================================
     USER NAME
  ========================================= */

  const storedUserName =
    localStorage.getItem("nkxusUserName");

  if (storedUserName && dashboardUserName) {
    dashboardUserName.textContent = storedUserName;
  }


  /* =========================================
     MOBILE MENU
  ========================================= */

  if (mobileMenuButton && dashboardNavigation) {

    mobileMenuButton.addEventListener(
      "click",
      function (event) {
        event.stopPropagation();

        dashboardNavigation.classList.toggle("open");

        const icon =
          mobileMenuButton.querySelector("i");

        if (dashboardNavigation.classList.contains("open")) {
          icon.className = "fa-solid fa-xmark";
        } else {
          icon.className = "fa-solid fa-bars";
        }
      }
    );

  }


  /* =========================================
     MORE DROPDOWN
  ========================================= */

  if (moreButton && moreDropdown) {

    moreButton.addEventListener(
      "click",
      function (event) {
        event.stopPropagation();
        moreDropdown.classList.toggle("open");
      }
    );

    moreDropdown.addEventListener(
      "click",
      function (event) {
        event.stopPropagation();
      }
    );

  }


  /* =========================================
     CLOSE MENUS OUTSIDE
  ========================================= */

  document.addEventListener(
    "click",
    function (event) {

      if (
        dashboardNavigation &&
        mobileMenuButton &&
        !dashboardNavigation.contains(event.target) &&
        !mobileMenuButton.contains(event.target)
      ) {
        dashboardNavigation.classList.remove("open");

        const icon =
          mobileMenuButton.querySelector("i");

        if (icon) {
          icon.className = "fa-solid fa-bars";
        }
      }

      if (
        moreDropdown &&
        moreButton &&
        !moreDropdown.contains(event.target) &&
        !moreButton.contains(event.target)
      ) {
        moreDropdown.classList.remove("open");
      }

    }
  );


  /* =========================================
     SCROLL TO ORDERS
  ========================================= */

  const sectionButtons =
    document.querySelectorAll("[data-section]");

  sectionButtons.forEach(function (button) {

    button.addEventListener(
      "click",
      function () {

        const sectionId =
          button.getAttribute("data-section");

        const section =
          document.getElementById(sectionId);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }

        if (dashboardNavigation) {
          dashboardNavigation.classList.remove("open");
        }

      }
    );

  });


  /* =========================================
     DASHBOARD MODAL
  ========================================= */

  function openModal(title, message, iconClass) {

    if (!modalOverlay) {
      return;
    }

    modalTitle.textContent = title;
    modalMessage.textContent = message;

    modalIcon.innerHTML =
      '<i class="' + iconClass + '"></i>';

    modalOverlay.classList.add("open");

    document.body.style.overflow = "hidden";
  }


  function closeModal() {

    if (!modalOverlay) {
      return;
    }

    modalOverlay.classList.remove("open");

    document.body.style.overflow = "";
  }


  if (cardsButton) {

    cardsButton.addEventListener(
      "click",
      function () {
        openModal(
          "Payment Cards",
          "Your saved payment methods and transaction options will appear here.",
          "fa-regular fa-credit-card"
        );
      }
    );

  }


  if (settingsButton) {

    settingsButton.addEventListener(
      "click",
      function () {
        openModal(
          "Account Settings",
          "Profile information, password and notification settings will appear here.",
          "fa-solid fa-gear"
        );
      }
    );

  }


  if (modalCloseButton) {
    modalCloseButton.addEventListener(
      "click",
      closeModal
    );
  }


  if (modalActionButton) {
    modalActionButton.addEventListener(
      "click",
      closeModal
    );
  }


  if (modalOverlay) {

    modalOverlay.addEventListener(
      "click",
      function (event) {

        if (event.target === modalOverlay) {
          closeModal();
        }

      }
    );

  }


  document.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Escape") {
        closeModal();

        if (moreDropdown) {
          moreDropdown.classList.remove("open");
        }
      }

    }
  );


  /* =========================================
     NEW ORDER BUTTON
  ========================================= */

  if (newOrderButton) {

    newOrderButton.addEventListener(
      "click",
      function () {

        const serviceCards =
          document.querySelector(".platform-grid");

        if (serviceCards) {
          serviceCards.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }

      }
    );

  }


  /* =========================================
     LOGOUT
  ========================================= */

  if (logoutButton) {

    logoutButton.addEventListener(
      "click",
      function () {

        localStorage.removeItem("nkxusLoggedIn");
        localStorage.removeItem("nkxusUserName");

        window.location.href = "signin.html";

      }
    );

  }


  /* =========================================
     ORDERS DATA

     Keep this empty for "No orders found".
     Later, backend orders can be inserted here.
  ========================================= */

  const orders = [];

  /*
  Example order:

  const orders = [
    {
      date: "16 Jun 2026",
      profile: "@nkxus",
      package: "1000 Instagram Followers",
      amount: "₹799",
      paidWith: "UPI",
      status: "completed"
    }
  ];
  */


  /* =========================================
     RENDER ORDERS
  ========================================= */

  function renderOrders() {

    if (!ordersTableBody || !emptyOrders) {
      return;
    }

    const searchValue =
      orderSearchInput
        ? orderSearchInput.value.trim().toLowerCase()
        : "";

    const statusValue =
      orderStatusFilter
        ? orderStatusFilter.value
        : "all";


    const filteredOrders =
      orders.filter(function (order) {

        const searchableText =
          (
            order.date +
            " " +
            order.profile +
            " " +
            order.package +
            " " +
            order.amount +
            " " +
            order.paidWith +
            " " +
            order.status
          ).toLowerCase();

        const matchesSearch =
          searchableText.includes(searchValue);

        const matchesStatus =
          statusValue === "all" ||
          order.status.toLowerCase() === statusValue;

        return matchesSearch && matchesStatus;

      });


    ordersTableBody.innerHTML = "";


    if (filteredOrders.length === 0) {
      emptyOrders.classList.add("show");
      return;
    }


    emptyOrders.classList.remove("show");


    filteredOrders.forEach(function (order) {

      const row =
        document.createElement("tr");

      row.innerHTML = `
        <td>${escapeHtml(order.date)}</td>
        <td>${escapeHtml(order.profile)}</td>
        <td>${escapeHtml(order.package)}</td>
        <td>${escapeHtml(order.amount)}</td>
        <td>${escapeHtml(order.paidWith)}</td>
        <td>
          <span class="status-badge status-${escapeHtml(order.status.toLowerCase())}">
            ${escapeHtml(order.status)}
          </span>
        </td>
      `;

      ordersTableBody.appendChild(row);

    });

  }


  /* =========================================
     PREVENT UNSAFE HTML
  ========================================= */

  function escapeHtml(value) {

    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  }


  /* =========================================
     SEARCH AND FILTER EVENTS
  ========================================= */

  if (orderSearchInput) {
    orderSearchInput.addEventListener(
      "input",
      renderOrders
    );
  }


  if (orderStatusFilter) {
    orderStatusFilter.addEventListener(
      "change",
      renderOrders
    );
  }


  /* =========================================
     INITIAL DISPLAY
  ========================================= */

  renderOrders();

});
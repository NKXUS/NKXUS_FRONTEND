document.addEventListener("DOMContentLoaded", () => {
  const baseItems = [
    { name: "1K likes", price: 14.99, icon: "fa-heart" },
    { name: "500 likes", price: 7.99, icon: "fa-heart" },
    { name: "500 premium views", price: 4.99, icon: "fa-eye" },
    { name: "100 premium likes", price: 6.99, icon: "fa-heart" }
  ];

  let addons = [];
  let discount = 0;
  let currentStep = 1;

  const detailsStep = document.getElementById("detailsStep");
  const selectionStep = document.getElementById("selectionStep");
  const paymentStep = document.getElementById("paymentStep");
  const progressSteps = document.querySelectorAll(".progress-step");

  const detailsForm = document.getElementById("detailsForm");
  const instagramInput = document.getElementById("instagramUsername");
  const emailInput = document.getElementById("emailAddress");

  const postCards = () => [...document.querySelectorAll(".post-card")];

  function money(value) {
    return `$${value.toFixed(2)}`;
  }

  function totalAmount() {
    const base = baseItems.reduce((sum, item) => sum + item.price, 0);
    const addonTotal = addons.reduce((sum, item) => sum + item.price, 0);
    return Math.max(0, base + addonTotal - discount);
  }

  function renderSummary(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;

    target.innerHTML = [...baseItems, ...addons].map(item => `
      <div class="summary-item">
        <span class="summary-name">
          <i class="fa-regular ${item.icon || "fa-circle"}"></i>
          ${item.name}
        </span>
        <strong>${money(item.price)}</strong>
      </div>
    `).join("");
  }

  function updateTotals() {
    const total = totalAmount();
    const ids = [
      "detailsSubtotal", "detailsTotal",
      "selectionSubtotal", "selectionTotal",
      "paymentSubtotal", "paymentTotal",
      "paymentButtonAmount", "cryptoPayAmount"
    ];

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = money(total);
    });

    renderSummary("detailsSummaryItems");
    renderSummary("selectionSummaryItems");
    renderSummary("paymentSummaryItems");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastText").textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function showStep(step) {
    currentStep = step;

    [detailsStep, selectionStep, paymentStep].forEach(section => {
      section.classList.remove("active");
    });

    if (step === 1) detailsStep.classList.add("active");
    if (step === 2) selectionStep.classList.add("active");
    if (step === 3) paymentStep.classList.add("active");

    progressSteps.forEach(item => {
      item.classList.toggle("active", Number(item.dataset.progress) === step);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cleanUsername(value) {
    return value.trim().replace(/^@/, "");
  }

  function validateDetails() {
    let valid = true;
    const username = cleanUsername(instagramInput.value);
    const email = emailInput.value.trim();

    document.getElementById("instagramError").textContent = "";
    document.getElementById("emailError").textContent = "";

    if (username.length < 2) {
      document.getElementById("instagramError").textContent = "Enter a valid Instagram username.";
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("emailError").textContent = "Enter a valid email address.";
      valid = false;
    }

    return valid;
  }

  detailsForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!validateDetails()) return;

    const username = `@${cleanUsername(instagramInput.value)}`;
    document.getElementById("selectionInstagramUsername").textContent = username;
    document.getElementById("selectedAccountsNames").textContent = username;
    document.getElementById("paymentAccountsNames").textContent = username;

    showStep(2);
  });

  document.getElementById("addBundleButton").addEventListener("click", () => {
    if (addons.some(item => item.name === "Recommended bundle")) {
      showToast("Bundle already added.");
      return;
    }

    addons.push({
      name: "Recommended bundle",
      price: 47.45,
      icon: "fa-box-open"
    });

    updateTotals();
    showToast("Recommended bundle added.");
  });

  document.getElementById("unlockButton").addEventListener("click", () => {
    showToast("Choose an exclusive offer below.");
  });

  document.getElementById("clearAddonsButton").addEventListener("click", () => {
    addons = [];
    discount = 0;
    updateTotals();
    showToast("Add-ons cleared.");
  });

  document.addEventListener("click", event => {
    const post = event.target.closest(".post-card");
    if (post) {
      post.classList.toggle("selected");
      document.getElementById("instagramSelectedCount").textContent =
        postCards().filter(card => card.classList.contains("selected")).length;
      document.getElementById("selectionMessage").textContent = "";
    }

    const exclusiveButton = event.target.closest(".exclusive-add-button");
    if (exclusiveButton) {
      const name = exclusiveButton.dataset.addonName;
      const price = Number(exclusiveButton.dataset.addonPrice);

      if (addons.some(item => item.name === name)) {
        showToast("Offer already added.");
        return;
      }

      addons.push({ name, price, icon: "fa-gem" });
      updateTotals();
      showToast(`${name} added.`);
    }

    const cryptoOption = event.target.closest(".crypto-option");
    if (cryptoOption) {
      document.querySelectorAll(".crypto-option").forEach(option => {
        option.classList.remove("selected");
      });
      cryptoOption.classList.add("selected");
    }
  });

  document.getElementById("loadMorePostsButton").addEventListener("click", () => {
    showToast("No more posts available in this demo.");
  });

  document.getElementById("continuePaymentButton").addEventListener("click", () => {
    const selected = postCards().filter(card => card.classList.contains("selected")).length;

    if (selected === 0) {
      document.getElementById("selectionMessage").textContent =
        "Please select at least one Instagram post.";
      return;
    }

    showStep(3);
  });

  document.querySelectorAll(".payment-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".payment-tab").forEach(item => item.classList.remove("active"));
      document.querySelectorAll(".payment-method-panel").forEach(panel => panel.classList.remove("active"));

      tab.classList.add("active");

      if (tab.dataset.paymentTab === "card") {
        document.getElementById("cardPaymentForm").classList.add("active");
      } else {
        document.getElementById("cryptoPaymentPanel").classList.add("active");
      }
    });
  });

  document.getElementById("couponToggle").addEventListener("change", event => {
    document.getElementById("couponForm").classList.toggle("open", event.target.checked);
  });

  document.getElementById("applyCouponButton").addEventListener("click", () => {
    const code = document.getElementById("couponInput").value.trim().toUpperCase();

    if (code === "NKXUS10") {
      discount = 10;
      updateTotals();
      showToast("Coupon applied: $10 off.");
    } else {
      showToast("Invalid coupon code.");
    }
  });

  document.getElementById("changeDetailsButton").addEventListener("click", () => showStep(1));

  document.getElementById("backButton").addEventListener("click", () => {
    if (currentStep > 1) {
      showStep(currentStep - 1);
    } else {
      history.back();
    }
  });

  document.getElementById("toggleCvvButton").addEventListener("click", () => {
    const cvv = document.getElementById("cvv");
    const icon = document.querySelector("#toggleCvvButton i");

    cvv.type = cvv.type === "password" ? "text" : "password";
    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");
  });

  document.getElementById("cardNumber").addEventListener("input", event => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 16);
    event.target.value = value.replace(/(.{4})/g, "$1 ").trim();
  });

  document.getElementById("expiryDate").addEventListener("input", event => {
    let value = event.target.value.replace(/\D/g, "").slice(0, 4);
    if (value.length > 2) value = `${value.slice(0, 2)} / ${value.slice(2)}`;
    event.target.value = value;
  });

  function openSuccess() {
    const order = `#NKX${Math.floor(10000 + Math.random() * 90000)}`;
    document.getElementById("successOrderNumber").textContent = order;
    document.getElementById("successAmount").textContent = money(totalAmount());
    document.getElementById("successModal").classList.add("open");
  }

  document.getElementById("cardPaymentForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("cardholderName").value.trim();
    const card = document.getElementById("cardNumber").value.replace(/\s/g, "");
    const expiry = document.getElementById("expiryDate").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    document.getElementById("cardholderError").textContent = "";
    document.getElementById("cardNumberError").textContent = "";
    document.getElementById("expiryError").textContent = "";
    document.getElementById("cvvError").textContent = "";

    let valid = true;

    if (name.length < 2) {
      document.getElementById("cardholderError").textContent = "Enter the cardholder name.";
      valid = false;
    }

    if (!/^\d{16}$/.test(card)) {
      document.getElementById("cardNumberError").textContent = "Enter a valid 16-digit card number.";
      valid = false;
    }

    if (!/^\d{2}\s\/\s\d{2}$/.test(expiry)) {
      document.getElementById("expiryError").textContent = "Use MM / YY format.";
      valid = false;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      document.getElementById("cvvError").textContent = "Enter a valid CVV.";
      valid = false;
    }

    if (valid) openSuccess();
  });

  document.getElementById("cryptoPayButton").addEventListener("click", openSuccess);
  document.getElementById("applePayButton").addEventListener("click", openSuccess);

  document.getElementById("finishButton").addEventListener("click", () => {
    document.getElementById("successModal").classList.remove("open");
    showStep(1);
  });

  updateTotals();
});

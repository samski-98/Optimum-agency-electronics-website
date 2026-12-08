const DEMO_USERNAME = "owner";
const DEMO_PASSWORD = "optimum-demo";
const DASHBOARD_SESSION_KEY = "oae_demo_owner_session";

const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const logoutButton = document.getElementById("logoutButton");
const dashboardMessage = document.getElementById("dashboardMessage");

function showMessage(message, isError = false) {
  dashboardMessage.textContent = message;
  dashboardMessage.classList.toggle("error", isError);

  window.clearTimeout(showMessage.timeout);
  showMessage.timeout = window.setTimeout(() => {
    dashboardMessage.textContent = "";
    dashboardMessage.classList.remove("error");
  }, 5000);
}

function setDashboardVisible(visible) {
  loginSection.hidden = visible;
  dashboardSection.hidden = !visible;
  logoutButton.hidden = !visible;

  if (visible) {
    renderDashboard();
  }
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    loginMessage.textContent = "Incorrect demo username or password.";
    loginMessage.classList.add("error");
    return;
  }

  sessionStorage.setItem(DASHBOARD_SESSION_KEY, "true");
  loginMessage.textContent = "";
  loginMessage.classList.remove("error");
  loginForm.reset();
  setDashboardVisible(true);
});

logoutButton.addEventListener("click", () => {
  sessionStorage.removeItem(DASHBOARD_SESSION_KEY);
  setDashboardVisible(false);
});

function createCell(text, className = "") {
  const cell = document.createElement("td");
  cell.textContent = text;
  if (className) cell.className = className;
  return cell;
}

function getStockLabel(product) {
  if (!Number.isSafeInteger(product.stockQuantity)) {
    return "Unconfirmed";
  }

  return product.stockStatus;
}

function renderInventory() {
  const tbody = document.getElementById("inventoryTableBody");
  const search = document.getElementById("inventorySearch").value
    .trim()
    .toLowerCase();

  const products = getAllProducts().filter(product =>
    product.name.toLowerCase().includes(search) ||
    product.category.toLowerCase().includes(search) ||
    String(product.id).includes(search)
  );

  tbody.replaceChildren();

  if (!products.length) {
    const row = document.createElement("tr");
    const cell = createCell("No matching products found.", "empty-row");
    cell.colSpan = 6;
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  products.forEach(product => {
    const row = document.createElement("tr");

    const nameCell = createCell("");
    const name = document.createElement("div");
    name.className = "product-name";
    name.textContent = product.name;

    const id = document.createElement("small");
    id.textContent = "ID: " + product.id;
    id.style.color = "#91a2bd";

    nameCell.append(name, id);
    row.appendChild(nameCell);

    row.appendChild(createCell(product.category));
    row.appendChild(createCell(formatPrice(product.price)));

    const stockCell = createCell("");
    const status = document.createElement("span");
    status.className = "stock-status";

    if (!Number.isSafeInteger(product.stockQuantity)) {
      status.textContent = "Unconfirmed";
    } else {
      status.textContent = getStockLabel(product);

      if (product.stockQuantity === 0) {
        status.classList.add("out");
      } else if (product.isLowStock) {
        status.classList.add("low");
      }
    }

    stockCell.appendChild(status);
    row.appendChild(stockCell);

    const inputCell = createCell("");
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.step = "1";
    input.placeholder = "Quantity";
    input.value = Number.isSafeInteger(product.stockQuantity)
      ? product.stockQuantity
      : "";
    input.setAttribute("aria-label", "New stock quantity for " + product.name);
    inputCell.appendChild(input);
    row.appendChild(inputCell);

    const actionCell = createCell("");
    const button = document.createElement("button");
    button.className = "button button-primary";
    button.textContent = "Save";

    button.addEventListener("click", () => {
      if (input.value.trim() === "") {
        showMessage("Enter a stock quantity first.", true);
        return;
      }

      const result = updateProductStock(product.id, input.value);

      if (!result.success) {
        showMessage(result.message, true);
        return;
      }

      showMessage(product.name + " stock updated.");
      renderDashboard();
    });

    actionCell.appendChild(button);
    row.appendChild(actionCell);

    tbody.appendChild(row);
  });
}

function renderStats() {
  const stats = getInventoryStats();

  document.getElementById("totalProducts").textContent = stats.totalProducts;
  document.getElementById("confirmedProducts").textContent = stats.confirmedProducts;
  document.getElementById("unconfirmedProducts").textContent = stats.unconfirmedProducts;
  document.getElementById("totalUnits").textContent = stats.totalUnits;
  document.getElementById("lowStockProducts").textContent = stats.lowStockProducts;
  document.getElementById("outOfStockProducts").textContent = stats.outOfStockProducts;
}

function renderGiveawayOptions() {
  const select = document.getElementById("giveawayProduct");

  // The old giveaway form was replaced by Promotion Management.
  if (!select) return;

  const previousValue = select.value;

  select.replaceChildren();

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Choose a product";
  select.appendChild(placeholder);

  getAllProducts().forEach(product => {
    const option = document.createElement("option");
    option.value = product.id;

    const stockText = Number.isSafeInteger(product.stockQuantity)
      ? product.stockQuantity + " units"
      : "Stock unconfirmed";

    option.textContent = product.name + " — " + stockText;
    option.disabled = !Number.isSafeInteger(product.stockQuantity) ||
      product.stockQuantity < 1;

    select.appendChild(option);
  });

  if (previousValue) select.value = previousValue;
}

function renderGiveawayHistory() {
  const tbody = document.getElementById("giveawayHistoryBody");
  const history = getGiveawayHistory();

  tbody.replaceChildren();

  if (!history.length) {
    const row = document.createElement("tr");
    const cell = createCell("No giveaways have been recorded yet.", "empty-row");
    cell.colSpan = 6;
    row.appendChild(cell);
    tbody.appendChild(row);
    return;
  }

  history.forEach(record => {
    const row = document.createElement("tr");
    const date = new Date(record.date);

    row.appendChild(createCell(
      Number.isNaN(date.getTime()) ? "Unknown date" : date.toLocaleString()
    ));
    row.appendChild(createCell(record.productName));
    row.appendChild(createCell(String(record.quantity)));
    row.appendChild(createCell(String(record.previousStock)));
    row.appendChild(createCell(String(record.remainingStock)));
    row.appendChild(createCell(record.reason || "—"));

    tbody.appendChild(row);
  });
}

function renderDashboard() {
  renderStats();
  renderInventory();
}

document.getElementById("inventorySearch").addEventListener("input", renderInventory);


// Product image paste/upload with client-side compression.
(() => {
  const dropzone = document.getElementById("productImageDropzone");
  const fileInput = document.getElementById("productImageFile");
  const imageInput = document.getElementById("newProductImage");
  const preview = document.getElementById("productImagePreview");
  const placeholder = document.getElementById("productImagePlaceholder");
  const message = document.getElementById("productImageMessage");
  const removeButton = document.getElementById("removeProductImage");

  if (!dropzone || !fileInput || !imageInput) return;

  function showImage(dataUrl) {
    imageInput.value = dataUrl;
    preview.src = dataUrl;
    preview.hidden = false;
    placeholder.hidden = true;
    removeButton.hidden = false;
    message.textContent = "Image ready. It will be saved with the product.";
  }

  function clearImage() {
    imageInput.value = "";
    preview.removeAttribute("src");
    preview.hidden = true;
    placeholder.hidden = false;
    removeButton.hidden = true;
    fileInput.value = "";
    message.textContent = "No image selected.";
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Please choose a valid image."));
        return;
      }

      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        reject(new Error("Please use a JPG, PNG or WebP image."));
        return;
      }

      if (file.size > 15 * 1024 * 1024) {
        reject(new Error("That image is too large. Choose one under 15 MB."));
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      const img = new Image();

      img.onload = () => {
        URL.revokeObjectURL(objectUrl);

        const maxDimension = 800;
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));

        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        let quality = 0.78;
        let result = canvas.toDataURL("image/jpeg", quality);

        while (result.length > 450000 && quality > 0.35) {
          quality -= 0.08;
          result = canvas.toDataURL("image/jpeg", quality);
        }

        if (result.length > 450000) {
          reject(new Error("Image could not be compressed enough. Choose a smaller image."));
          return;
        }

        resolve(result);
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Could not read that image."));
      };

      img.src = objectUrl;
    });
  }

  async function processImage(file) {
    try {
      message.textContent = "Preparing and compressing image...";
      const compressed = await compressImage(file);
      showImage(compressed);
    } catch (error) {
      message.textContent = error.message;
    }
  }

  document.getElementById("chooseProductImage").addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", () => {
    if (fileInput.files[0]) processImage(fileInput.files[0]);
  });

  removeButton.addEventListener("click", clearImage);

  dropzone.addEventListener("click", () => dropzone.focus());

  dropzone.addEventListener("paste", event => {
    const items = Array.from(event.clipboardData?.items || []);
    const imageItem = items.find(item => item.type.startsWith("image/"));

    if (!imageItem) {
      message.textContent = "No image found in clipboard. Copy an image first.";
      return;
    }

    event.preventDefault();
    const file = imageItem.getAsFile();
    if (file) processImage(file);
  });

  dropzone.addEventListener("dragover", event => {
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("is-dragging");
  });

  dropzone.addEventListener("drop", event => {
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
    const file = event.dataTransfer?.files?.[0];
    if (file) processImage(file);
  });

  window.resetProductImage = clearImage;
})();

document.getElementById("addProductForm").addEventListener("submit", event => {
  event.preventDefault();

  const result = addNewProduct({
    name: document.getElementById("newProductName").value,
    category: document.getElementById("newProductCategory").value,
    description: document.getElementById("newProductDescription").value,
    price: document.getElementById("newProductPrice").value,
    stockQuantity: document.getElementById("newProductStock").value,
    image: document.getElementById("newProductImage").value
  });

  if (!result.success) {
    showMessage(result.message, true);
    return;
  }

  event.target.reset();
  if (window.resetProductImage) window.resetProductImage();
  showMessage("Added " + result.product.name + " to the catalogue.");
  renderDashboard();
});

if (sessionStorage.getItem(DASHBOARD_SESSION_KEY) === "true") {
  setDashboardVisible(true);
} else {
  setDashboardVisible(false);
}

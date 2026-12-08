(() => {
    "use strict";

    const STORAGE_KEY = "oae_homepage_slides_v1";
    const FEATURED_KEY = "oae_featured_products_v1";

    document.addEventListener("DOMContentLoaded", () => {
        const host = document.getElementById("dashboardSection");
        if (document.getElementById("homepageManagement")) return;

        const panel = document.createElement("section");
        panel.className = "dashboard-panel homepage-management";
        panel.id = "homepageManagement";
        panel.innerHTML = `
            <div class="panel-heading">
                <div>
                    <h2>Homepage Management</h2>
                    <p>Manage the homepage hero slides and featured products.</p>
                </div>
            </div>

            <div class="homepage-manager-grid">
                <form id="homepageSlideForm" class="homepage-slide-form">
                    <h3 id="homepageFormTitle">Add Homepage Slide</h3>
                    <input type="hidden" id="homepageSlideId">

                    <label for="homepageEyebrow">Small heading</label>
                    <input id="homepageEyebrow" maxlength="70" required placeholder="e.g. Back-to-campus offer">

                    <label for="homepageTitle">Main heading</label>
                    <input id="homepageTitle" maxlength="100" required placeholder="e.g. Gear up for campus">

                    <label for="homepageDescription">Description</label>
                    <textarea id="homepageDescription" rows="3" maxlength="240" required placeholder="Short description shown on the homepage"></textarea>

                    <label for="homepageImages">Image paths (one per line)</label>
                    <textarea id="homepageImages" rows="4" required placeholder="img/laptop.jpeg&#10;img/tv.jpeg&#10;img/router.jpeg"></textarea>

                    <label for="homepageAlt">Image description</label>
                    <input id="homepageAlt" maxlength="120" placeholder="Laptops and accessories">

                    <label for="homepageOfferTop">Offer label (top)</label>
                    <input id="homepageOfferTop" maxlength="60" placeholder="Limited-time offer">

                    <label for="homepageOfferValue">Offer value</label>
                    <input id="homepageOfferValue" maxlength="30" placeholder="Up to 15% off">

                    <label for="homepageOfferBottom">Offer label (bottom)</label>
                    <input id="homepageOfferBottom" maxlength="70" placeholder="On selected products">

                    <label for="homepageDestination">Destination</label>
                    <select id="homepageDestination">
                        <option value="products.html">Shop all products</option>
                    </select>

                    <label class="homepage-active-label">
                        <input type="checkbox" id="homepageSlideActive" checked>
                        Show this slide on the homepage
                    </label>

                    <div class="homepage-form-actions">
                        <button class="button button-primary" type="submit" id="homepageSaveSlide">Save Slide</button>
                        <button class="button button-outline" type="button" id="homepageCancelEdit">Clear</button>
                    </div>
                    <p id="homepageSlideFeedback" role="status" aria-live="polite"></p>
                </form>

                <div class="homepage-slide-list">
                    <h3>Homepage Slides</h3>
                    <div id="homepageSlidesList"></div>
                </div>
            </div>

            <div class="homepage-featured-manager">
                <h3>Featured Products</h3>
                <p>Select up to four products to display in the homepage featured section.</p>
                <div id="homepageFeaturedList" class="homepage-featured-list"></div>
                <button type="button" class="button button-primary" id="saveHomepageFeatured">Save Featured Products</button>
                <p id="homepageFeaturedFeedback" role="status" aria-live="polite"></p>
            </div>
        `;

        host.appendChild(panel);
        document.dispatchEvent(new CustomEvent("oae:homepage-management-ready"));

        const $ = id => document.getElementById(id);
        const readSlides = () => {
            try {
                const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
                return Array.isArray(value) ? value : [];
            } catch {
                return [];
            }
        };
        const saveSlides = slides => localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
        const safeId = () => `slide-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

        function clearForm() {
            $("homepageSlideForm").reset();
            $("homepageSlideId").value = "";
            $("homepageSlideActive").checked = true;
            $("homepageFormTitle").textContent = "Add Homepage Slide";
            $("homepageSaveSlide").textContent = "Save Slide";
        }

        function renderSlides() {
            const list = $("homepageSlidesList");
            list.replaceChildren();
            const slides = readSlides();

            if (!slides.length) {
                const empty = document.createElement("p");
                empty.textContent = "No saved slides yet. Add your first slide using the form.";
                list.appendChild(empty);
                return;
            }

            slides.forEach(slide => {
                const card = document.createElement("article");
                card.className = "homepage-slide-card";

                const title = document.createElement("h4");
                title.textContent = slide.title || "Untitled slide";

                const details = document.createElement("p");
                details.textContent = `${slide.eyebrow || ""} · ${slide.image || ""}`;

                const status = document.createElement("span");
                status.className = slide.active ? "homepage-slide-status is-active" : "homepage-slide-status is-inactive";
                status.textContent = slide.active ? "Active" : "Inactive";

                const actions = document.createElement("div");
                actions.className = "homepage-slide-actions";

                const edit = document.createElement("button");
                edit.type = "button";
                edit.className = "button button-outline";
                edit.textContent = "Edit";
                edit.addEventListener("click", () => {
                    $("homepageSlideId").value = slide.id;
                    $("homepageEyebrow").value = slide.eyebrow || "";
                    $("homepageTitle").value = slide.title || "";
                    $("homepageDescription").value = slide.description || "";
                    $("homepageImages").value = (slide.images || (slide.image ? [slide.image] : [])).join("\n");
                    $("homepageAlt").value = slide.alt || "";
                    $("homepageOfferTop").value = slide.offerTop || "";
                    $("homepageOfferValue").value = slide.offerValue || "";
                    $("homepageOfferBottom").value = slide.offerBottom || "";
                    $("homepageDestination").value = slide.destination || "products.html";
                    $("homepageSlideActive").checked = Boolean(slide.active);
                    $("homepageFormTitle").textContent = "Edit Homepage Slide";
                    $("homepageSaveSlide").textContent = "Update Slide";
                    $("homepageSlideForm").scrollIntoView({ behavior: "smooth", block: "center" });
                });

                const toggle = document.createElement("button");
                toggle.type = "button";
                toggle.className = "button button-outline";
                toggle.textContent = slide.active ? "Deactivate" : "Activate";
                toggle.addEventListener("click", () => {
                    const updated = readSlides().map(item =>
                        item.id === slide.id ? { ...item, active: !item.active } : item
                    );
                    saveSlides(updated);
                    renderSlides();
                });

                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "button homepage-slide-delete";
                remove.textContent = "Delete";
                remove.addEventListener("click", () => {
                    if (!confirm("Delete this homepage slide?")) return;
                    saveSlides(readSlides().filter(item => item.id !== slide.id));
                    renderSlides();
                });

                actions.append(edit, toggle, remove);
                card.append(title, details, status, actions);
                list.appendChild(card);
            });
        }

        $("homepageSlideForm").addEventListener("submit", event => {
            event.preventDefault();

            const images = $("homepageImages").value
                .split(/\n|,/)
                .map(value => value.trim())
                .filter(Boolean);

            if (!images.length || images.some(image =>
                /^(javascript:|https?:|data:)/i.test(image) || image.startsWith("/")
            )) {
                $("homepageSlideFeedback").textContent =
                    "Enter one or more local project image paths, such as img/laptop.jpeg.";
                return;
            }

            const id = $("homepageSlideId").value;
            const slide = {
                id: id || safeId(),
                eyebrow: $("homepageEyebrow").value.trim(),
                title: $("homepageTitle").value.trim(),
                description: $("homepageDescription").value.trim(),
                image: images[0],
                images,
                alt: $("homepageAlt").value.trim(),
                offerTop: $("homepageOfferTop").value.trim(),
                offerValue: $("homepageOfferValue").value.trim(),
                offerBottom: $("homepageOfferBottom").value.trim(),
                destination: "products.html",
                active: $("homepageSlideActive").checked
            };

            const slides = readSlides();
            const existing = slides.findIndex(item => item.id === id);
            if (existing >= 0) slides[existing] = slide;
            else slides.push(slide);

            saveSlides(slides);
            clearForm();
            $("homepageSlideFeedback").textContent = "Homepage slide saved.";
            renderSlides();
        });

        $("homepageCancelEdit").addEventListener("click", clearForm);

        function renderFeaturedProducts() {
            const container = $("homepageFeaturedList");
            container.replaceChildren();

            if (typeof window.getAllProducts !== "function") {
                container.textContent = "Product inventory could not be loaded.";
                return;
            }

            let selected = [];
            try {
                selected = JSON.parse(localStorage.getItem(FEATURED_KEY)) || [];
            } catch {}

            window.getAllProducts().forEach(product => {
                const option = document.createElement("button");
                option.type = "button";
                option.className = "homepage-featured-option";
                option.dataset.productId = String(product.id);

                const isSelected = selected.includes(String(product.id)) || selected.includes(product.id);
                option.setAttribute("aria-pressed", String(isSelected));

                const indicator = document.createElement("span");
                indicator.className = "featured-selection-indicator";
                indicator.setAttribute("aria-hidden", "true");

                const name = document.createElement("span");
                name.className = "featured-product-name";
                name.textContent = product.name || product.title || `Product ${product.id}`;

                option.append(indicator, name);

                if (isSelected) option.classList.add("is-selected");

                option.addEventListener("click", () => {
                    const currentlySelected = option.getAttribute("aria-pressed") === "true";
                    const selectedCount = container.querySelectorAll('.homepage-featured-option[aria-pressed="true"]').length;

                    if (!currentlySelected && selectedCount >= 4) {
                        $("homepageFeaturedFeedback").textContent = "Choose no more than four products.";
                        return;
                    }

                    const nextSelected = !currentlySelected;
                    option.setAttribute("aria-pressed", String(nextSelected));
                    option.classList.toggle("is-selected", nextSelected);
                    $("homepageFeaturedFeedback").textContent = "";
                });

                container.appendChild(option);
            });
        }

        $("saveHomepageFeatured").addEventListener("click", () => {
            const selected = [...$("homepageFeaturedList").querySelectorAll('.homepage-featured-option[aria-pressed="true"]')]
                .map(option => option.dataset.productId);

            if (selected.length > 4) {
                $("homepageFeaturedFeedback").textContent = "Choose no more than four products.";
                return;
            }

            localStorage.setItem(FEATURED_KEY, JSON.stringify(selected));
            $("homepageFeaturedFeedback").textContent = "Featured product selection saved.";
        });

        renderSlides();
        renderFeaturedProducts();
    });
})();

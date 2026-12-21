const ProductService = {
    brandsMap: {},
    categoriesMap: {},
    currentProduct: null,
    selectedBrandId: null,
    selectedCategoryId: null,

    initHome: function () {
        // Prvo učitamo brendove i kategorije da bismo umjesto brand_id=1 prikazali "Nike"
        RestClient.get("brands", function (brands) {
            ProductService.brandsMap = {};
            brands.forEach(b => ProductService.brandsMap[b.id] = b.name);

            RestClient.get("categories", function (categories) {
                ProductService.categoriesMap = {};
                categories.forEach(c => ProductService.categoriesMap[c.id] = c.name);

                ProductService.loadRandomFeaturedProducts();
            });
        });
    },

    loadRandomFeaturedProducts: function (brandId = null) {
        const grid = $("#featured-products-grid");
        grid.html('<div class="col-12 text-center py-5 text-muted"><i class="fa-solid fa-spinner fa-spin fa-2x"></i></div>');

        const endpoint = brandId ? `products?brand_id=${brandId}` : "products";

        RestClient.get(endpoint, function (products) {
            if (!products || products.length === 0) {
                grid.html('<div class="col-12 text-center py-5 text-muted">Nema dostupnih proizvoda.</div>');
                return;
            }

            // Fisher-Yates shuffle da na svaki refresh dobiješ nove random modele
            const shuffled = [...products];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }

            // Uzimamo 8 nasumičnih proizvoda
            const selected = shuffled.slice(0, 8);
            let html = "";

            selected.forEach((product, index) => {
                const brandName = ProductService.brandsMap[product.brand_id] || "KICKS & CO.";
                const badge = index === 0 ? '<span class="product-badge">NOVO</span>' :
                              index === 1 ? '<span class="product-badge">HOT</span>' : "";
                const imgUrl = product.image_url || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop";
                const price = parseFloat(product.price).toFixed(0);

                html += `
                    <div class="col-6 col-lg-3">
                        <div class="product-card h-100" style="cursor: pointer;" onclick="ProductService.openDetails(${product.id})">
                            ${badge}
                            <div class="product-img-box">
                                <img src="${imgUrl}" alt="${product.name}">
                            </div>
                            <span class="product-category">${brandName}</span>
                            <h3 class="product-title">${product.name}</h3>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <span class="product-price">${price} KM</span>
                                <button class="btn btn-accent btn-sm icon-btn" type="button"
                                    aria-label="Dodaj u korpu"
                                    onclick="event.stopPropagation(); ProductService.quickAddToCart(${product.id})">
                                    <i class="fa-solid fa-plus"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            });

            grid.html(html);
        });
    },

    openDetails: function (productId) {
        localStorage.setItem("selected_product_id", productId);
        if (window.location.hash === "#product-details") {
            ProductService.loadProductDetails();
        } else {
            window.location.hash = "#product-details";
        }
    },

    loadProductDetails: function () {
        const productId = localStorage.getItem("selected_product_id");
        if (!productId) {
            window.location.hash = "#home";
            return;
        }

        $("#product-details-container").html('<div class="text-center py-5 text-muted"><i class="fa-solid fa-spinner fa-spin fa-2x"></i></div>');

        // Osiguraj da imamo nazive brendova i kategorija čak i ako korisnik osvježi #product-details direktno
        RestClient.get("brands", function (brands) {
            brands.forEach(b => ProductService.brandsMap[b.id] = b.name);

            RestClient.get("categories", function (categories) {
                categories.forEach(c => ProductService.categoriesMap[c.id] = c.name);

                RestClient.get(`products/${productId}`, function (product) {
                    ProductService.currentProduct = product;
                    ProductService.renderProductDetails(product);
                }, function () {
                    $("#product-details-container").html('<div class="alert alert-danger">Proizvod nije pronađen.</div>');
                });
            });
        });
    },

    renderProductDetails: function (product) {
        const brandName = ProductService.brandsMap[product.brand_id] || "KICKS & CO.";
        const categoryName = ProductService.categoriesMap[product.category_id] || "Patike";
        const imgUrl = product.image_url || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop";
        const priceBam = parseFloat(product.price).toFixed(2);
        const sizes = [39, 40, 40.5, 41, 42, 42.5, 43, 44, 45, 46];

        const sizesHtml = sizes.map((size, idx) => `
            <button type="button"
                class="btn ${idx === 4 ? 'btn-accent' : 'btn-outline-custom'} size-pill px-3 py-2"
                onclick="ProductService.selectSize(this, '${size}')">
                ${size}
            </button>
        `).join("");

        const html = `
            <nav aria-label="breadcrumb" class="mb-4">
                <ol class="breadcrumb small">
                    <li class="breadcrumb-item"><a href="#home" class="text-muted text-decoration-none">Početna</a></li>
                    <li class="breadcrumb-item"><a href="#home" class="text-muted text-decoration-none">${brandName}</a></li>
                    <li class="breadcrumb-item"><a href="#home" class="text-muted text-decoration-none">${categoryName}</a></li>
                    <li class="breadcrumb-item active text-white" aria-current="page">${product.name}</li>
                </ol>
            </nav>

            <div class="row g-5 align-items-start">
                <!-- Lijevo: Velika slika proizvoda -->
                <div class="col-lg-6">
                    <div class="p-4 rounded-4 border border-secondary border-opacity-25 bg-black bg-opacity-50 text-center position-relative">
                        <span class="badge bg-danger position-absolute top-0 start-0 m-3 px-3 py-2">100% ORIGINAL</span>
                        <img src="${imgUrl}" alt="${product.name}" class="img-fluid rounded-3" style="max-height: 480px; object-fit: cover; width: 100%;">
                    </div>
                </div>

                <!-- Desno: Naziv, cijena, veličine, opis i dugme za korpu -->
                <div class="col-lg-6">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="text-uppercase fw-bold text-danger tracking-wide">${brandName} • ${categoryName}</span>
                        <span class="text-muted small">Šifra artikla: KC-${String(product.id).padStart(4, '0')}</span>
                    </div>

                    <h1 class="fw-bold display-6 mb-3">${product.name}</h1>

                    <div class="d-flex align-items-center gap-3 mb-4">
                        <span class="fs-2 fw-bold text-white" id="detail-price-display">${priceBam} BAM</span>
                        <button type="button" class="btn btn-outline-custom btn-sm" id="currency-toggle-btn"
                            onclick="ProductService.toggleCurrency(${product.price})">
                            <i class="fa-solid fa-euro-sign me-1"></i> Prikaži u EUR
                        </button>
                    </div>

                    <p class="text-light opacity-75 fs-6 mb-4">
                        ${product.description || "Vrhunski model iz najnovije kolekcije sa naprednom amortizacijom i modernim dizajnom."}
                    </p>

                    <!-- Izbor veličine -->
                    <div class="mb-4">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <label class="fw-semibold">Izaberi veličinu (EU):</label>
                            <span class="text-muted small">Odabrano: <strong id="selected-size-label" class="text-white">42</strong></span>
                        </div>
                        <div class="d-flex flex-wrap gap-2" id="size-selector">
                            ${sizesHtml}
                        </div>
                    </div>

                    <!-- Količina -->
                    <div class="mb-4">
                        <label class="fw-semibold d-block mb-2">Količina:</label>
                        <div class="input-group" style="max-width: 150px;">
                            <button class="btn btn-outline-custom" type="button" onclick="ProductService.changeQty(-1)">-</button>
                            <input type="number" id="detail-qty" class="form-control bg-dark text-white text-center border-secondary" value="1" min="1" max="10" readonly>
                            <button class="btn btn-outline-custom" type="button" onclick="ProductService.changeQty(1)">+</button>
                        </div>
                    </div>

                    <!-- Dugme Dodaj u korpu -->
                    <div class="d-grid gap-3 d-sm-flex mb-4">
                        <button type="button" class="btn btn-accent btn-lg px-5 flex-grow-1 fw-bold"
                            onclick="ProductService.addFromDetails(${product.id})">
                            <i class="fa-solid fa-bag-shopping me-2"></i> DODAJ U KORPU
                        </button>
                        <a href="#home" class="btn btn-outline-custom btn-lg px-4">
                            <i class="fa-solid fa-arrow-left me-2"></i> Nazad
                        </a>
                    </div>

                    <!-- Specifikacija (Accordion kao na Buzzu) -->
                    <div class="accordion accordion-flush border-top border-secondary border-opacity-25 pt-2" id="productSpecsAccordion">
                        <div class="accordion-item bg-transparent text-white border-secondary border-opacity-25">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed bg-transparent text-white fw-semibold px-0" type="button" data-bs-toggle="collapse" data-bs-target="#specCollapse">
                                    SPECIFIKACIJA PROIZVODA
                                </button>
                            </h2>
                            <div id="specCollapse" class="accordion-collapse collapse show" data-bs-parent="#productSpecsAccordion">
                                <div class="accordion-body px-0 text-muted small">
                                    <ul class="list-unstyled mb-0">
                                        <li class="mb-1"><strong class="text-light">Brend:</strong> ${brandName}</li>
                                        <li class="mb-1"><strong class="text-light">Kategorija:</strong> ${categoryName}</li>
                                        <li class="mb-1"><strong class="text-light">Status:</strong> Na stanju (Isporuka 24-48h)</li>
                                        <li><strong class="text-light">Garancija:</strong> 100% originalan proizvod u fabričkoj kutiji</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item bg-transparent text-white border-secondary border-opacity-25">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed bg-transparent text-white fw-semibold px-0" type="button" data-bs-toggle="collapse" data-bs-target="#deliveryCollapse">
                                    DOSTAVA I POVRAT
                                </button>
                            </h2>
                            <div id="deliveryCollapse" class="accordion-collapse collapse" data-bs-parent="#productSpecsAccordion">
                                <div class="accordion-body px-0 text-muted small">
                                    Besplatna brza dostava brzom poštom širom BiH za sve narudžbe iznad 150 KM. Mogućnost zamjene veličine ili povrata u roku od 14 dana.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        $("#product-details-container").html(html);
    },

    selectSize: function (btn, size) {
        $("#size-selector .size-pill").removeClass("btn-accent").addClass("btn-outline-custom");
        $(btn).removeClass("btn-outline-custom").addClass("btn-accent");
        $("#selected-size-label").text(size);
    },

    changeQty: function (delta) {
        const input = $("#detail-qty");
        let val = parseInt(input.val()) + delta;
        if (val < 1) val = 1;
        if (val > 10) val = 10;
        input.val(val);
    },

    toggleCurrency: function (bamPrice) {
        const btn = $("#currency-toggle-btn");
        const display = $("#detail-price-display");

        if (btn.data("currency") === "EUR") {
            display.text(`${parseFloat(bamPrice).toFixed(2)} BAM`);
            btn.data("currency", "BAM");
            btn.html('<i class="fa-solid fa-euro-sign me-1"></i> Prikaži u EUR');
            return;
        }

        // Poziva tvoj backend CurrencyRoutes API!
        RestClient.get(`currency/convert?amount=${bamPrice}&from=BAM&to=EUR`, function (res) {
            const converted = res.converted_amount || res.result || (bamPrice / 1.95583).toFixed(2);
            display.text(`${parseFloat(converted).toFixed(2)} EUR`);
            btn.data("currency", "EUR");
            btn.html('<i class="fa-solid fa-coins me-1"></i> Prikaži u BAM');
        });
    },

  quickAddToCart: function (productId) {
        const user = AuthService.getCurrentUser();
        if (!user) {
            alert("Morate biti prijavljeni da biste dodali proizvod u korpu.");
            window.location.hash = "#login";
            return;
        }
        const userId = user.id || user.user_id || user.sub;
        RestClient.post("cart-items", {
            user_id: userId,
            product_id: productId,
            quantity: 1
        }, function () {
            alert("Proizvod je uspješno dodan u korpu!");
        });
    },

    addFromDetails: function (productId) {
        const user = AuthService.getCurrentUser();
        if (!user) {
            alert("Morate biti prijavljeni da biste dodali proizvod u korpu.");
            window.location.hash = "#login";
            return;
        }
        const userId = user.id || user.user_id || user.sub;
        const quantity = parseInt($("#detail-qty").val()) || 1;
        RestClient.post("cart-items", {
            user_id: userId,
            product_id: productId,
            quantity: quantity
        }, function () {
            alert(`Dodano u korpu (${quantity} kom.)!`);
        });
    },

    initBrandsPage: function () {
        const grid = $("#brands-list-grid");
        grid.html('<div class="text-center py-4 text-muted w-100"><i class="fa-solid fa-spinner fa-spin fa-2x"></i></div>');

        RestClient.get("brands", function (brands) {
            ProductService.brandsMap = {};
            let html = "";

            brands.forEach(brand => {
                ProductService.brandsMap[brand.id] = brand.name;
                html += `
                    <a href="javascript:void(0)"
                       class="brand-card brand-select-card"
                       data-brand-id="${brand.id}"
                       title="${brand.name}"
                       onclick="ProductService.selectBrand(${brand.id}, '${brand.name.replace(/'/g, "\\'")}', this)">
                        <img src="${brand.logo_url}" alt="${brand.name}" class="brand-logo-img">
                    </a>
                `;
            });

            grid.html(html);

            RestClient.get("categories", function (categories) {
                ProductService.categoriesMap = {};
                let catHtml = `
                    <button type="button"
                        class="btn btn-accent btn-sm category-filter-btn"
                        data-cat-id=""
                        onclick="ProductService.filterBrandByCategory('', this)">
                        Sve kategorije
                    </button>
                `;

                categories.forEach(cat => {
                    ProductService.categoriesMap[cat.id] = cat.name;
                    catHtml += `
                        <button type="button"
                            class="btn btn-outline-custom btn-sm category-filter-btn"
                            data-cat-id="${cat.id}"
                            onclick="ProductService.filterBrandByCategory(${cat.id}, this)">
                            ${cat.name}
                        </button>
                    `;
                });

                $("#brand-categories-filter").html(catHtml);

                if (ProductService.selectedBrandId && ProductService.brandsMap[ProductService.selectedBrandId]) {
                    const card = $(`.brand-select-card[data-brand-id="${ProductService.selectedBrandId}"]`)[0];
                    ProductService.selectBrand(
                        ProductService.selectedBrandId,
                        ProductService.brandsMap[ProductService.selectedBrandId],
                        card
                    );
                }
            });
        });
    },

    selectBrand: function (brandId, brandName, cardEl) {
        ProductService.selectedBrandId = brandId;
        ProductService.selectedCategoryId = "";

        $(".brand-select-card").css({ "border-color": "", "background": "" });
        if (cardEl) {
            $(cardEl).css({
                "border-color": "#ff4d24",
                "background": "rgba(255, 77, 36, 0.08)"
            });
        }

        $(".category-filter-btn").removeClass("btn-accent").addClass("btn-outline-custom");
        $('.category-filter-btn[data-cat-id=""]').removeClass("btn-outline-custom").addClass("btn-accent");

        $("#selected-brand-title").text(`${brandName} — Svi modeli`);
        $("#brand-catalog-section").removeClass("d-none");

        ProductService.loadBrandProducts();

        const section = document.getElementById("brand-catalog-section");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    },

    filterBrandByCategory: function (categoryId, btnEl) {
        ProductService.selectedCategoryId = categoryId;

        $(".category-filter-btn").removeClass("btn-accent").addClass("btn-outline-custom");
        if (btnEl) {
            $(btnEl).removeClass("btn-outline-custom").addClass("btn-accent");
        }

        const brandName = ProductService.brandsMap[ProductService.selectedBrandId] || "Brend";
        const catName = categoryId ? ProductService.categoriesMap[categoryId] : "Svi modeli";
        $("#selected-brand-title").text(`${brandName} — ${catName}`);

        ProductService.loadBrandProducts();
    },

    loadBrandProducts: function () {
        if (!ProductService.selectedBrandId) return;

        const grid = $("#brand-products-grid");
        grid.html('<div class="col-12 text-center py-5 text-muted"><i class="fa-solid fa-spinner fa-spin fa-2x"></i></div>');

        let endpoint = `products?brand_id=${ProductService.selectedBrandId}`;
        if (ProductService.selectedCategoryId) {
            endpoint += `&category_id=${ProductService.selectedCategoryId}`;
        }

        RestClient.get(endpoint, function (products) {
            if (!products || products.length === 0) {
                grid.html('<div class="col-12 text-center py-5 text-muted">Nema proizvoda za odabranu kategoriju.</div>');
                return;
            }

            let html = "";
            products.forEach(product => {
                const brandName = ProductService.brandsMap[product.brand_id] || "KICKS & CO.";
                const categoryName = ProductService.categoriesMap[product.category_id] || "";
                const imgUrl = product.image_url || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop";
                const price = parseFloat(product.price).toFixed(0);

                html += `
                    <div class="col-6 col-lg-3">
                        <div class="product-card h-100" style="cursor: pointer;" onclick="ProductService.openDetails(${product.id})">
                            ${categoryName ? `<span class="product-badge">${categoryName}</span>` : ""}
                            <div class="product-img-box">
                                <img src="${imgUrl}" alt="${product.name}">
                            </div>
                            <span class="product-category">${brandName}</span>
                            <h3 class="product-title">${product.name}</h3>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <span class="product-price">${price} KM</span>
                                <button class="btn btn-accent btn-sm icon-btn" type="button"
                                    aria-label="Dodaj u korpu"
                                    onclick="event.stopPropagation(); ProductService.quickAddToCart(${product.id})">
                                    <i class="fa-solid fa-plus"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            });

            grid.html(html);
        });
    }
};
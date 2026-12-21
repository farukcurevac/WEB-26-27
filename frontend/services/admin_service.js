const AdminService = {
    currentTab: "products",
    editingId: null,
    cache: {
        products: [],
        brands: [],
        categories: [],
        orders: [],
        users: []
    },

    init: function () {
        const user = AuthService.getCurrentUser();
        if (!user || (user.role || "").toLowerCase() !== "admin") {
            alert("Pristup dozvoljen samo administratorima.");
            window.location.hash = "#home";
            return;
        }

        // Prebacivanje tabova
        $(document).off("click", ".admin-tab-btn").on("click", ".admin-tab-btn", function () {
            $(".admin-tab-btn").removeClass("btn-accent").addClass("btn-outline-custom");
            $(this).removeClass("btn-outline-custom").addClass("btn-accent");
            AdminService.currentTab = $(this).data("tab");
            AdminService.load();
        });

        // Dugme "Dodaj novi"
        $(document).off("click", "#btn-admin-add").on("click", "#btn-admin-add", function () {
            AdminService.openModal(null);
        });

        // Delegirani klikovi za Uredi i Obriši unutar tabele (Lab 10 pravilo!)
        $("#admin-table-body")
            .off("click")
            .on("click", ".btn-admin-edit", function () {
                const id = $(this).data("id");
                AdminService.openModal(id);
            })
            .on("click", ".btn-admin-delete", function () {
                const id = $(this).data("id");
                AdminService.remove(id);
            });

        // Submit modala (Create ili Update)
        $(document).off("submit", "#admin-crud-form").on("submit", "#admin-crud-form", function (e) {
            e.preventDefault();
            AdminService.save();
        });

        // Učitaj brendove i kategorije u pozadini da budu spremni za dropdown kod proizvoda
        RestClient.get("brands", function (res) { AdminService.cache.brands = res || []; });
        RestClient.get("categories", function (res) { AdminService.cache.categories = res || []; });

        AdminService.load();
    },

    load: function () {
        const tab = AdminService.currentTab;
        const titles = {
            products: "Proizvodi",
            brands: "Brendovi",
            categories: "Kategorije",
            orders: "Narudžbe",
            users: "Korisnici"
        };

        $("#admin-section-title").text(titles[tab] || tab);
        $("#btn-admin-add").toggleClass("d-none", tab === "orders" || tab === "users");
        $("#admin-loading").removeClass("d-none");
        $("#admin-table-body").empty();

        // Render se poziva ISKLJUČIVO unutar callback-a!
        RestClient.get(tab, function (data) {
            $("#admin-loading").addClass("d-none");
            AdminService.cache[tab] = Array.isArray(data) ? data : [];
            AdminService.render(AdminService.cache[tab]);
        }, function () {
            $("#admin-loading").addClass("d-none");
        });
    },

    render: function (rows) {
        const tab = AdminService.currentTab;
        const head = $("#admin-table-head");
        const body = $("#admin-table-body");

        if (tab === "products") {
            head.html(`<tr><th>ID</th><th>Slika</th><th>Naziv</th><th>Cijena</th><th>Status</th><th class="text-end">Akcije</th></tr>`);
            body.html(rows.map(p => `
                <tr>
                    <td>#${p.id}</td>
                    <td><img src="${p.image_url || 'assets/images/placeholder.png'}" style="width:42px;height:42px;object-fit:cover;border-radius:6px;"></td>
                    <td class="fw-semibold">${p.name}</td>
                    <td>${parseFloat(p.price).toFixed(2)} BAM</td>
                    <td>${p.is_active ? '<span class="badge bg-success">Aktivan</span>' : '<span class="badge bg-secondary">Neaktivan</span>'}</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-light me-1 btn-admin-edit" data-id="${p.id}"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-admin-delete" data-id="${p.id}"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `).join(""));
        } else if (tab === "brands" || tab === "categories") {
            head.html(`<tr><th>ID</th><th>Naziv</th><th>Opis</th><th class="text-end">Akcije</th></tr>`);
            body.html(rows.map(item => `
                <tr>
                    <td>#${item.id}</td>
                    <td class="fw-semibold">${item.name}</td>
                    <td class="text-secondary">${item.description || "-"}</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-light me-1 btn-admin-edit" data-id="${item.id}"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-admin-delete" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `).join(""));
        } else if (tab === "orders") {
            head.html(`<tr><th>ID</th><th>Korisnik ID</th><th>Adresa dostave</th><th>Iznos</th><th>Status</th><th class="text-end">Akcije</th></tr>`);
            body.html(rows.map(o => `
                <tr>
                    <td>#${o.id}</td>
                    <td>User #${o.user_id}</td>
                    <td>${o.shipping_address || "-"}</td>
                    <td class="fw-bold">${parseFloat(o.total_amount).toFixed(2)} BAM</td>
                    <td><span class="badge bg-warning text-dark">${o.status}</span></td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-light me-1 btn-admin-edit" data-id="${o.id}" title="Promijeni status"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-admin-delete" data-id="${o.id}"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `).join(""));
        } else if (tab === "users") {
            head.html(`<tr><th>ID</th><th>Ime i prezime</th><th>E-mail</th><th>Uloga</th><th class="text-end">Akcije</th></tr>`);
            body.html(rows.map(u => `
                <tr>
                    <td>#${u.id}</td>
                    <td class="fw-semibold">${u.first_name} ${u.last_name}</td>
                    <td>${u.email}</td>
                    <td><span class="badge ${u.role === 'admin' ? 'bg-danger' : 'bg-secondary'}">${u.role}</span></td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-outline-light me-1 btn-admin-edit" data-id="${u.id}" title="Uredi ulogu"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-admin-delete" data-id="${u.id}"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `).join(""));
        }

        if (!rows || rows.length === 0) {
            body.html(`<tr><td colspan="6" class="text-center text-secondary py-4">Nema podataka za prikaz.</td></tr>`);
        }
    },

    openModal: function (id) {
        const tab = AdminService.currentTab;
        AdminService.editingId = id;
        const item = id ? AdminService.cache[tab].find(x => Number(x.id) === Number(id)) : null;

        $("#adminModalTitle").text(id ? "Uredi stavku #" + id : "Dodaj novu stavku");
        const fields = $("#admin-modal-fields");

        if (tab === "products") {
            const brandOpts = AdminService.cache.brands.map(b =>
                `<option value="${b.id}" ${item && Number(item.brand_id) === Number(b.id) ? "selected" : ""}>${b.name}</option>`
            ).join("");
            const catOpts = AdminService.cache.categories.map(c =>
                `<option value="${c.id}" ${item && Number(item.category_id) === Number(c.id) ? "selected" : ""}>${c.name}</option>`
            ).join("");

            fields.html(`
                <div class="mb-3">
                    <label class="form-label small">Naziv patika</label>
                    <input type="text" name="name" class="form-control bg-dark text-white border-secondary" value="${item ? item.name : ""}" required>
                </div>
                <div class="row g-2 mb-3">
                    <div class="col-6">
                        <label class="form-label small">Brend</label>
                        <select name="brand_id" class="form-select bg-dark text-white border-secondary" required>${brandOpts}</select>
                    </div>
                    <div class="col-6">
                        <label class="form-label small">Kategorija</label>
                        <select name="category_id" class="form-select bg-dark text-white border-secondary" required>${catOpts}</select>
                    </div>
                </div>
                <div class="row g-2 mb-3">
                    <div class="col-6">
                        <label class="form-label small">Cijena (BAM)</label>
                        <input type="number" step="0.01" name="price" class="form-control bg-dark text-white border-secondary" value="${item ? item.price : ""}" required>
                    </div>
                    <div class="col-6">
                        <label class="form-label small">Na stanju (kom.)</label>
                        <input type="number" name="stock_quantity" class="form-control bg-dark text-white border-secondary" value="${item ? (item.stock_quantity || 10) : 10}" required>
                    </div>
                </div>
                <div class="mb-3">
                    <label class="form-label small">URL slike</label>
                    <input type="text" name="image_url" class="form-control bg-dark text-white border-secondary" value="${item ? (item.image_url || "") : ""}">
                </div>
                <div class="mb-2">
                    <label class="form-label small">Opis</label>
                    <textarea name="description" rows="2" class="form-control bg-dark text-white border-secondary">${item ? (item.description || "") : ""}</textarea>
                </div>
            `);
        } else if (tab === "brands" || tab === "categories") {
            fields.html(`
                <div class="mb-3">
                    <label class="form-label small">Naziv</label>
                    <input type="text" name="name" class="form-control bg-dark text-white border-secondary" value="${item ? item.name : ""}" required>
                </div>
                <div class="mb-2">
                    <label class="form-label small">Opis</label>
                    <textarea name="description" rows="2" class="form-control bg-dark text-white border-secondary">${item ? (item.description || "") : ""}</textarea>
                </div>
            `);
        } else if (tab === "orders") {
            const statuses = ["pending", "processing", "shipped", "completed", "cancelled"];
            const opts = statuses.map(s => `<option value="${s}" ${item && item.status === s ? "selected" : ""}>${s}</option>`).join("");
            fields.html(`
                <div class="mb-3">
                    <label class="form-label small">Status narudžbe</label>
                    <select name="status" class="form-select bg-dark text-white border-secondary">${opts}</select>
                </div>
                <div class="mb-2">
                    <label class="form-label small">Adresa dostave</label>
                    <input type="text" name="shipping_address" class="form-control bg-dark text-white border-secondary" value="${item ? item.shipping_address : ""}" required>
                </div>
            `);
        } else if (tab === "users") {
            fields.html(`
                <div class="mb-3">
                    <label class="form-label small">Ime</label>
                    <input type="text" name="first_name" class="form-control bg-dark text-white border-secondary" value="${item ? item.first_name : ""}" required>
                </div>
                <div class="mb-3">
                    <label class="form-label small">Prezime</label>
                    <input type="text" name="last_name" class="form-control bg-dark text-white border-secondary" value="${item ? item.last_name : ""}" required>
                </div>
                <div class="mb-2">
                    <label class="form-label small">Uloga</label>
                    <select name="role" class="form-select bg-dark text-white border-secondary">
                        <option value="user" ${item && item.role === "user" ? "selected" : ""}>user</option>
                        <option value="admin" ${item && item.role === "admin" ? "selected" : ""}>admin</option>
                    </select>
                </div>
            `);
        }

        const modalEl = document.getElementById("adminCrudModal");
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
    },

    save: function () {
        const tab = AdminService.currentTab;
        const id = AdminService.editingId;
        const payload = {};

        $("#admin-crud-form").serializeArray().forEach(function (field) {
            payload[field.name] = field.value;
        });

        if (tab === "products") {
            payload.brand_id = parseInt(payload.brand_id);
            payload.category_id = parseInt(payload.category_id);
            payload.price = parseFloat(payload.price);
            payload.stock_quantity = parseInt(payload.stock_quantity) || 10;
            payload.is_active = 1;
        } else if (tab === "orders") {
            const existing = AdminService.cache.orders.find(x => Number(x.id) === Number(id));
            if (existing) {
                payload.user_id = existing.user_id;
                payload.total_amount = existing.total_amount;
            }
        } else if (tab === "users") {
            const existing = AdminService.cache.users.find(x => Number(x.id) === Number(id));
            if (existing) payload.email = existing.email;
        }

        const done = function () {
            const modalEl = document.getElementById("adminCrudModal");
            bootstrap.Modal.getOrCreateInstance(modalEl).hide();
            AdminService.load(); // Lab 10: ponovo učitaj tabelu nakon čuvanja!
        };

        if (id) {
            RestClient.put(tab + "/" + id, payload, done);
        } else {
            RestClient.post(tab, payload, done);
        }
    },

    remove: function (id) {
        if (!confirm("Da li ste sigurni da želite obrisati stavku #" + id + "?")) return;
        RestClient.delete(AdminService.currentTab + "/" + id, function () {
            AdminService.load(); // Lab 10: ponovo učitaj tabelu nakon brisanja!
        });
    }
};
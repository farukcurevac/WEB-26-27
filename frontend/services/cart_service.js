const CartService = {
    items: [],

    init: function () {
        const user = AuthService.getCurrentUser();
        if (!user) {
            window.location.hash = "#login";
            return;
        }

        // Delegirani event listeneri (Lab 10 Step 5: uvijek .off() prije .on())
        $("#cart-items-list")
            .off("click")
            .on("click", ".btn-qty-minus", function () {
                const id = $(this).data("id");
                const currentQty = parseInt($(this).data("qty"));
                if (currentQty <= 1) {
                    CartService.removeItem(id);
                } else {
                    CartService.updateQuantity(id, currentQty - 1);
                }
            })
            .on("click", ".btn-qty-plus", function () {
                const id = $(this).data("id");
                const currentQty = parseInt($(this).data("qty"));
                CartService.updateQuantity(id, currentQty + 1);
            })
            .on("click", ".btn-remove-item", function () {
                const id = $(this).data("id");
                CartService.removeItem(id);
            });

        $("#checkout-form")
            .off("submit")
            .on("submit", function (e) {
                e.preventDefault();
                CartService.checkout();
            });

        CartService.load();
    },

    load: function () {
        const user = AuthService.getCurrentUser();
        if (!user) return;
        const userId = user.id || user.user_id || user.sub;

        $("#cart-loading").removeClass("d-none");
        $("#cart-empty, #cart-content").addClass("d-none");

        // Render se poziva ISKLJUČIVO unutar success callback-a (Lab 10 pravilo!)
        RestClient.get("users/" + userId + "/cart", function (items) {
            $("#cart-loading").addClass("d-none");
            CartService.items = Array.isArray(items) ? items : [];
            CartService.render(CartService.items);
        }, function () {
            $("#cart-loading").addClass("d-none");
            $("#cart-empty").removeClass("d-none");
        });
    },

    render: function (items) {
        if (!items || items.length === 0) {
            $("#cart-empty").removeClass("d-none");
            $("#cart-content").addClass("d-none");
            return;
        }

        $("#cart-empty").addClass("d-none");
        $("#cart-content").removeClass("d-none");

        let totalPrice = 0;
        let totalCount = 0;
        let html = "";

        items.forEach(function (item) {
            const price = parseFloat(item.price) || 0;
            const qty = parseInt(item.quantity) || 1;
            const subtotal = price * qty;
            totalPrice += subtotal;
            totalCount += qty;

            const imgSrc = item.image_url || "assets/images/placeholder.png";

            html += `
                <div class="card cart-card rounded-4 p-3 mb-3">
                    <div class="row align-items-center g-3">
                        <div class="col-3 col-sm-2">
                            <img src="${imgSrc}" alt="${item.name}" class="img-fluid rounded-3" style="object-fit: cover; aspect-ratio: 1/1;">
                        </div>
                        <div class="col-9 col-sm-4">
                            <h3 class="h6 fw-bold mb-1 text-white">${item.name}</h3>
                            <span class="text-secondary small">Jedinična cijena: ${price.toFixed(2)} BAM</span>
                        </div>
                        <div class="col-6 col-sm-3">
                            <div class="d-inline-flex align-items-center border border-secondary border-opacity-25 rounded-3 overflow-hidden">
                                <button type="button" class="btn btn-sm text-white px-2 btn-qty-minus" data-id="${item.id}" data-qty="${qty}">
                                    <i class="fa-solid fa-minus"></i>
                                </button>
                                <span class="px-3 fw-bold text-white">${qty}</span>
                                <button type="button" class="btn btn-sm text-white px-2 btn-qty-plus" data-id="${item.id}" data-qty="${qty}">
                                    <i class="fa-solid fa-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="col-4 col-sm-2 text-end">
                            <span class="fw-bold text-white d-block">${subtotal.toFixed(2)} BAM</span>
                        </div>
                        <div class="col-2 col-sm-1 text-end">
                            <button type="button" class="btn btn-sm btn-outline-danger btn-remove-item" data-id="${item.id}" title="Ukloni">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        $("#cart-items-list").html(html);
        $("#cart-total-count").text(totalCount + " kom.");
        $("#cart-total-price").text(totalPrice.toFixed(2) + " BAM");
    },

    updateQuantity: function (cartItemId, newQty) {
        RestClient.put("cart-items/" + cartItemId, { quantity: newQty }, function () {
            CartService.load(); // Lab 10: ponovo učitaj listu nakon izmjene!
        });
    },

    removeItem: function (cartItemId) {
        RestClient.delete("cart-items/" + cartItemId, function () {
            CartService.load(); // Lab 10: ponovo učitaj listu nakon brisanja!
        });
    },

    checkout: function () {
        const user = AuthService.getCurrentUser();
        if (!user) {
            window.location.hash = "#login";
            return;
        }

        const userId = user.id || user.user_id || user.sub;
        const address = $("#shipping-address").val().trim();
        const alertBox = $("#checkout-alert");
        alertBox.addClass("d-none").removeClass("alert-danger alert-success");

        if (address.length < 5) {
            alertBox.removeClass("d-none").addClass("alert-danger")
                .text("Unesite punu adresu dostave (najmanje 5 karaktera).");
            return;
        }

        const btn = $("#btn-submit-checkout");
        const originalHtml = btn.html();
        btn.prop("disabled", true).html('<i class="fa-solid fa-spinner fa-spin me-2"></i> Slanje narudžbe...');

        RestClient.post("orders/checkout", {
            user_id: userId,
            shipping_address: address
        }, function (order) {
            btn.prop("disabled", false).html(originalHtml);
            alert(`Narudžba #${order.id} je uspješno kreirana! Hvala na kupovini.`);
            $("#shipping-address").val("");
            CartService.load();
            window.location.hash = "#dashboard";
        }, function (jqXHR) {
            btn.prop("disabled", false).html(originalHtml);
            const msg = (jqXHR.responseJSON && (jqXHR.responseJSON.error || jqXHR.responseJSON.message))
                || "Greška prilikom kreiranja narudžbe.";
            alertBox.removeClass("d-none").addClass("alert-danger").text(msg);
        });
    }
};
const DashboardService = {
    init: function () {
        const user = AuthService.getCurrentUser();
        if (!user) {
            window.location.hash = "#login";
            return;
        }

        const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ") || "Korisnik";
        $("#dashboard-welcome").text("Dobrodošli, " + fullName);
        $("#dashboard-email").text(user.email || "");

        DashboardService.load();
    },

    load: function () {
        const user = AuthService.getCurrentUser();
        if (!user) return;
        const userId = user.id || user.user_id || user.sub;

        $("#dashboard-loading").removeClass("d-none");
        $("#dashboard-empty").addClass("d-none");
        $("#dashboard-orders-list").empty();

        RestClient.get("users/" + userId + "/orders", function (orders) {
            $("#dashboard-loading").addClass("d-none");
            DashboardService.render(Array.isArray(orders) ? orders : []);
        }, function () {
            $("#dashboard-loading").addClass("d-none");
            $("#dashboard-empty").removeClass("d-none");
        });
    },

    render: function (orders) {
        if (!orders || orders.length === 0) {
            $("#dashboard-empty").removeClass("d-none");
            return;
        }

        const statusBadges = {
            pending: '<span class="badge bg-warning text-dark">Na čekanju</span>',
            processing: '<span class="badge bg-info text-dark">U obradi</span>',
            shipped: '<span class="badge bg-primary">Poslano</span>',
            completed: '<span class="badge bg-success">Isporučeno</span>',
            cancelled: '<span class="badge bg-danger">Otkazano</span>'
        };

        let html = "";
        orders.forEach(function (order) {
            const badge = statusBadges[order.status] || `<span class="badge bg-secondary">${order.status}</span>`;
            const dateStr = order.created_at ? order.created_at.split(" ")[0] : "-";
            const total = parseFloat(order.total_amount || 0).toFixed(2);

            html += `
                <div class="col-12">
                    <div class="card cart-card rounded-4 p-4">
                        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
                            <div>
                                <span class="text-secondary small">Narudžba #${order.id} • Datum: ${dateStr}</span>
                                <h3 class="h6 fw-bold text-white mt-1 mb-1">
                                    <i class="fa-solid fa-location-dot text-danger me-1"></i> ${order.shipping_address || "Adresa nije navedena"}
                                </h3>
                            </div>
                            <div class="text-end">
                                <div class="mb-1">${badge}</div>
                                <span class="fs-5 fw-bold text-white">${total} BAM</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        $("#dashboard-orders-list").html(html);
    }
};
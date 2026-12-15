const AuthService = {
    parseJwt: function (token) {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );
            return JSON.parse(jsonPayload);
        } catch (e) {
            return null;
        }
    },

    getCurrentUser: function () {
        const token = localStorage.getItem("user_token");
        if (!token) return null;

        const payload = AuthService.parseJwt(token);
        if (!payload) {
            const savedUser = localStorage.getItem("user_data");
            return savedUser ? JSON.parse(savedUser) : null;
        }

        if (payload.exp && Date.now() >= payload.exp * 1000) {
            localStorage.removeItem("user_token");
            localStorage.removeItem("user_data");
            return null;
        }

        return payload.user ? payload.user : payload;
    },

    updateNavbar: function () {
        const user = AuthService.getCurrentUser();
        const navActions = $("#navbar-auth-actions");
        if (!navActions.length) return;

        if (!user) {
            navActions.html(`
                <a href="#cart" class="icon-btn" aria-label="Korpa">
                    <i class="fa-solid fa-bag-shopping"></i>
                </a>
                <a href="#login" class="btn btn-outline-custom btn-sm">
                    <i class="fa-regular fa-user me-1"></i> Prijava
                </a>
            `);
            return;
        }

        const displayName = user.first_name || user.name || (user.email ? user.email.split("@")[0] : "Korisnik");
        const isAdmin = (user.role || "").toLowerCase() === "admin";

        navActions.html(`
            <a href="#cart" class="icon-btn" aria-label="Korpa" title="Korpa">
                <i class="fa-solid fa-bag-shopping"></i>
            </a>
            ${isAdmin ? `
                <a href="#admin" class="btn btn-accent btn-sm">
                    <i class="fa-solid fa-shield-halved me-1"></i> Admin Panel
                </a>
            ` : `
                <a href="#dashboard" class="btn btn-outline-custom btn-sm">
                    <i class="fa-regular fa-user me-1"></i> ${displayName}
                </a>
            `}
            <button type="button" class="btn btn-outline-danger btn-sm" onclick="AuthService.logout()" title="Odjava">
                <i class="fa-solid fa-right-from-bracket"></i>
            </button>
        `);
    },

    bindGlobalAuthHandlers: function () {
        $(document).off("submit", "#login-form").on("submit", "#login-form", function (e) {
            e.preventDefault();
            AuthService.initLogin();
            if ($(this).valid()) {
                AuthService.submitLogin();
            }
        });

        $(document).off("submit", "#register-form").on("submit", "#register-form", function (e) {
            e.preventDefault();
            AuthService.initRegister();
            if ($(this).valid()) {
                AuthService.submitRegister();
            }
        });
    },

    initLogin: function () {
        const form = $("#login-form");
        if (!form.length || form.data("validator")) return;

        form.validate({
            rules: {
                email: { required: true, email: true },
                password: { required: true, minlength: 6 }
            },
            messages: {
                email: {
                    required: "Unesite vašu e-mail adresu.",
                    email: "Unesite ispravan format e-mail adrese."
                },
                password: {
                    required: "Unesite lozinku.",
                    minlength: "Lozinka mora imati najmanje 6 karaktera."
                }
            },
            errorClass: "text-danger small mt-1 d-block",
            errorPlacement: function (error, element) {
                if (element.parent(".input-group").length) {
                    error.insertAfter(element.parent());
                } else {
                    error.insertAfter(element);
                }
            }
        });
    },

    submitLogin: function () {
        const form = $("#login-form");
        const alertBox = $("#login-alert");
        alertBox.addClass("d-none").removeClass("alert-danger alert-success");

        const btn = form.find('button[type="submit"]');
        const originalHtml = btn.html();
        btn.prop("disabled", true).html('<i class="fa-solid fa-spinner fa-spin me-2"></i> Prijava u toku...');

        const payload = {
            email: $("#login-email").val().trim(),
            password: $("#login-password").val()
        };

        RestClient.post("auth/login", payload, function (res) {
            btn.prop("disabled", false).html(originalHtml);

            const token = typeof res === "string"
                ? res
                : (res.token || res.jwt || (res.data && (res.data.token || res.data.jwt)));

            if (!token) {
                console.log("Login odgovor sa servera:", res);
                alertBox.removeClass("d-none").addClass("alert-danger").text("Server nije vratio validan token.");
                return;
            }

            localStorage.setItem("user_token", token);
            if (res && typeof res === "object" && res.user) {
                localStorage.setItem("user_data", JSON.stringify(res.user));
            }

            AuthService.updateNavbar();

            const user = AuthService.getCurrentUser();
            const isAdmin = user && (user.role || "").toLowerCase() === "admin";
            window.location.hash = isAdmin ? "#admin" : "#home";
        }, function (jqXHR) {
            btn.prop("disabled", false).html(originalHtml);
            const msg = (jqXHR.responseJSON && (jqXHR.responseJSON.error || jqXHR.responseJSON.message)) || "Pogrešan e-mail ili lozinka.";
            alertBox.removeClass("d-none").addClass("alert-danger").text(msg);
        });
    },

    initRegister: function () {
        const form = $("#register-form");
        if (!form.length || form.data("validator")) return;

        form.validate({
            rules: {
                first_name: { required: true, minlength: 2 },
                last_name: { required: true, minlength: 2 },
                email: { required: true, email: true },
                password: { required: true, minlength: 8 },
                confirm_password: { required: true, equalTo: "#register-password" }
            },
            messages: {
                first_name: {
                    required: "Unesite ime.",
                    minlength: "Ime mora imati najmanje 2 slova."
                },
                last_name: {
                    required: "Unesite prezime.",
                    minlength: "Prezime mora imati najmanje 2 slova."
                },
                email: {
                    required: "Unesite e-mail adresu.",
                    email: "Unesite ispravan format e-mail adrese."
                },
                password: {
                    required: "Unesite lozinku.",
                    minlength: "Lozinka mora imati najmanje 8 karaktera."
                },
                confirm_password: {
                    required: "Potvrdite lozinku.",
                    equalTo: "Lozinke se ne podudaraju."
                }
            },
            errorClass: "text-danger small mt-1 d-block",
            errorPlacement: function (error, element) {
                if (element.parent(".input-group").length) {
                    error.insertAfter(element.parent());
                } else {
                    error.insertAfter(element);
                }
            }
        });
    },

    submitRegister: function () {
        const form = $("#register-form");
        const alertBox = $("#register-alert");
        alertBox.addClass("d-none").removeClass("alert-danger alert-success");

        const btn = form.find('button[type="submit"]');
        const originalHtml = btn.html();
        btn.prop("disabled", true).html('<i class="fa-solid fa-spinner fa-spin me-2"></i> Kreiranje naloga...');

        const payload = {
            first_name: $("#register-firstName").val().trim(),
            last_name: $("#register-lastName").val().trim(),
            email: $("#register-email").val().trim(),
            password: $("#register-password").val()
        };

        RestClient.post("auth/register", payload, function () {
            btn.prop("disabled", false).html(originalHtml);
            alertBox.removeClass("d-none").addClass("alert-success")
                .text("Nalog je uspješno kreiran! Preusmjeravanje na prijavu...");
            form[0].reset();

            setTimeout(function () {
                window.location.hash = "#login";
            }, 1200);
        }, function (jqXHR) {
            btn.prop("disabled", false).html(originalHtml);
            const msg = (jqXHR.responseJSON && (jqXHR.responseJSON.error || jqXHR.responseJSON.message)) || "Greška pri registraciji. Provjerite podatke.";
            alertBox.removeClass("d-none").addClass("alert-danger").text(msg);
        });
    },

    logout: function () {
        localStorage.removeItem("user_token");
        localStorage.removeItem("user_data");
        AuthService.updateNavbar();
        window.location.hash = "#home";
    }
};

AuthService.bindGlobalAuthHandlers();
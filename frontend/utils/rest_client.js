const RestClient = {
    get: function (url, callback, error_callback) {
        $.ajax({
            url: Constants.PROJECT_BASE_URL + url,
            type: "GET",
            beforeSend: function (xhr) {
                const token = localStorage.getItem("user_token");
                if (token) {
                    xhr.setRequestHeader("Authorization", "Bearer " + token);
                }
            },
            success: function (response) {
                if (callback) callback(response);
            },
            error: function (jqXHR) {
                if (error_callback) {
                    error_callback(jqXHR);
                } else {
                    console.error("GET error:", jqXHR.responseJSON || jqXHR.statusText);
                }
            }
        });
    },

    post: function (url, data, callback, error_callback) {
        $.ajax({
            url: Constants.PROJECT_BASE_URL + url,
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(data),
            beforeSend: function (xhr) {
                const token = localStorage.getItem("user_token");
                if (token) {
                    xhr.setRequestHeader("Authorization", "Bearer " + token);
                }
            },
            success: function (response) {
                if (callback) callback(response);
            },
            error: function (jqXHR) {
                if (error_callback) {
                    error_callback(jqXHR);
                } else {
                    alert(jqXHR.responseJSON?.error || "Greška prilikom slanja zahtjeva.");
                }
            }
        });
    },

    put: function (url, data, callback, error_callback) {
        $.ajax({
            url: Constants.PROJECT_BASE_URL + url,
            type: "PUT",
            contentType: "application/json",
            data: JSON.stringify(data),
            beforeSend: function (xhr) {
                const token = localStorage.getItem("user_token");
                if (token) {
                    xhr.setRequestHeader("Authorization", "Bearer " + token);
                }
            },
            success: function (response) {
                if (callback) callback(response);
            },
            error: function (jqXHR) {
                if (error_callback) {
                    error_callback(jqXHR);
                } else {
                    alert(jqXHR.responseJSON?.error || "Greška prilikom ažuriranja.");
                }
            }
        });
    },

    delete: function (url, callback, error_callback) {
        $.ajax({
            url: Constants.PROJECT_BASE_URL + url,
            type: "DELETE",
            beforeSend: function (xhr) {
                const token = localStorage.getItem("user_token");
                if (token) {
                    xhr.setRequestHeader("Authorization", "Bearer " + token);
                }
            },
            success: function (response) {
                if (callback) callback(response);
            },
            error: function (jqXHR) {
                if (error_callback) {
                    error_callback(jqXHR);
                } else {
                    alert(jqXHR.responseJSON?.error || "Greška prilikom brisanja.");
                }
            }
        });
    }
};
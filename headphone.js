// ===== FETCH JSON & AUTO-FILL WHEN INPUT FOCUS =====
fetch("blinkit.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("firstName").addEventListener("focus", function () {
            this.value = data.user.firstName;
        });

        document.getElementById("lastName").addEventListener("focus", function () {
            this.value = data.user.lastName;
        });

        document.getElementById("email").addEventListener("focus", function () {
            this.value = data.user.email;
        });

        document.getElementById("subject").addEventListener("focus", function () {
            this.value = data.user.subject;
        });
    })
    .catch(error => console.log("Error loading JSON:", error));


// ===== SEND QUERY BUTTON FUNCTION =====
document.getElementById("sendBtn").addEventListener("click", function (event) {

    // ---- Get all form values and convert to JSON ----
    let formData = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    console.log("FORM JSON DATA:", JSON.stringify(formData));

    // ---- Button animation ----
    let button = event.target;
    button.innerText = "Request Success";
    button.style.backgroundColor = "white";
    button.style.color = "orange";

    setTimeout(() => {
        button.innerText = "Send Query";
        button.style.backgroundColor = "orange";
        button.style.color = "white";
    }, 2000);
});



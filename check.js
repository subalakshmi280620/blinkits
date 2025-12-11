fetch("blinkit.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("firstname").addEventListener("focus", function () {
            this.value = data.users.firstname;
        });

        document.getElementById("lastname").addEventListener("focus", function () {
            this.value = data.users.lastname;
        });
        document.getElementById("country").addEventListener("focus", function () {
            this.value = data.users.country;
        });
        document.getElementById("phone").addEventListener("focus", function () {
            this.value = data.users.phone;
        });
        document.getElementById("email").addEventListener("focus", function () {
            this.value = data.users.email;
        });

        document.getElementById("address").addEventListener("focus", function () {
            this.value = data.users.address;
        });
        document.getElementById("state").addEventListener("focus", function () {
            this.value = data.users.state;
        });
        document.getElementById("zipcode").addEventListener("focus", function () {
            this.value = data.users.zipcode;
        });

        document.getElementById("deliveryaddress").addEventListener("focus", function () {
            this.value = data.users.deliveryaddress;
        });
    })
    .catch(error => console.log("Error loading JSON:", error));
let formData = {
    firstname: document.getElementById("firstname").value,
    lastname: document.getElementById("lastname").value,
    country: document.getElementById("country").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    state: document.getElementById("state").value,
    zipcode: document.getElementById("zipcode").value,
    deliveryaddress: document.getElementById("deliveryaddress").value
};

console.log("FORM JSON DATA:", JSON.stringify(formData));

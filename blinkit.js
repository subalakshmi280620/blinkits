function openLogin() {
    document.getElementById("loginOverlay").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginOverlay").style.display = "none";
}

function loginUser() {
    // Close login popup
    document.getElementById("loginOverlay").style.display = "none";

    // Show success popup
    document.getElementById("successOverlay").style.display = "flex";

    // After 2 seconds redirect
    setTimeout(() => {
        document.getElementById("successOverlay").style.display = "none";
        window.location.href = "index1.html";   // Redirect to home page
    }, 2000);
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        // Close all other items
        faqItems.forEach(el => {
            if (el !== item) {
                el.classList.remove("active");
                el.querySelector(".faq-answer").style.maxHeight = null;
            }
        });

        // Toggle this item
        item.classList.toggle("active");
        const answer = item.querySelector(".faq-answer");

        if (item.classList.contains("active")) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }
    });
});

let products = [
    {
        img: "images/Screenshot (665).png",
        price: "$29",
        offer: "25% Big Offer Coming Soon",
        name: "Gift Combo"
    },
    {
        img: "images/Screenshot (670).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Airport Bands"
    },
    {
        img: "images/Screenshot (666).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Ink Blue Pen"
    },
    {
        img: "images/Screenshot (702).png",
        price: "$29",
        offer: "25% Big Offer Coming Soon",
        name: "Carrot"
    },
    {
        img: "images/Screenshot (668).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Fruits and Vegetables"
    },
    {
        img: "images/Screenshot (710).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Electronics and Accessories"
    }
];

let index = 0;

function changeProduct() {
    let product = products[index];

    document.getElementById("productImg").src = product.img;
    document.getElementById("productPrice").textContent = "Price : " + product.price;
    document.getElementById("productOffer").textContent = product.offer;
    document.getElementById("productName").textContent = product.name;

    index++;
    if (index >= products.length) {
        index = 0;
    }
}

changeProduct();      // show first product immediately
setInterval(changeProduct, 3000);  // auto change every 3 sec

let products1 = [
    {
        img: "images/Screenshot (665).png",
        price: "$29",
        offer: "25% Big Offer Coming Soon",
        name: "Gift Combo"
    },
    {
        img: "images/Screenshot (670).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Airport Bands"
    },
    {
        img: "images/Screenshot (666).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Ink Blue Pen"
    },
    {
        img: "images/Screenshot (702).png",
        price: "$29",
        offer: "25% Big Offer Coming Soon",
        name: "Carrot"
    },
    {
        img: "images/Screenshot (668).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Fruits and Vegetables"
    },
    {
        img: "images/Screenshot (710).png",
        price: "$29",
        offer: "25% Big offer Coming Soon",
        name: "Electronics and Accessories"
    }
];

let index1 = 0;

function changeProduct1() {
    let product = products1[index1];

    document.getElementById("productImg1").src = product.img;
    document.getElementById("productPrice1").textContent = "Price : " + product.price;
    document.getElementById("productOffer1").textContent = product.offer;
    document.getElementById("productName1").textContent = product.name;

    index1++;
    if (index1 >= products1.length) {
        index1 = 0;
    }
}

changeProduct1();      // show first product immediately
setInterval(changeProduct1, 3000);  // auto change every 3 sec



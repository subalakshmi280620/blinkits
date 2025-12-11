document.addEventListener("DOMContentLoaded", () => {

    const proceedBtn = document.getElementById("proceedBtn");
    const payBtn = document.getElementById("payBtn");
    const timerEl = document.getElementById("timer");

    // Pay page → Gpay page
    if (proceedBtn) {
        proceedBtn.addEventListener("click", () => {
            window.location.href = "gpay.html";
        });
    }

    // Gpay page → Success page
    if (payBtn) {
        payBtn.addEventListener("click", () => {
            window.location.href = "success.html";
        });
    }

    // Success page → Timer Page (order.html)
    const successMsg = document.querySelector(".success-page");
    if (successMsg) {
        setTimeout(() => {
            window.location.href = "order.html";
        }, 3000);
    }

    // Timer Page → Delivered page
    if (timerEl) {
        let time = 10; // 10 seconds

        let countdown = setInterval(() => {
            time--;
            timerEl.textContent = "0:" + (time < 10 ? "0" + time : time);

            if (time < 0) {
                clearInterval(countdown);
                window.location.href = "delivered.html";
            }
        }, 1000);
    }

    // Delivered page → Invoice page automatically
    const deliveredPage = document.querySelector(".delivered-page");
    if (deliveredPage) {
        setTimeout(() => {
            window.location.href = "invoice.html"; 
        }, 4000); // 4 seconds
    }

});

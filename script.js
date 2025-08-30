document.addEventListener("DOMContentLoaded", function () {
    let didOpen = false;

    const heart = document.querySelector("#solid-heart");
    const msgContainer = document.querySelector("#message-container");
    const messagePage1 = document.querySelector("#message-page-1");
    const messagePage2 = document.querySelector("#message-page-2");
    const page1 = document.querySelector("#page-1");
    const page2 = document.querySelector("#page-2");
    const nextBtn = document.querySelector("#next-page");
    const prevBtn = document.querySelector("#prev-page");
    const gallery = document.querySelector(".gallery");

    const md = window.markdownit({ html: true });

    function loadMessage() {
        console.log("Loading message...");
        const timestamp = new Date().getTime();
        fetch(`message.txt?t=${timestamp}`)
            .then((response) => {
                console.log("Response status:", response.status);
                return response.text();
            })
            .then((data) => {
                console.log("Message data loaded:", data);
                const pages = data.split('---');
                
                if (pages.length >= 2) {
                    messagePage1.innerHTML = md.render(pages[0]);
                    messagePage2.innerHTML = md.render(pages[1]);
                } else {
                    messagePage1.innerHTML = md.render(data);
                }
                
                console.log("Message rendered to HTML");
            })
            .catch((error) => {
                console.error("Error loading message:", error);
                messagePage1.innerHTML = `Error loading message: <code>${error}</code>`;
            });
    }

    function showPage(pageNumber) {
        if (pageNumber === 1) {
            page1.classList.remove("hidden");
            page1.classList.add("active");
            page2.classList.add("hidden");
            page2.classList.remove("active");
        } else {
            page2.classList.remove("hidden");
            page2.classList.add("active");
            page1.classList.add("hidden");
            page1.classList.remove("active");
        }
    }

    nextBtn.addEventListener("click", () => {
        showPage(2);
    });

    prevBtn.addEventListener("click", () => {
        showPage(1);
    });

    loadMessage();

    const images = document.querySelectorAll(".gallery img");
    images.forEach((img, index) => {
        img.style.opacity = "1";
        img.style.transform = "scale(1)";
        img.style.zIndex = index === 0 ? "10" : "1";
    });

    heart.addEventListener("click", function () {
        if (didOpen) return;

        didOpen = true;
        msgContainer.classList.remove("hidden");
        msgContainer.classList.add("show");
        showPage(1);
        console.log("Heart clicked, message container shown");
    });

    function startGalleryAnimation() {
        let index = 0;

        function cycleImages() {
            images.forEach((img) => {
                img.style.opacity = "0";
                img.style.transform = "scale(1)";
                img.style.zIndex = "1";
            });

            const currentImage = images[index];
            currentImage.style.opacity = "1";
            currentImage.style.transform = "scale(1.1)";
            currentImage.style.zIndex = "10";

            index = (index + 1) % images.length;

            setTimeout(cycleImages, 3000);
        }

        cycleImages();
    }

    startGalleryAnimation();
});



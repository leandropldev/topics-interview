document.addEventListener("DOMContentLoaded", () => {

    const tabsContainer = document.getElementById("tabs");
    const topicsContainer = document.getElementById("topics-container");

    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modalBody");
    const closeModal = document.getElementById("closeModal");

    function createTabs() {

        Object.keys(interviewTopics).forEach((session, index) => {

            const button = document.createElement("button");
            button.classList.add("tab");
            button.textContent = session;

            button.addEventListener("click", () => {
                document
                    .querySelectorAll(".tab")
                    .forEach(tab => tab.classList.remove("active"));

                button.classList.add("active");

                loadTopics(session);
            });

            tabsContainer.appendChild(button);

            if (index === 0) {
                button.click();
            }
        });
    }

    function loadTopics(session) {

        topicsContainer.innerHTML = "";

        interviewTopics[session].forEach(topic => {

            const card = document.createElement("div");
            card.classList.add("topic-card");

            card.innerHTML = `
                <h3>${topic.title}</h3>
                <p>${topic.smallSummary}</p>
            `;

            card.addEventListener("click", () => {
                openTopic(topic);
            }); 

            topicsContainer.appendChild(card);
        });
    }

    function openTopic(topic) {

        let html = `
            <h2>${topic.title}</h2>
            <p class="topic-summary">${topic.summary}</p>

            <h3>Most Asked Questions</h3>
        `;

        topic.questions.forEach(item => {
            html += `
                <div class="qa-item">
                    <strong>Q:</strong> ${item.question}
                    <br><br>
                    <div class="answer">
                        ${item.answerHtml ?? item.answer}
                    </div>
                </div>
            `;
        });

        modalBody.innerHTML = html;
        modal.style.display = "flex";
    }

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    function closePopup() {
        modal.style.display = "none";
    }

    closeModal.addEventListener("click", closePopup);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closePopup();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.style.display === "flex") {
            closePopup();
        }
    });

    createTabs();
});
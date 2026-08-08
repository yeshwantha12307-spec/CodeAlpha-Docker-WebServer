/* =========================================
   CODEALPHA DOCKER WEB SERVER
   Frontend Application Logic
   ========================================= */

const apiResult = document.getElementById("api-result");


/*
 * Check Backend API Health
 */
async function checkBackend() {

    apiResult.classList.remove("success");

    apiResult.innerHTML = `
        <strong>Checking backend service...</strong>
    `;

    try {

        const response = await fetch("/api/health");

        if (!response.ok) {
            throw new Error("Backend returned an error");
        }

        const data = await response.json();

        apiResult.classList.add("success");

        apiResult.innerHTML = `
            <strong>✅ Backend Healthy</strong><br>
            Service: ${data.service}<br>
            Status: ${data.status}<br>
            Environment: ${data.environment}
        `;

    } catch (error) {

        apiResult.innerHTML = `
            <strong>⚠️ Backend Unavailable</strong><br>
            Make sure the backend container is running.
        `;

        console.error(
            "Backend health check failed:",
            error
        );
    }
}


/*
 * Display page load information
 */
window.addEventListener("load", () => {

    console.log(
        "🚀 CodeAlpha Docker Web Server loaded successfully"
    );

    console.log(
        "Frontend container is ready."
    );

});
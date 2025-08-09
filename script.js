document.getElementById("entryForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("confirmation").textContent = "✅ You are entered! Good luck!";
});

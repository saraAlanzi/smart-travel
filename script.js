document.getElementById("travelForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let budget = document.getElementById("budget").value;
    let days = document.getElementById("days").value;
    let type = document.getElementById("type").value;
    let season = document.getElementById("season").value;

    let result = document.getElementById("result");

    let destination = "";
    let reason = "";

    if (budget <= 3000 && type === "shopping") {
        destination = "دبي";
        reason = "تناسب ميزانيتك ومثالية للتسوق";
    } else if (budget <= 4000 && type === "relax") {
        destination = "تركيا";
        reason = "مناسبة للاسترخاء والطبيعة";
    } else if (budget > 5000 && type === "adventure") {
        destination = "سويسرا";
        reason = "مغامرات وطبيعة خلابة";
    } else {
        destination = "ماليزيا";
        reason = "خيار متوازن يناسب أغلب الرحلات";
    }

    result.innerHTML = `
        ✈️ الوجهة: ${destination} <br>
        💡 السبب: ${reason}
    `;
});
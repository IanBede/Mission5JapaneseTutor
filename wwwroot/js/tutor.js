$(function () {
    $("#calcBtn").click(function () {

        let hours = parseFloat($("#hours").val());
        let rate = parseFloat($("#rate").val());

        if (isNaN(hours) || hours <= 0) {
            alert("Enter positive hours");
            return;
        }

        let total = hours * rate;
        $("#total").val(total.toFixed(2));
    });
});

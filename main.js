function checkGrade() {

    let varGWA = document.getElementById("userGWA").value;

        if (varGWA >= 94 && varGWA <= 100){
            window.alert("Excellent!");
        }
        else if (varGWA >= 87 && varGWA <= 93){
            window.alert("Above Standard!");
        }
        else if (varGWA >= 80 && varGWA <= 86){
            window.alert("Standard!");
        }
        else if (varGWA >= 75 && varGWA <= 79){
            window.alert("Needs Improvement!");
        }
        else {
            window.alert("Failed!");
        }
}
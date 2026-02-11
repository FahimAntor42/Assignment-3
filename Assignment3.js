function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid"; }

        let discountAmount = (currentPrice * discount) / 100;
        let finalPrice = currentPrice - discountAmount;
        return finalPrice.toFixed(3);
    
}


function validOtp(otp) {
       if (typeof otp !== "string") {
        return "Invalid";}

      if (otp.length === 8 && otp.startsWith("ph-") ) {
        return true;}
      else {return false;}
}



function finalScore(omr) {
    if (typeof omr !== "object" || Array.isArray(omr) || omr === null) {
        return "Invalid"
    }

    let totalQuestions = omr.right + omr.wrong + omr.skip;
    if (totalQuestions !== 100){
        return "Invalid"

    }

let score = omr.right - (omr.wrong * 0.5); {
    return Math.round(score);}
}


function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "Invalid";
    }
    let haCount = 0;
    let naCount = 0;

    for (let item of array) {
        if (item === "ha") {
           haCount = haCount + 1; }
        else if (item === "na") {
            naCount = naCount + 1;}
    }

     if (haCount > naCount) {
        return true;
     }

     else if (haCount === naCount){
        return "equal";

     }

     else {
        return false;
     }
}



function analyzeText(str) {
    if (typeof str !== "string" || str.trim().length === 0) {
        return "Invalid";

    }

    let totalChars = str.split(" ").join("").length;
    let words = str.split(" ");
    let maxWord = "";
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > maxWord.length) {
            maxWord = words[i];
        }
    }
    return {
        longwords: maxWord,
        token: totalChars
    };
}
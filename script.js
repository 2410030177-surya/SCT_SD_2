let randomNumber = Math.floor(Math.random() * 100) + 1;
let count = 0;

function checkGuess(){

    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    count++;

    if(guess < randomNumber){
        message.innerHTML = "📉 Too Low!";
    }
    else if(guess > randomNumber){
        message.innerHTML = "📈 Too High!";
    }
    else{
        message.innerHTML =
        "🎉 Correct! The number was " + randomNumber;

        document.getElementById("attempts").innerHTML =
        "Attempts: " + count;
    }
}
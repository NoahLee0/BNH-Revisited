let wins = 0;
let cWins = 0;
choices = ["Bear", "Ninja", "Hunter"];
document.getElementById("again").style.display = "none";

function playGame(select)
{
    let cSelect = choices[Math.floor(Math.random() * 3)];
    let result;
    let output = `You chose ${select}. <br><br>
    The computer chose ${cSelect} <br><br>`;

    if (select === `Bear` && cSelect === `Bear`) {
    result = `tie`;
    } else if (select === `Ninja` && cSelect === `Ninja`) {
    result = `tie`;
    } else if (select === `Hunter` && cSelect === `Hunter`) {
    result = `tie`;
    } else if (select === `Bear` && cSelect=== `Ninja`) {
    result = `win`;
    } else if (select === `Ninja` && cSelect=== `Hunter`) {
    result = `win`;
    } else if (select === `Hunter` && cSelect=== `Bear`) {
    result = `win`;
    } else if (select === `Hunter` && cSelect=== `Ninja`) {
    result = `lose`;
    } else if (select === `Bear` && cSelect=== `Hunter`) {
    result = `lose`;
    } else if (select === `Ninja` && cSelect=== `Bear`) {
    result = `lose`;
    }
    //Conditions for winning and losing

    

    switch (result) {
    case `tie`:
        output += "You tie.";     
        break;

    case `win`:
        output += "You win!";   
        wins ++;
        break;

    case `lose`:
        output += "The computer wins!";
        cWins ++;
        break;
    }
    //Translates the code from above into messages to the user
    document.getElementById("results").innerHTML = output;
    document.getElementById("wins").innerHTML = `Your Wins: ${wins} <br>
    Computer Wins: ${cWins}`;

    document.getElementById("again").style.display = "block"
    document.getElementById("bear").disabled = true;
    document.getElementById("ninja").disabled = true;
    document.getElementById("hunter").disabled = true;
}

document.getElementById("bear").addEventListener("click", function()
{
    playGame("Bear");
})
document.getElementById("ninja").addEventListener("click", function()
{
    playGame("Ninja");
})
document.getElementById("hunter").addEventListener("click", function()
{
    playGame("Hunter");
})
document.getElementById("playAgain").addEventListener("click", function()
{
    document.getElementById("again").style.display = "none"
    document.getElementById("bear").disabled = false;
    document.getElementById("ninja").disabled = false;
    document.getElementById("hunter").disabled = false;
    document.getElementById("results").innerHTML = "";
    document.getElementById("wins").innerHTML = "";
})
function rollDice(){
    const num = document.getElementById("rollnum").value ;
    const diceres = document.getElementById("results");
    const diceimg = document.getElementById("diceImages");
    const values =[];
    const images = [];

    for(let i = 0; i< num; i++){
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="dice_images/dice-six-faces-${value}.png" alt="dice ${value}">`);
    }
    diceres.textContent = `dice: ${values.join(', ')}`;
    diceimg.innerHTML = images.join('');
}

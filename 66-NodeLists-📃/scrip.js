// Node List = Static collection of html elements by (ID, Class, Element)
//             Can be created by using querySelectorALL()
//             Similar to an array, but no (map, filter, reduce)
//             NodeList won't update to automatically reflect changes


let buttons = document.querySelectorAll(".myButton");



buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.style.backgroundColor ="Tomato";
    });
    button.addEventListener("mouseover", event =>{
        event.target.style.backgroundColor = "hsl(180, 100%, 30%)"
    });
    button.addEventListener("mouseout", event =>{
        event.target.style.backgroundColor = " hsl(180, 100%, 50%"
    });    
    button.style.backgroundColor = "Green";
    button.textContent += "🤨";
})

const newButton = document.createElement("button");
newButton.textContent = "Button 9";
newButton.classList = "myButton";
document.body.appendChild(newButton);


// Node list is Static so i need to add them again
buttons = document.querySelectorAll(".myButton");
console.log(buttons);
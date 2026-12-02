// classList = Element property in javascript used to interact with an elements list of classes (CSS classes)
//             Allows you to make reusable classes for many elements across webpage.

// add()
// remove()
// toggle(Remove if present, Add if not)
// replace(oldClass, newClass)
// contains()


const myButton = document.getElementById("myButton");

myButton.classList.add("enabled")
myButton.classList.remove("enabled")

// myButton.addEventListener("mouseover", event => {
//         event.target.classList.add("hover")
// })
// myButton.addEventListener("mouseout", event => {
//         event.target.classList.remove("hover")
// })


myButton.addEventListener("mouseover", event => {
        event.target.classList.toggle("hover")
})
myButton.addEventListener("mouseout", event => {
        event.target.classList.toggle("hover")
})

myButton.addEventListener("click", event =>{
    event.target.classList.replace("hover", "hoverPink")
})
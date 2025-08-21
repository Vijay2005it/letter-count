const textarea = document.querySelector("#textarea")
const Button = document.querySelector("#btn")
const Show = document.querySelector("#show")

Button.addEventListener("click" , () =>{
    const max = 100
    const typed = textarea.value.length
    const remaining = max - typed 

    Show.textContent= `Typed ${typed}/100 | Remaining ${remaining}`
})
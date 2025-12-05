let ButtonEl = document.querySelector(".generated-button ");
let Hex = document.querySelector('#hex')

ButtonEl.addEventListener('click', () => {
    let gradient = generatedRGBColor()
    // Hex.textContent = generatedRGBColor()
    document.body.style.background = gradient;
    document.button.style.background = generatedRGBColor()
} )

// let BaseHex = '0123456789abcdef'

function generatedRGBColor() {
    let Red = Math.trunc(Math.random() * 255)
    let Green = Math.trunc(Math.random() * 255)
    let Blue = Math.trunc(Math.random() * 255)
    let Red2 = Math.trunc(Math.random() * 255)
    let Green2 = Math.trunc(Math.random() * 255)
    let Blue2 = Math.trunc(Math.random() * 255)
    let Red3 = Math.trunc(Math.random() * 255)
    let Green3 = Math.trunc(Math.random() * 255)
    let Blue3 = Math.trunc(Math.random() * 255)
    

    return `linear-gradient(90deg, 
        rgb(${Red}, ${Green}, ${Blue}) 0%, 
        rgb(${Red2}, ${Green2}, ${Blue2}) 50%, 
        rgb(${Red3}, ${Green3}, ${Blue3}) 100%)`;
}
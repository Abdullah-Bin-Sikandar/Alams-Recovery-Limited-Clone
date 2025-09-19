// Get the first element with the class "navbar"
const navbar = document.getElementsByClassName("navbar")[0];

// Function to generate a random box-shadow value
function getRandomShadow() {

    const color = `rgba(${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},${Math.floor(Math.random()*256)},7)`;
    return `0px 0px 20px 7px ${color}`;
}

// Every 2 seconds, update the navbar's box-shadow with a new random value
setInterval(() => {
    navbar.style.boxShadow = getRandomShadow();
}, 1000);





























// const nav = getElementsByClassName("navbar")[0];
// function getRandomShadoww(){
//     const x = Math.floor(Math.random());
//     const y = Math.floor(Math.random());
//     const color = rgba`${x,y,3,0.6}px`
//     return `(22)px (23)px (30)px ${color}px`
// }
// // Every 2 seconds, update the navbar's box-shadow with a new random value
// setInterval(() => {
//     navbar.style.boxShadow = getRandomShadow();
// }, 2000);


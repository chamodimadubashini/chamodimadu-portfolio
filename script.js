
console.log("Welcome to my Portfolio!");
// Welcome message
console.log("Welcome to Chamodi's Portfolio!");

// Current year in footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Chamodi. All Rights Reserved.`;
}
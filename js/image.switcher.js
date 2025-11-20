/* JavaScript for the week 8 index.html file. The images that the script should cycle through
   are images/banner1.jpg, images/banner2.jpg, and images/banner3.jpg
 */

// Array of image paths to cycle through
const imagesToCycle = [
    "images/banner1.jpg",
    "images/banner2.jpg",
    "images/banner3.jpg"
];

// Tracks the index of the currently displayed image
let currentImageIndex = 0;


/**
 * Preloads the given list of images into the browser cache.
 * @param {string[]} imageArray - An array of image source paths to preload.
 */
function preloadImages(imageArray) {
    // Loop through the image source paths provided in the array
    for (const src of imageArray) {
        // Create a new Image object; this forces the browser to download and cache the image
        const img = new Image();
        img.src = src;
        console.log("Preloaded: " + src);
    }
}


/**
 * Switches the main banner image to the next one in the cycle.
 */
function switchImage() {
    // Get the image element on the page
    const imgElement = document.querySelector("#main-image img");

    // Calculate the index of the next image. The modulo operator (%) ensures the index
    // wraps back to 0 when it exceeds the array length.
    currentImageIndex = (currentImageIndex + 1) % imagesToCycle.length;

    // Update the image source (src) attribute
    imgElement.src = imagesToCycle[currentImageIndex];

    // Optional: Update the caption to match the new image
    const captionElement = document.getElementById("main-image-caption");
    if (captionElement) {
         captionElement.textContent = `Capella Volunteers - Volunteer Today! (Banner ${currentImageIndex + 1})`;
    }

    console.log(`Switched to: ${imagesToCycle[currentImageIndex]}`);
}


// This will run when the page is done loading
window.onload = function() {
    // 1. Preload the images using the array defined above
    preloadImages(imagesToCycle);

    // 2. Start the image switching process using setInterval() to invoke switchImage every 3000ms (3 seconds)
    setInterval(switchImage, 3000);

    console.log("Image carousel initialized and running at 3-second intervals.");
}

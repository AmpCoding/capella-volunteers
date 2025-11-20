/* JavaScript for the week 8 gallery.html file.
   This script handles displaying a larger version of an image
   in the #details section when a thumbnail is clicked.
*/

/**
 * Displays a larger version of the clicked image and relevant text in the #details section.
 * This function is called via the 'onclick' event handler on the images in gallery.html.
 * @param {MouseEvent} e - The mouse event object containing information about the click.
 */
function showImage(e) {
    // Prevent the default action (though images don't have one here, it's good practice)
    e.preventDefault();

    // 1. Get the target image element
    let img = e.target;

    // Safety check to ensure we clicked an image
    if (img.tagName !== 'IMG') {
        return;
    }

    // 2. Get the file name from the source URL
    // split() creates an array of strings split by '/', and pop() returns the last element (the filename)
    let fileName = img.src.split('/').pop();

    // Get the alt text (caption) from the figcaption element associated with the image.
    // The image is inside a <figure>, and the caption is the next sibling element.
    const figcaption = img.nextElementSibling;
    const captionText = figcaption ? figcaption.textContent : "Details for selected volunteer work.";

    // 3. Access the details section
    const detailsSection = document.getElementById("details");

    // Define a description based on the file name for demonstration
    let description = "Thank you for viewing our volunteers in action! Click a thumbnail to see this area update.";

    switch (fileName) {
        case 'volunteer1.jpg':
            description = "Our volunteers diligently prepare essential supplies for distribution to those in need.";
            break;
        case 'volunteer2.jpg':
            description = "Community outreach is a cornerstone of our mission, connecting us directly with residents.";
            break;
        case 'volunteer3.jpg':
            description = "Team members collaborating on planning and strategy during a volunteer training session.";
            break;
        case 'volunteer4.jpg':
            description = "Setting up community booths allows us to spread awareness about upcoming events and opportunities.";
            break;
        case 'volunteer5.jpg':
            description = "Dedicated individuals providing hands-on assistance where it is needed most.";
            break;
        case 'volunteer6.jpg':
            description = "Ensuring every event location is spotless and ready for the next community activity.";
            break;
        default:
            description = "Details for a great volunteer moment!";
    }

    // 4. Create a string of HTML to display the larger image and text
    const htmlString = `
        <figure class="details-figure">
            <img src="${img.src}" alt="Enlarged ${captionText}" class="details-image">
            <figcaption class="details-caption">${captionText}</figcaption>
        </figure>
        <p>${description}</p>
    `;

    // 5. Set the innerHTML for the details area
    detailsSection.innerHTML = htmlString;
}


/**
 * Clears the content of the #details area when the mouse moves off an image.
 * This function is called via the 'onmouseout' event handler on the images in gallery.html.
 */
function clearImage() {
    // Access the details section
    const detailsSection = document.getElementById("details");

    // Clear the innerHTML, removing the enlarged image and text
    detailsSection.innerHTML = '';
}


// Existing window.onload() code to ensure the functions are defined before they are called
window.onload = function() {
    // This function doesn't need to do anything as the event handlers are directly in the HTML
    // and rely on the global showImage and clearImage functions defined above.
    console.log("Gallery functions loaded.");
}

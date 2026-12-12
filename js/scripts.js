/**
 * MARK: Nav animation script
 * basically it checks for the current scroll position
 * and toggles the subclass on or off depending on that clause
 */
const nav = document.querySelector(".main-nav");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 0);
});

/**
 * MARK: Sub nav animation script
 *
 * basically starts at the bottom of the screen, and moves to the top
 * as you scroll
 * 
 * it was easier to treat top and the first subnav's item as seperate
 * items and calculate them on the same "height" than to chunk
 * them together and attempt to calculate the exact distances between
 * the items. well, im also just lazy :) didn't want that part to be
 * too big.
 * 
 * im sure there's a better way to code this...
 */
function updateSubNav() {
  const ITEM_HEIGHT = 35; // calculated by trial and error
  const SCREEN_OFFSET = window.innerHeight / 2; // offset by center of the entire window

  // grab all the items
  const subNav = document.querySelector(".sub-nav-items");
  const subNavItems = [...document.querySelectorAll(".sub-nav-item")];
  const allSections = document.querySelectorAll(".content-section");

  // keep track of how many we've "seen"
  let reached = 0; 

  // iterate through every nav item, technically O(n) per render, but whatever
  // it is what it is :)
  subNavItems.forEach((item, index) => {
    // set the subnav to use position absolute
    // that way the animation and stuff only happens when the script is "loaded"
    item.style.position = 'absolute';
    
    // check if that item's respective section has reached the
    // appropriate point on the screen, if so, then increment
    // the reached flag
    // https://stackoverflow.com/questions/442404/retrieve-the-position-x-y-of-an-html-element
    // also set the first item to be the 0th section as well, and offset the rest
    const sel = (index == 0) ? 0 : index-1
    const section = allSections[sel];

    if (section.getBoundingClientRect().top <= SCREEN_OFFSET) {
      reached++;
    }

    // figure out if we needa stack this current element on top
    // and style as so
    if (index < reached) {
      item.style.top = `${index * ITEM_HEIGHT}px`;
    } 

    // i couldn't figure out a way to transition between top and bottom
    // so just have to only top and calculate the screen's height
    // https://developer.mozilla.org/en-US/docs/Web/API/Element/clientHeight
    else {
      const newPos = subNav.clientHeight - (subNavItems.length - index) * ITEM_HEIGHT;
      item.style.top = `${newPos}px`;
    }
  });
}
window.addEventListener("scroll", updateSubNav);
window.addEventListener("resize", updateSubNav);
updateSubNav();

/**
 * MARK: Image Dialog
 * Reference: https://cassidoo.co/post/html-dialog-on-image-click/
 * 
 * essentially spawns in a dialog modal with the image that was clicked on and a close button
 */

// I made some modification where the dialog can be opened regardless
// of device type.
function setupAndSpawnImgDialog() {
  // select the images that are clickable, strutured as <div> <img> </div>
  const images = document.querySelectorAll(".clickable-img img");

  // this part creates the dialog modal, but I will use a class to style it too
  const dialog = document.createElement("dialog");
  dialog.classList.add("img-dialog");

  // inside of this, we need to add an img and a button to close
  // image that expands out
  const img = document.createElement("img");
  
  // close button
  const close = document.createElement("button");
  close.classList.add("base-button");
  close.classList.add("border-button");
  close.classList.add("img-dialog-close");
  close.textContent = "✖";
  close.addEventListener("click", () => dialog.close());

  // adds in the items into the dialog body
  dialog.appendChild(close);
  dialog.appendChild(img);

  // adds the dialog object into the html body
  document.body.appendChild(dialog);

  // this is where the magic happens!!
  // for every clickable image in this page, add an event listener to spawn the dialog modal
  images.forEach((image) => {
    image.addEventListener("click", () => {
      img.src = image.src;
      img.alt = image.alt;

      // spawns in the dialog modal
      dialog.showModal();
    });
  });

  // close the dialog when clicking outside of it always
  dialog.addEventListener("click", (event) => {
    const dialogDimensions = dialog.getBoundingClientRect();
    if (
      event.clientX < dialogDimensions.left ||
      event.clientX > dialogDimensions.right ||
      event.clientY < dialogDimensions.top ||
      event.clientY > dialogDimensions.bottom
    ) {
      dialog.close();
    }
  });
}
setupAndSpawnImgDialog();

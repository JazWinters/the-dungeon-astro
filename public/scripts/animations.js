const leavesOverlay = document.querySelector("#leaves-overlay");

for (let i = 0; i < 20; i++){
    createLeaf();
}
function createLeaf() {
    const leaf = document.createElement("div"); 
    leaf.classList.add("leaf-wrapper");

    leaf.innerHTML = `
            <div class="leaf"></div>
    `;
    leavesOverlay.appendChild(leaf);
    animateLeaf(leaf);
}

function animateLeaf(leaf) {
    // Starting Position (top-left)
        gsap.set(leaf, {
          x: gsap.utils.random(-100, -150),
          y: gsap.utils.random(100, -50),
          scale: gsap.utils.random(0.5, 2),
        });
        // Main Flow
        gsap.to(leaf, {
          x: 1200,
          y: 200,
          duration: 10,
        //   opacity: 0,
          repeat: -1,
          ease:"none",
          delay: gsap.utils.random(0, 8)
        });
        // Slow Spins
        gsap.to(leaf, {
          rotation: 10,
          duration: 20,
          repeat: -1,
          ease:"none",
        });
}
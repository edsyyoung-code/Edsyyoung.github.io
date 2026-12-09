// Waits until the HTML document is fully parsed before running scripts
document.addEventListener("DOMContentLoaded", () => {

  // Dictionary mapping each clickable phrase in the paragraph to its deeper spotlight content
  const traitDetails = {
    curious: {
      index: "PILLAR 01 / 06", // Position indicator in the spotlight card
      badge: "Mindset", // Category tag for the trait
      title: "Curious & Thoughtful Exploration", // Heading displayed in the spotlight panel
      body: "True curiosity isn't just collecting facts—it is pausing long enough to ask why something works, listening beneath the surface, and connecting unexpected ideas with intention.", // Detailed explanation
      motto: "“Ask better questions; stay open to wonder.”" // Guiding quote
    },
    communication: {
      index: "PILLAR 02 / 06", // Position indicator
      badge: "Clarity", // Category tag
      title: "Clear & Honest Communication", // Heading
      body: "Good ideas only thrive when they are shared clearly. I focus on expressing thoughts plainly, listening actively without assumption, and making sure everyone feels heard and aligned.", // Detailed explanation
      motto: "“Clarity is kindness in every conversation.”" // Guiding quote
    },
    stepbystep: {
      index: "PILLAR 03 / 06", // Position indicator
      badge: "Process", // Category tag
      title: "One Deliberate Step at a Time", // Heading
      body: "Complex challenges become manageable when broken into calm, sequential actions. Steady progress beats rushed shortcuts every time.", // Detailed explanation
      motto: "“Patient structure turns big obstacles into solvable steps.”" // Guiding quote
    },
    dependable: {
      index: "PILLAR 04 / 06", // Position indicator
      badge: "Character", // Category tag
      title: "Dependable & Open-Minded Growth", // Heading
      body: "Being reliable means following through on commitments while staying humble enough to adapt when a better perspective or new lesson appears.", // Detailed explanation
      motto: "“Anchor your word in trust; keep your mind open to growth.”" // Guiding quote
    },
    positive: {
      index: "PILLAR 05 / 06", // Position indicator
      badge: "Connection", // Category tag
      title: "Positive Energy & Human Connection", // Heading
      body: "Bringing warmth, encouragement, and constructive energy into a room helps others do their best work and turns collaboration into something genuinely rewarding.", // Detailed explanation
      motto: "“Lift the room you walk into.”" // Guiding quote
    },
    authentic: {
      index: "PILLAR 06 / 06", // Position indicator
      badge: "Integrity", // Category tag
      title: "Doing My Best & Staying True", // Heading
      body: "Craftsmanship and authenticity go hand in hand. Taking pride in honest effort—without pretending to be someone else—creates work that stands the test of time.", // Detailed explanation
      motto: "“Give your best effort and remain unmistakably yourself.”" // Guiding quote
    }
  };

  // Selects all interactive phrase buttons inside the personal manifesto paragraph
  const traitButtons = document.querySelectorAll(".trait-trigger");
  // Selects the spotlight card elements that update dynamically
  const spotlightCard = document.getElementById("traitSpotlight");
  const spotlightIndex = document.getElementById("spotlightIndex");
  const spotlightBadge = document.getElementById("spotlightBadge");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightBody = document.getElementById("spotlightBody");
  const spotlightMotto = document.getElementById("spotlightMotto");

  // Attaches a click event listener to each highlighted phrase button
  traitButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Reads the custom data-trait key from the clicked button
      const selectedKey = button.getAttribute("data-trait");
      // Retrieves the matching content object from traitDetails
      const data = traitDetails[selectedKey];

      // Exits safely if no matching data exists
      if (!data) return;

      // Removes the active highlight class from all phrase buttons
      traitButtons.forEach((btn) => btn.classList.remove("active"));
      // Adds the active highlight class to the newly clicked button
      button.classList.add("active");

      // Briefly fades the spotlight card slightly for a smooth transition feel
      spotlightCard.style.opacity = "0.65";

      // Updates the spotlight text content after a brief 120ms fade
      setTimeout(() => {
        spotlightIndex.textContent = data.index; // Updates pillar counter
        spotlightBadge.textContent = data.badge; // Updates category badge
        spotlightTitle.textContent = data.title; // Updates heading
        spotlightBody.textContent = data.body; // Updates description
        spotlightMotto.textContent = data.motto; // Updates guiding quote
        spotlightCard.style.opacity = "1"; // Restores full card opacity
      }, 120);
    });
  });

  // Selects the astrolabe card container and rotating SVG compass needle
  const astrolabeCard = document.getElementById("astrolabeCard");
  const compassNeedle = document.getElementById("compassNeedle");

  // Rotates the SVG compass needle toward the user's cursor when hovering over the card
  if (astrolabeCard && compassNeedle) {
    astrolabeCard.addEventListener("mousemove", (event) => {
      // Gets the bounding coordinates of the astrolabe card
      const rect = astrolabeCard.getBoundingClientRect();
      // Calculates the horizontal center of the card
      const centerX = rect.left + rect.width / 2;
      // Calculates the vertical center of the card
      const centerY = rect.top + rect.height / 2;
      // Computes the angle in radians from center to cursor
      const angleRad = Math.atan2(event.clientY - centerY, event.clientX - centerX);
      // Converts radians to degrees and offsets by 90 degrees so the north tip tracks the pointer
      const angleDeg = angleRad * (180 / Math.PI) + 90;
      // Applies the calculated rotation transform to the SVG needle group
      compassNeedle.style.transform = `rotate(${angleDeg}deg)`;
    });

    // Returns the compass needle gently to due north when the cursor leaves the card
    astrolabeCard.addEventListener("mouseleave", () => {
      compassNeedle.style.transform = "rotate(0deg)";
    });
  }

  // Collection of reflective quotes aligned with curiosity, steady steps, and authenticity
  const reflections = [
    "“Small, consistent steps taken with integrity will always outlast hurried leaps.”",
    "“Curiosity turns unfamiliar territory into an invitation rather than an obstacle.”",
    "“Clear words build bridges; a positive attitude invites others to walk across them.”",
    "“You don't have to rush to grow—you only have to stay honest, open, and steady.”",
    "“Dependability is quiet strength: showing up, doing your best, and staying true.”"
  ];

  // Selects the reflection quote box and button
  const sparkDisplay = document.getElementById("sparkDisplay");
  const newSparkBtn = document.getElementById("newSparkBtn");
  // Tracks the currently displayed quote index so the next click always shows a new one
  let currentReflectionIndex = 0;

  // Cycles to the next reflection quote when the button is clicked
  if (newSparkBtn && sparkDisplay) {
    newSparkBtn.addEventListener("click", () => {
      // Advances to the next index and wraps around at the end of the array
      currentReflectionIndex = (currentReflectionIndex + 1) % reflections.length;
      // Updates the displayed quote text
      sparkDisplay.textContent = reflections[currentReflectionIndex];
    });
  }

  // Selects the contact form and feedback status element
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  // Handles contact form submission cleanly without reloading the page
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      // Prevents default browser page reload on form submit
      event.preventDefault();
      // Reads and trims the sender's name input
      const name = document.getElementById("senderName").value.trim();
      // Reads the selected conversation topic
      const topic = document.getElementById("topicSelect").value;
      // Displays a personalized, warm confirmation message
      formFeedback.textContent = `Thank you, ${name}. Your note on "${topic}" is ready—looking forward to connecting!`;
      // Clears the form fields after submission
      contactForm.reset();
    });
  }
});
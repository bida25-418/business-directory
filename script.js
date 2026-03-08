// Select the form and the grid container
const form = document.getElementById('businessForm');
const listingsGrid = document.getElementById('listingsGrid');

// Listen for the form submission
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Stop page reload

    // Get values from inputs
    const name = document.getElementById('bizName').value;
    const category = document.getElementById('bizCategory').value;
    const description = document.getElementById('bizDescription').value;
    const logoUrl = document.getElementById('bizLogo').value;

    // Create the HTML for the new card
    const newCard = document.createElement('div');
    newCard.classList.add('card');

    // If no logo URL provided, use a placeholder icon
    const imageContent = logoUrl 
        ? `<img src="${logoUrl}" alt="${name}" style="width:100%; height:100%; object-fit:cover;">` 
        : `🏢`;

    newCard.innerHTML = `
        <div class="card-img">${imageContent}</div>
        <div class="card-body">
            <span class="card-category">${category}</span>
            <h3 class="card-title">${name}</h3>
            <p class="card-text">${description}</p>
        </div>
    `;

    // Add the card to the grid (add to top)
    listingsGrid.prepend(newCard);

    // Clear the form
    form.reset();
});
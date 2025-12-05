document.querySelector(".offer").addEventListener("click", function() {
    document.getElementById("offerBar").style.display = "none";
});


  // Select the search input and all product items
  const searchInput = document.querySelector('.full-search input');
  const productItems = document.querySelectorAll('.product-item');

  // Listen for input events
  searchInput.addEventListener('input', function() {
    const query = searchInput.value.toLowerCase(); // Convert search term to lowercase

    productItems.forEach(item => {
      const productName = item.querySelector('p').textContent.toLowerCase();
      // Show item if it matches query, hide otherwise
      if (productName.includes(query)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });

  
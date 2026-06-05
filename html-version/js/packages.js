// Load destination packages
async function loadDestinationPackages(destination) {
    const grid = document.getElementById('packagesGrid');
    if (!grid) return;
    
    try {
        const packages = await loadPackages(destination);
        grid.innerHTML = '';
        
        if (packages.length === 0) {
            grid.innerHTML = '<p class="loading">No packages available</p>';
            return;
        }
        
        packages.forEach(pkg => {
            const card = createPackageCard(pkg);
            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading packages:', error);
        grid.innerHTML = '<p class="loading">Error loading packages</p>';
    }
}
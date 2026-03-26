function showMap() {
    document.querySelector('.layout-grid').style.display = 'none';
    document.querySelector('.main-title').style.display = 'none';
    const accessSection = document.getElementById('access-details');
    accessSection.style.display = 'block';
    accessSection.scrollIntoView({ behavior: 'smooth' });
}
document.addEventListener('DOMContentLoaded', () => {
    const scrollRange = document.getElementById('scroll-range');
    const scrollPercentage = document.getElementById('scroll-percentage');
    const beerList = document.getElementById('beer-list');
    const loader = document.getElementById('loader');

    let isLoading = false;
    let hasMore = true;

    function updateScrollPercentage() {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = window.scrollY;
        const percentage = Math.round((scrolled / scrollHeight) * 100);

        scrollRange.value = percentage;
        if (percentage >= 100) {
            scrollPercentage.innerHTML = '⭐️';
            scrollPercentage.classList.add('star-icon');
        } else {
            scrollPercentage.textContent = `${percentage}%`;
            scrollPercentage.classList.remove('star-icon');
        }
    }

    window.addEventListener('scroll', updateScrollPercentage);
    window.addEventListener('resize', updateScrollPercentage);

    scrollRange.addEventListener('input', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const newScrollPosition = (scrollRange.value / 100) * scrollHeight;
        window.scrollTo({
            top: newScrollPosition,
            behavior: 'smooth'
        });
    });

    const API_URL = 'https://brewbuddy.dev/beers';
    const ITEMS_TO_FETCH = 10;
    let currentPage = 1;

    function createBeerCard(beer) {
        console.log('beear', beer)
        const card = document.createElement('div');
        card.className = 'beer-card';

        const img = document.createElement('img');
        img.className = 'beer-card__image';
        img.src = beer.image.url || 'https://placehold.co/150x150?text=No+Image';
        img.alt = beer.name;

        const name = document.createElement('h3');
        name.className = 'beer-card__name';
        name.textContent = beer.name;

        const tagline = document.createElement('p');
        tagline.className = 'beer-card__tagline';
        tagline.textContent = beer.tagline;

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(tagline);

        card.addEventListener('click', () => {
            tagline.style.display = tagline.style.display === 'block' ? 'none' : 'block';
        });

        return card;
    }

    function fetchBeers() {
        if (isLoading) return;
        isLoading = true;
        loader.style.display = 'flex';
    
        fetch(`${API_URL}?_page=${currentPage}&_limit=${ITEMS_TO_FETCH}`)
            .then(response => response.json())
            .then(beers => {
                loader.style.display = 'none';
    
                if (beers.length === 0) {
                    hasMore = false;
                    return;
                }
    
                beers.forEach(beer => {
                    beerList.appendChild(createBeerCard(beer));
                });
    
                currentPage++;
                isLoading = false;
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                loader.style.display = 'none';
                isLoading = false;
                hasMore = false;
            });
    }

    fetchBeers();

    window.addEventListener('scroll', () => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        if (scrollTop + clientHeight >= scrollHeight - 200 && !isLoading && hasMore) {
            fetchBeers();
        }
    });

    updateScrollPercentage();
});
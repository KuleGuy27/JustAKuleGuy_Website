const searchInput = document.getElementById('searchInput');

// Works on the videos page and the Shorts page
const container = document.querySelector('#videos-container, #shorts-container');

// Message shown when nothing matches
const noResults = document.createElement('p');
noResults.textContent = 'No videos match your search.';
noResults.style.textAlign = 'center';
noResults.hidden = true;
container.before(noResults);

// Ignore capitals and apostrophes, so "im" finds "I'm"
const simplify = text => text.toLowerCase().replace(/['’]/g, '');

function filterVideos() {
    const words = simplify(searchInput.value).split(/\s+/).filter(Boolean);
    let matches = 0;

    container.querySelectorAll('.video, .short').forEach(video => {
        // Join the title and date with a space (they are split by <br> tags)
        const text = simplify(Array.from(video.querySelector('h3').childNodes, node => node.textContent).join(' '));

        // Every typed word must appear, in any order
        const isMatch = words.every(word => text.includes(word));
        video.style.display = isMatch ? '' : 'none';
        if (isMatch) matches++;
    });

    noResults.hidden = matches > 0;
}

searchInput.addEventListener('input', filterVideos);
searchInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        searchInput.value = '';
        filterVideos();
    }
});
filterVideos();
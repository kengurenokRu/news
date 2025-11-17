//let url = 'https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530';
const mainNews = document.getElementsByClassName("main__news")[0];


const preloader = {
    overlay: document.createElement('div'),
    circle: `<svg width="165" height="120" viewBox="0 0 165 120" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M135 30L105 60H127.5C127.5 84.825 107.325 105 82.5 105C74.925 105 67.725 103.125 61.5 99.75L50.55 110.7C59.775 116.55 70.725 120 82.5 120C115.65 120 142.5 93.15 142.5 60H165L135 30ZM37.5 60C37.5 35.175 57.675 15 82.5 15C90.075 15 97.275 16.875 103.5 20.25L114.45 9.3C105.225 3.45 94.275 0 82.5 0C49.35 0 22.5 26.85 22.5 60H0L30 90L60 60H37.5Z" fill="black"/>
</svg>`,
    show(){
        this.overlay.classList.add('overlay');
        this.overlay.innerHTML = this.circle;
        document.body.append(this.overlay);
    },
    remove() {
        this.overlay.remove();
    },
};


const getData = async (url) => {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            return data;
        }
        throw new Error(response.status);
    }
    catch (err) {
        return `Произошла ошибка: ${err}`;
    }
}

const textDate = (date) => {
    const options = {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
    }
    return new Date(date).toLocaleString('ru', options);
}

const renderCard = (item) => {
    const card = document.createElement('div');
    card.classList.add('main__newsCard');

    const title = document.createElement('h2');
    title.classList.add('main__titleNews');
    title.textContent = item.title;

    const description = document.createElement('p');
    description.classList.add('main__descriptionNews');
    description.textContent = item.description;

    const imageContainer = document.createElement('div');
    imageContainer.classList.add('main__imageContainer');

    const img = document.createElement('img');
    img.src = item.urlToImage;
    img.alt = item.title;
    img.classList.add('main__imageNews');
    imageContainer.append(img);

    img.addEventListener('error', e => {
        e.target.src = './img/nophoto.jpg';
    })

    const footer = document.createElement('div');
    footer.classList.add('main__footerNews');

    const date = document.createElement('p');
    date.textContent = textDate(item.publishedAt);
    date.classList.add('main__footerDate');
    const author = document.createElement('p');
    author.textContent = item.author;
    footer.append(date, author);

    card.append(title, description, imageContainer, footer);
    return card;
}

const addCard = (count, data) => {
    if (count > data.totalResults) {
        count = data.totalResults;
        while (count % 4 !== 0) count--;
    }


    for (let i = 0; i < count; i++) {
        console.log(data.articles[i]);
        const card = renderCard(data.articles[i]);
        mainNews.append(card);
    }
}

const checkReslt = (data) => {
    if (typeof (data) === 'object')
        return true;
    return false;
}

const startNews = async () => {
    preloader.show();
    const data = await getData('https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530');
    if (checkReslt(data))
        addCard(12, data);
    else console.error(data);
    preloader.remove();
}
const clearNews = () => {
    while (mainNews.firstChild) {
        mainNews.removeChild(mainNews.firstChild);
    };
};

const headerSearch = document.querySelector('.header__search');
headerSearch.addEventListener('submit', (e) => {
    preloader.show();
    e.preventDefault();
    const formData = new FormData(headerSearch);
    const request = formData.get('search');
    clearNews();
    Promise.all([getData('https://newsapi.org/v2/everything?q=' + request + '&apiKey=0f850168efb94d3abeab79303c2f3530'),
    getData('https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530')])
        .then(data => {
            if (checkReslt(data[0]))
                addCard(8, data[0]);
            else console.error(data[0]);
            if (checkReslt(data[1]))
                addCard(4, data[1]);
            else console.error(data[1]);
            preloader.remove();
        });
});

startNews();



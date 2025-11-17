//let url = 'https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530';
const mainNews = document.getElementsByClassName("main__news")[0];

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

    img.addEventListener('error', e =>{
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
    if (count > data.totalResults) 
    {
        count = data.totalResults;
        while (count % 4 !== 0) count--;
    }
    
    
    for (let i = 0; i < count; i++) {
        console.log(data.articles[i]);
        const card = renderCard(data.articles[i]);
        mainNews.append(card);
    }
}

const checkReslt = (data) =>{
    if (typeof (data) === 'object')
    return true;
return false;
}

const startNews = async () => {
    const data = await getData('https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530');
    if (checkReslt(data))
        addCard(12, data);
    else console.error(data);
}
const clearNews = () =>{
    while (mainNews.firstChild) {
        mainNews.removeChild(mainNews.firstChild);
    };
};

const headerSearch = document.querySelector('.header__search');
headerSearch.addEventListener('submit', (e) => {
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
        });
});

startNews();



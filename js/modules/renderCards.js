import { createContainer, createTitle, createParagraph, createImage, createLink, createSubTitle } from './createElements.js';
import { textDate } from './dataToText.js';
import preloader from './preloader.js';
import getData from './dataControl.js';

export const checkReslt = (data) => {
    if (typeof (data) === 'object')
        return true;
    return false;
}

const renderCard = (item) => {
    const card = createContainer('main__newsCard');
    const titleBlock = createContainer('main__titleBlock');
    const title = createSubTitle(item.title, 'main__titleNews');

    const linkNews = createLink(item.url);
    const imgLink = createImage('./img/newwindow.png', 'open news into new windows', 'main__imageLinkNews');
    linkNews.append(imgLink);
    titleBlock.append(title, linkNews);

    const description = createParagraph(item.description, 'main__descriptionNews');
    const imageContainer = createContainer('main__imageContainer');

    const img = createImage(item.urlToImage, item.title, 'main__imageNews');
    imageContainer.append(img);

    img.addEventListener('error', e => {
        e.target.src = './img/nophoto.jpg';
    })

    const footer = createContainer('main__footerNews');
    const date = createParagraph(textDate(item.publishedAt), 'main__footerDate');
    const author = createParagraph(item.author, 'main__footerDate');
    footer.append(date, author);

    card.append(titleBlock, description, imageContainer, footer);
    return card;
}

export const addCard = (count, data, newsBlock) => {
    if (count > data.totalResults) {
        count = data.totalResults;
        while (count % 4 !== 0) count--;
    }
    for (let i = 0; i < count; i++) {
        const card = renderCard(data.articles[i]);
        newsBlock.append(card);
    }
}

export const startNews = async (mainNews) => {
    preloader.show();
    const data = await getData('https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530');
    const title = createTitle('Свежие новости', 'main__title');
    const newsBlock = createContainer('main__newsBlock');
    mainNews.append(title, newsBlock);    
    if (checkReslt(data))
        addCard(12, data, newsBlock);
    else console.error(data);
    preloader.remove();
}
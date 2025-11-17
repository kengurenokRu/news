import {
    createContainer,
    createTitle,
    createParagraph,
    createImage
} from './createElements.js';
import {
    textDate
} from './dataToText.js';

export const renderCard = (item) => {
    const card = createContainer('main__newsCard');
    const title = createTitle(item.title, 'main__titleNews');      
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

    card.append(title, description, imageContainer, footer);
    return card;
}
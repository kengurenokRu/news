import { addCard, checkReslt } from './renderCards.js';
import preloader from './preloader.js';
import { createContainer, createTitle} from './createElements.js';
import getData from './dataControl.js';

const renderControl = (mainNews) => {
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
                if (checkReslt(data[0])) {
                    const title = createTitle(`Новости по запросу "${request}"`, 'main__title');
                    const newsBlock = createContainer('main__newsBlock');
                    mainNews.append(title, newsBlock);
                    addCard(8, data[0], newsBlock);
                }
                else console.error(data[0]);
                if (checkReslt(data[1])) {
                    const title = createTitle('Свежие новости', 'main__title');
                    const newsBlock = createContainer('main__newsBlock');
                    mainNews.append(title, newsBlock);
                    addCard(4, data[1], newsBlock);

                }
                else console.error(data[1]);
                preloader.remove();
            });
    });
}



export default renderControl;
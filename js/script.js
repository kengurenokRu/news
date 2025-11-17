//let url = 'https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=0f850168efb94d3abeab79303c2f3530';

import { startNews } from './modules/renderCards.js';
import renderControl from './modules/renderControl.js';
{
    const init = () => {
        const mainNews = document.getElementsByClassName("main__news")[0];
        renderControl(mainNews);
        startNews(mainNews);
    }
    window.news = init;
}
import {addCard, checkReslt} from './renderCards.js';
import preloader from './preloader.js';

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
          if (checkReslt(data[0]))
              addCard(8, data[0], mainNews);
          else console.error(data[0]);
          if (checkReslt(data[1]))
              addCard(4, data[1], mainNews);
          else console.error(data[1]);
          preloader.remove();
      });
});
}



export default renderControl;
let url = 'https://newsapi.org/v2/everything?q=tesla&from=2025-10-14&sortBy=publishedAt&apiKey=0f850168efb94d3abeab79303c2f3530';
const mainNews = document.getElementsByClassName("mainNews")[0];

async function getData() {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
    for (let i = 0; i < 16; i++) {
        const div = document.createElement('div');
        div.classList.add('showNews');

        let p = document.createElement('p');
        p.textContent = data.articles[i].title;     
        div.append(p);  
        p = document.createElement('p');
        p.textContent = data.articles[i].description;     
        div.append(p);  
        p = document.createElement('p');
        p.textContent = data.articles[i].content;     
        div.append(p);   
        mainNews.append(div);       
    }
}
getData();
/*
const form = document.getElementsByClassName('search')[0];
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const request = formData.get('search');
    
    url = 'https://api.unsplash.com/search/photos?query='+request+'&per_page=15&orientation=landscape&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo';
    let img = document.getElementsByClassName('ShowImg');
    while (img.length) {
        img[0].parentNode.removeChild(img[0]);
      }
    getData();
});


btnCls.addEventListener("click", function () {

    bigImg.classList.remove("flex");
    bigImg.classList.add("noFlex");
});

*/

const createContainer = (classList) => {
    const div = document.createElement('div');
    div.classList.add(classList);
    return div;
}

const createTitle = (textContent, classList) => {
    const h2 = document.createElement('h2');
    h2.classList.add(classList);
    h2.textContent = textContent;
    return h2;
}

const createSubTitle = (textContent, classList) => {
    const h2 = document.createElement('h3');
    h2.classList.add(classList);
    h2.textContent = textContent;
    return h2;
}

const createParagraph = (textContent, classList) => {
    const p = document.createElement('p');
    p.classList.add(classList);
    p.textContent = textContent;
    return p;
}

const createImage = (src, alt, classList) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.classList.add(classList);
    return img;
}

const createLink = (href) => {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    return a;
}

export {
    createContainer,
    createTitle,
    createParagraph,
    createImage,
    createSubTitle,
    createLink,
}
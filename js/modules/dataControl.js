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
};

export default getData;
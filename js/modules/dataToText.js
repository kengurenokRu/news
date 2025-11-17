export const textDate = (date) => {
    const options = {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
    }
    return new Date(date).toLocaleString('ru', options);
}



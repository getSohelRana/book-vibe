
const getStoredBook = () => {
    const storedBookSTR = localStorage.getItem('readList');
    if(storedBookSTR) {
        const storBookData = JSON.parse(storedBookSTR);
        return storBookData;
    } else{
        return[];
    }
}

const addToStoredDB = (id) => {
    const storedBookData = getStoredBook();
    if(storedBookData.includes(id)){
        alert('id already exixt')
    }else{
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem('readList' , data)
    }
}

export {addToStoredDB, getStoredBook}
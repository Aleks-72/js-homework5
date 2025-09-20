const xhr = new XMLHttpRequest();
let loader = document.querySelector('.loader')
let cursItems = document.getElementById('items')
if (localStorage.getItem('curses')!=null) {
    getStorage();
    xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
    xhr.send();
} else {
    xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
    xhr.send();
}

function writeStorage() {
    let storage = []
    let curses = cursItems.querySelectorAll('.item')
    curses.forEach((curs) => {
        if (curs.querySelector('.item__code')!=null) {
            let code = curs.querySelector('.item__code').textContent.trim();
            let value = curs.querySelector('.item__value').textContent.trim();
            storage.push({code: code,
                value: value});
        }
    })
    localStorage.setItem('curses',JSON.stringify(storage))
}

function getStorage() {
    let storage = JSON.parse(localStorage.getItem('curses'))
    for (let el of storage) {
        cursItems.insertAdjacentHTML('beforeend', `
                <div class="item">
                    <div class="item__code">
                        ${el["code"]}
                    </div>
                    <div class="item__value">
                        ${el["value"]}
                    </div>
                    <div class="item__currency">
                        руб.
                    </div>
                </div>`)
    }
}

xhr.addEventListener('readystatechange', (e) => {
    if (xhr.readyState ===xhr.DONE) {
        let curses = cursItems.querySelectorAll('.item')
    curses.forEach((curs) => {
        if (curs.querySelector('.item__code')!=null) {
            curs.remove();
        }})
        loader.classList.remove('loader_active')
        let responseData = JSON.parse(xhr.responseText)['response']['Valute']
        for (let key in responseData){
            cursItems.insertAdjacentHTML('beforeend', `
                <div class="item">
                    <div class="item__code">
                        ${responseData[key]["CharCode"]}
                    </div>
                    <div class="item__value">
                        ${responseData[key]["Value"]}
                    </div>
                    <div class="item__currency">
                        руб.
                    </div>
                </div>`)
        }
        writeStorage();
    }
})


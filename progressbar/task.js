const form = document.getElementById('form')
const progress = document.getElementById('progress')

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const xhr= new XMLHttpRequest()
    xhr.upload.addEventListener('progress', (e) => {
        progress.setAttribute('max',e.total);
        progress.value = e.loaded;
        if (progress.max===progress.value) {
            alert('Загрузка успешно завершена');
            form.reset();
            progress.value = 0;
            progress.removeAttribute('max');
            document.querySelector('.input__wrapper-desc').textContent='Имя файла...'
        }
    })
    xhr.open('POST', 'https://students.netoservices.ru/nestjs-backend/upload')
    const formData = new FormData(form)
    xhr.send(formData)
})
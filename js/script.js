'use strict'

//=== Вариант1

// const contents = document.querySelectorAll('.program-line__content')
// contents.forEach(elem => {
// 	const title = elem.querySelector('.program-line__title')
// 	const descr = elem.querySelector('.program-line__descr')

// 	title.addEventListener('click', () => {
// 		descr.classList.toggle('active')
// 	})
// })

//=== Вариант2

const contents = document.querySelectorAll('.program-line__content');

contents.forEach(elem => {
    const title = elem.querySelector('.program-line__title');
    const descr = elem.querySelector('.program-line__descr');

    title.addEventListener('click', () => {
        // Закрываем все элементы аккордеона
        contents.forEach(otherElem => {
            if (otherElem !== elem) {
                otherElem.querySelector('.program-line__descr').classList.remove('active');
            }
        });
        
        // Переключаем текущий элемент
        descr.classList.toggle('active');
    });
});
customSelect('select');

flatpickr("#date", {
    mode: "range",
    minDate: "today",
    dateFormat: "d.m.Y",
    locale: "uk"
});


// Щоб текст Ваш емейл не упускався коли не правильно введена пошта 

const inputSubcribe = document.querySelector('.input__subcribe')
const label = document.querySelector('.subcribe__label')
inputSubcribe.addEventListener('input', ()=>{
    if (inputSubcribe.value.trim() !== ''){
        label.classList.add('subcribe__label--top')
    }else{
        label.classList.remove('subcribe__label--top')
    }
} )
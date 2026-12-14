'use strict';

const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const buttonCart = document.querySelector('.button-cart');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const logo = document.querySelector('.logo');
const cardsMenu = document.querySelector('.cards-menu');

let login = localStorage.getItem('gloDelivery');

function toggleModalAuth() {
    modalAuth.classList.toggle('is-open');
    loginInput.style.borderColor = '';
    passwordInput.style.borderColor = '';

    if (modalAuth.classList.contains('is-open')) disableScroll();
    else enableScroll();
}

modalAuth.addEventListener('click', function (event) {
    if (event.target.classList.contains('is-open')) 
    {
        toggleModalAuth();
    }
});

function authorized() {
    console.log('Авторизований');

    function logOut() {
        login = null;
        localStorage.removeItem('gloDelivery');
        buttonAuth.style.display = '';
        userName.style.display = '';
        buttonOut.style.display = '';
        buttonCart.style.display = '';
        buttonOut.removeEventListener('click', logOut);
        checkAuth();
    }

    userName.textContent = login;
    buttonAuth.style.display = 'none';
    userName.style.display = 'inline';
    buttonOut.style.display = 'flex';
    buttonCart.style.display = 'flex';
    buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
    console.log('Не авторизований');

    function logIn(event) {
        event.preventDefault();
        if (!loginInput.value.trim()) 
            loginInput.style.borderColor = 'red';

        if (!passwordInput.value.trim()) 
            passwordInput.style.borderColor = 'red';

        if (!loginInput.value.trim() || !passwordInput.value.trim()) return;

        login = loginInput.value.trim();
        localStorage.setItem('gloDelivery', login);
        toggleModalAuth();
        buttonAuth.removeEventListener('click', toggleModalAuth);
        closeAuth.removeEventListener('click', toggleModalAuth);
        logInForm.removeEventListener('submit', logIn);
        logInForm.reset();
        checkAuth();
    }

    buttonAuth.addEventListener('click', toggleModalAuth);
    closeAuth.addEventListener('click', toggleModalAuth);
    logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
    if (login) authorized();
    else notAuthorized();
}
checkAuth();


function createCardRestaurant(image, title, time, price, category) {
    const card = `
        <a class="card card-restaurant">
            <img src="${image}" alt="image" class="card-image" />
            <div class="card-text">
                <div class="card-heading">
                    <h3 class="card-title">${title}</h3>
                    <span class="card-tag tag">${time}</span>
                </div>
                <div class="card-info">
                    <div class="rating">4.5</div>
                    <div class="price">${price}</div>
                    <div class="category">${category}</div>
                </div>
            </div>
        </a>
    `;

    cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function createCardGood(image, title, ingredients, price) {
    const card = document.createElement('div');
    card.className = 'card';

    card.insertAdjacentHTML('beforeend', `
        <img src="${image}" alt="image" class="card-image" />
        <div class="card-text">
            <div class="card-heading">
                <h3 class="card-title card-title-reg">${title}</h3>
            </div>
            <div class="card-info">
                <div class="ingredients">${ingredients}</div>
            </div>
            <div class="card-buttons">
                <button class="button button-primary button-add-cart">
                    <span class="button-card-text">У кошик</span>
                    <span class="button-cart-svg"></span>
                </button>
                <strong class="card-price-bold">${price}</strong>
            </div>
        </div>
    `);

    cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
    const target = event.target;
    const restaurant = target.closest('.card-restaurant');

    if (restaurant) {
        if (!login) {
            toggleModalAuth();
            return;
        }

        cardsMenu.textContent = '';
        containerPromo.classList.add('hide');
        restaurants.classList.add('hide');
        menu.classList.remove('hide');

        createCardGood('img/pizza-plus/pizza-classic.jpg', 'Піца Класика',
            'Соус томатний, сир «Моцарелла», сир «Пармезан», ветчина, салямі, гриби.', '510 ₴');
        createCardGood('img/pizza-plus/pizza-vesuvius.jpg', 'Піца Везувій',
            'Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіньйо», соус «Тобаско», томати.', '545 ₴');
        createCardGood('img/pizza-plus/pizza-girls.jpg', 'Піца BBQ',
            'Соус томатний, сир «Моцарелла», свинина, цибуля, соус BBQ, кукурудза.', '510 ₴');
        createCardGood('img/pizza-plus/pizza-oleole.jpg', 'Піца Оле-Оле',
            'Соус томатний, сир «Моцарелла», пепероні, перець, оливки, цибуля.', '510 ₴');
        createCardGood('img/pizza-plus/pizza-hawaiian.jpg', 'Піца Гавайська',
            'Соус томатний, сир «Моцарелла», шинка, ананаси.', '510 ₴');
        createCardGood('img/pizza-plus/pizza-plus.jpg', 'Піца Плюс',
            'Соус томатний, сир «Моцарелла», салямі, шинка, гриби, перець, томати.', '545 ₴');
    }
}

function init() {
    createCardRestaurant('img/pizza-plus/preview.jpg', 'Піца плюс', '50 хвилин', 'Від 200 ₴', 'Піца');
    createCardRestaurant('img/tanuki/preview.jpg', 'Танукі', '60 хвилин', 'Від 1 200 ₴', 'Суші, роли');
    createCardRestaurant('img/food-band/preview.jpg', 'FoodBand', '40 хвилин', 'Від 150 ₴', 'Піца');
    createCardRestaurant('img/palki-skalki/preview.jpg', 'Ikigai', '55 хвилин', 'Від 250 ₴', 'Піца');
    createCardRestaurant('img/gusi-lebedi/preview.jpg', 'Пузата хата', '75 хвилин', 'Від 300 ₴', 'Українські страви');
    createCardRestaurant('img/pizza-burger/preview.jpg', 'PizzaBurger', '45 хвилин', 'Від 700 ₴', 'Піца');

    cardsRestaurants.addEventListener('click', openGoods);

    logo.addEventListener('click', function () {
        containerPromo.classList.remove('hide');
        restaurants.classList.remove('hide');
        menu.classList.add('hide');
    });
}

init();

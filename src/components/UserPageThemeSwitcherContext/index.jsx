// структура додатку
// - App
//    - index.jsx (лише для прикладу щоб не засоряти спільний навчальний Арр)
//          - UserPage
//              - Header
//                  - ThemesSwitcher
//              - Main
//              - Footer

import React, { Component } from 'react';
import CONSTANTS from '../../constants';  // імпортуємо константи які ми окремо зеберегли в src/constants.js де зберігається обєкт тем
import {ThemeContext} from '../../contexts';  // імпортуємо контексти які ми обєднали в спільний index.js за допомогою реекспорту js 
import UserPage from '../../pages/UserPage';  // імпортуємо сторінк юзера яка як конструктор складається з компонентів
import styles from './Index.module.sass'
import classNames from 'classnames'

const {LIGHT, DARK, PINK} = CONSTANTS.THEME;  // деструктуруємо константи де зберігаються теми

// після того як ми створили і імпортували константи і контекст наша задача проштовхнути його далі до нащадків

class Index extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         theme: PINK,  // значення за замовчуванням
      }
    }

    // 1 прописали колбек
    setTheme = (newTheme) => { 
        this.setState({theme: newTheme});
    }

    // localStorage
    // Якщо нам потрібно завантажити сторінку не з теми по замовчуванню що в стані вказана
    // а з теми яку обрав юзер і зберіг у своєму акаунті то для цього тре використати window.localStorage
    // в класових компонентах логіка роботи з localStorage прописується в методах життєвого циклу
    // 1. При завантаженні сторінки (монтування) взяти значення теми з localStorage - ComponentDidMount

    // для збереження в localStorage є два наступні варіанти
    // 2.1. При кожній зміні теми (апдейт стану) зберегти поточне значення тими зі станку в localStorage - ComponentDidUpdate
    // 2.2. При Закритті сторінки (розмонтування) зберегти поточне значення теми зі стану в localStorage - ComponentWillUnmount

    // перевірити locaStorage в консолі => вкладка Application => Storage => localStorage


    componentDidMount() {
        // перевірка чи є в localStorage дані про тему, 
        // якщо нема (false) то застосувати ту що по замовчуванню в стані,
        // якщо є (true) то використати ту що в localStorage

        const storageTheme = window.localStorage.getItem('theme');

        if (storageTheme) {
            this.setState({theme: storageTheme});
        }
    }

    // надійний спосіб при кожній зміні перевіряти чи змінилась справді тема а не щось інше,
    //  якщо тема змінилась то зберегти в localStorage
    componentDidUpdate(prevProps, prevState) {
        // тягнемо поточний стан
        // цей метод відпрацьовує щоразу при зміні стану
        // якщо пточний стан не дорівнює попередньому стану (тобто його справді змінили) 
        // тоді зберігаємо зміни в localStorage 
        const {theme} = this.state;

        if (theme !== prevState.theme) {
            window.localStorage.setItem('theme', theme)
        }

    }

    //Не надійний спосіб при розмонтуванні бо раптове закриття сторінки не гарантує 
    // правильного розмонтування компонентів, дані можуть бути втрачені
    componentWillUnmount() {
        // Наприклад, window.localStorage.setItem('theme', this.state.theme);
    }
    

    render() {
        const {theme} = this.state;

        // викоритсаємо бібліотеку classNames щоб зручно навісити класи за умовою
        // навісити відповідний клас в залежності від theme в стані
        const pageClassName = classNames({
            [styles.lightTheme]: theme === LIGHT,
            [styles.darkTheme]: theme === DARK,
            [styles.pinkTheme]: theme === PINK   
        });

        return (
            // 2. передаємо в Context тему зі стану і колбек  для зміни стану 
            // при onChange в ThemeSwitcher. Запаковуємо в обєкт {theme: theme, setTheme: this.setTheme}
            // де theme:theme скорочуємо до theme
        <ThemeContext.Provider value={{theme, setTheme: this.setTheme}}>
            {/*Навішениі класи будуть застосовані до всіх вкладених елементів тобто до UserPage */}
            <div className={pageClassName}>
                <UserPage />
            </div>
            
        </ThemeContext.Provider>

        );
    }
}

export default Index;

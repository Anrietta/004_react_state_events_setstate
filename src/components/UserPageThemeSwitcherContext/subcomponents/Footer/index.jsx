import React from 'react';
import classNames from 'classnames';
import { ThemeContext } from '../../../../contexts';
import CONSTANTS from '../../../../constants'
import styles from './Footer.module.sass'

// таск:  реалізувати окремо для футера індивідуальну зміну бекграунду в
// залежності від того яка тема обрана для всьої сторінки
// якщо theme.light = footer.bcg: lightGrey
// якщо theme.dark = footer.bcg: darkGrey
// якщо theme.pink = footer.bcg: lightBlue

const {LIGHT, DARK, PINK} = CONSTANTS.THEME;  // деструктуруємо константи де зберігаються теми

function Footer () {
    // 1. обгорнути footer в ThemeContext.Consumer
    // 2. прийняти дані з Context
    // 3. прописати стилі імпортувати + імпорт classNames
    // 3. забезпечити обчислення стилів


    return (
        <ThemeContext.Consumer>
            {({theme}) => {

                const footerClassName = classNames({
                    [styles.footerLightTheme]: theme === LIGHT,
                    [styles.footerDarkTheme]: theme === DARK,
                    [styles.footerPinkTheme]: theme === PINK   
                });
                return <footer className={footerClassName}>Footer</footer>
            }}
        </ThemeContext.Consumer>
    )
}

export default Footer
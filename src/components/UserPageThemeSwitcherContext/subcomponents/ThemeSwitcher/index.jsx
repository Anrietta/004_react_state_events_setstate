import CONSTANTS from '../../../../constants';
import { ThemeContext } from '../../../../contexts'


const {LIGHT, DARK, PINK} = CONSTANTS.THEME;  // деструктуруємо константи де зберігаються теми

function ThemeSwitcher () {
    return (
        <ThemeContext.Consumer>{
            // 3.приймаємо обєкт і одразу деструктуруємо який ми передали в компоненті Index в Context
            ({theme, setTheme}) => {

                // 4. прописуємо обробник для зміни теми при onChange для select 
                // деструктуруємо обєкт event і з target отримуємо зразу value
                // value = обраний option в select
                const changeTheme = ({target:{value}}) => {
                    setTheme(value);
                }

                return (
                    <select value={theme} onChange={changeTheme}>
                        <option value={LIGHT}>Light</option>
                        <option value={DARK}>Dark</option>
                        <option value={PINK}>Pink</option>
                    </select>
                )
            }
        }</ThemeContext.Consumer>
    )
}

export default ThemeSwitcher
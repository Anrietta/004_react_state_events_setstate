import ToggleLogicComponent from "./ToggleLogicComponent";

function RelativeComponentRenderProp () {
    return (
        <div>
            {/*1-ше використ. Toggle для підказки що може ховатись і показуватись, тут нам потрібен лише стан і метод toggle*/}
            <ToggleLogicComponent
            //функція render = КБ функції що приймає потрібні параметри і повертає розмітку з використ. потрібних параметрів
                render = {({isOpen, toggle}) => (
                    <div>
                        <button type='button' onClick={toggle}>
                            {isOpen ? "Сховати підказку" : "Показати підказку"}
                        </button>
                        {isOpen && (
                            <p>Стан isOpen живе у ToggleLogicComponent, а верстка задана тут</p>
                        )}
                    </div>
                )}
            />

            <hr/>

            {/*2-ге використ. Toggle для кнопки що відкриває меню і окремо кнопки що закриває меню, тут нам потрібен лише initialOpen і методи open close
            Кожен виклик компонента Toggle створює новий його екземпляр і в кожного з них свій стан!!! Другу використання не оновлює стан в 1-го використ 
            Щоб вони мали спільний стан, якщо так треба то стан має зберігатись у спільного предка*/}     
            <ToggleLogicComponent
            //функція render = КБ функції що приймає потрібні параметри і повертає розмітку з використ. потрібних параметрів
                initialOpen = {false}
                render = {({isOpen, open, close}) => (
                    <div>
                        <button type="button" onClick={open}>
                            Відкрити меню
                        </button>
                        {isOpen && (
                            <div>
                                <ul>
                                    <li>Профіль</li>
                                    <li>Налаштування</li>
                                </ul>
                                <button type="button" onClick={close}>
                                    Закрити меню
                                </button>
                            </div>
                        )}
                    </div>
                )}
            
            />

        </div>
    )
}

export default RelativeComponentRenderProp;
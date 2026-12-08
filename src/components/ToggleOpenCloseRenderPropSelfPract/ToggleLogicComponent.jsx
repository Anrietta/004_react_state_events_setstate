import { Component } from 'react';
import PropTypes from 'prop-types'

class ToggleLogicComponent extends Component {
    constructor(props) {
      super(props)
      this.state = {
        // intialOpen ?? false - задаємо динамічне початкове значення
        // Якщо передамо сюди з батьк.комп. true initialOpen = true
        // Якщо передамо сюди з батьк.комп. false initialOpen = false
        // Якщо не передамо нічого (null, undefinded) то спрацює умова ?? false і initialOpen = false
        // оператор ?? спрацьовує лише в разі якщо знач. зліва === null або undefined 
         isOpen: this.props.initialOpen ?? false,
      }
    }

    // пропишу методи екземпляра для Toggle
    toggle = () => {
        this.setState((prevState)=> ({isOpen: !prevState.isOpen}));
    }

    open = () => {
        this.setState({isOpen: true});
    }

    close = () => {
        this.setState({isOpen: false});
    }

    render() {
        return this.props.render({
            isOpen: this.state.isOpen,
            toggle: this.toggle,
            open: this.open,
            close: this.close,
        })
    }
}

// Задаю ptopTypes щоб вимагати проп рендер (зробити його обовязковим) і задати для нього тип функція
// також задам булевий тип для initialOpen.
ToggleLogicComponent.propTypes = {
    initialOpen: PropTypes.bool,
    render: PropTypes.func.isRequired,
}

export default ToggleLogicComponent;

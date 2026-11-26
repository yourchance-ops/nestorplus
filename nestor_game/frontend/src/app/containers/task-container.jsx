import React from "react"
import * as layout from '../helpers/layout';


class TaskContainer extends React.Component {

    constructor(props) {
        super(props);
        this.state = { selectedOption: null };
    }

    submitAnswer() {
        window.scrollTo(0, 0);
        let selectedOption = this.state.selectedOption;
        this.setState({...this.state, selectedOption: null});
        this.props.sendInput({input: { type: 'answer', id: selectedOption }});
    }

    submitNext() {
        window.scrollTo(0, 0);
        this.props.sendInput({input: { type: 'next' }});
    }

    selectOption(option) {
        this.setState({...this.state, selectedOption: (this.state.selectedOption === option.id ? null : option.id)})
    }

    getGameProperties(defaultValue = null) {
        return this.props.gameState.properties || defaultValue;
    }

    getGameProperty(propertyName, defaultValue = null) {
        return this.getGameProperties({})[propertyName] || defaultValue;
    }

    getStats(default_value = null) {
        return this.getGameProperty('stats', null) || default_value;
    }

    getStat(name, defaultValue) {
        return this.getStats({})[name] || defaultValue;
    }

    layoutClass() {
        return layout.defaultLayoutClass();
    }

}

export default TaskContainer;
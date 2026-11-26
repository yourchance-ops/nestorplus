import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import {sendInput} from "../actions";
import TaskContainer from "./task-container";
import {CSSTransition, TransitionGroup} from 'react-transition-group';

class TaskPick extends TaskContainer {

    renderQuestion(state, question) {
        if (state !== 'init' || !question)
            return '';

        let options = question.options.map((option, index) => {
            let className = 'with-resources ';
            if (this.state.selectedOption)
                className += (this.state.selectedOption === option.id ? 'active' : 'inactive');

            let option_stats = option.properties.stats;
            let option_description = option.properties.description;
            let option_image = option.properties.image;

            let savings = option_stats['savings+'] || option_stats['savings-'] || null;
            let happiness = option_stats['happiness+'] || option_stats['happiness-'] || null;
            let energy = option_stats['energy+'] || option_stats['energy-'] || null;

            let money = option_stats['moneya'] ? (option_stats['moneya']['income'] ? option_stats['moneya']['income'] : `- ${option_stats['moneya']['expense']}` ) : null;

            return (
                <li key={option.id} className={className} onClick={() => this.selectOption(option)}>
                    {option_image ? <img src={require(`images/icons/pick/${option_image}.png`)} className='icon'/> : <span className='letter'>{String.fromCharCode(65 + index)}</span>}
                    <strong className='option-name'>{option.text}</strong>
                    <div className='option-text'>{option_description}</div>
                    <ul className='resources'>
                        {savings ? <li>{option_stats['savings+'] ? '+' : '-'} {savings} Kč <img src={require('images/icons/money/tiny.png')}/></li> : ''}
                        {money ? <li>{money} Kč / měs <img src={require('images/icons/money/tiny.png')}/></li> : ''}
                        {happiness ? <li>{option_stats['happiness+'] ? '+' : '-'} {happiness} % <img src={require('images/icons/happiness/tiny.png')}/></li>: ''}
                        {energy ? <li>{option_stats['energy+'] ? '+' : '-'} {energy} % <img src={require('images/icons/energy/tiny.png')}/></li> : ''}
                    </ul>
                </li>
            )}
        );

        return (
            <div key={this.getGameProperty('question')['_id']}>
                <div className='container'>
                    <div className='row question page'>
                        <div className={this.layoutClass()}>
                            <p className='screen-kind'>{this.getGameProperty('question_kind')}</p>
                            <h1 className='text-primary'>{question.name}</h1>
                            <p className='subtitle'>{question.text}</p>
                            <ul className='question-options'>
                                {options}
                            </ul>
                            <button className='btn btn-green btn-block question-submit' disabled={!this.state.selectedOption || this.props.sendingInput} onClick={() => { this.submitAnswer() }}>Potvrdit</button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    render () {
        return (
            <div>
                <CSSTransition in={true} appear={true} timeout={1000} classNames="fade" key={this.getGameProperty('question')['_id']}>
                    <div>
                        {this.renderQuestion(this.getGameProperty('question_state'), this.getGameProperty('question'))}
                    </div>
                </CSSTransition>
            </div>
        );
    }
}

TaskPick.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state,
        sendingInput: state.gameState.sendingInput,
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default withRouter(connect(mapStateToProps, matchDispatchToProps)(TaskPick));
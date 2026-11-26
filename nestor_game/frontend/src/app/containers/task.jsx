import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import {sendInput} from "../actions";
import TaskContainer from "./task-container";
import Dnd from "./dnd/dnd";
import * as calendar from '../helpers/calendar';
import { CSSTransition } from 'react-transition-group';
import resultNegative from 'images/icons/question-result/negative.png';
import resultPositive from 'images/icons/question-result/positive.png';
import StatsTable from './stats-table'

class Task extends TaskContainer {

    constructor(props) {
        super(props);
        this.handleSelectAnswer = this.handleSelectAnswer.bind(this);
    }

    handleSelectAnswer(option) {
        this.setState({selectedOption: option});
    }

    renderDnd(question) {
        return (
            <Dnd options={question.options} answers={3} setSelectedAnswer={this.handleSelectAnswer}/>
        );
    }

    renderSimpleQuestion(question) {
        let options = question.options.map((option, index) => {
                let className = 'with-resources ';
                if (this.state.selectedOption)
                    className += (this.state.selectedOption === option.id ? 'active' : 'inactive');

                let option_stats = option.properties['stats'];
                let option_description = option.properties['description'];

                let savings = option_stats['savings+'] || option_stats['savings-'] || null;
                let happiness = option_stats['happiness+'] || option_stats['happiness-'] || null;
                let energy = option_stats['energy+'] || option_stats['energy-'] || null;

            let money = option_stats['moneya'] ? (option_stats['moneya']['income'] ? option_stats['moneya']['income'] : `- ${option_stats['moneya']['expense']}` ) : null;

                return (
                    <li key={option.id} className={className} onClick={() => this.selectOption(option)}>
                        <span className='letter'>{String.fromCharCode(65 + index)}</span>
                        <strong className='option-name'>{option.text}</strong>
                        <div className='option-text'>{option_description}</div>
                        <ul className='resources'>
                            {savings ? <li>{option_stats['savings+'] ? '+' : '-'} {savings} Kč <img src={require('images/icons/money/tiny.png')}/></li> : ''}
                            {money ? <li>{money} Kč / měs <img src={require('images/icons/money/tiny.png')}/></li> : ''}
                            {happiness ? <li>{option_stats['happiness+'] ? '+' : '-'} {happiness} % <img src={require('images/icons/happiness/tiny.png')}/></li> : ''}
                            {energy ? <li>{option_stats['energy+'] ? '+' : '-'} {energy} % <img src={require('images/icons/energy/tiny.png')}/></li> : ''}
                        </ul>
                    </li>
                )
            }
        );

        return (
            <ul className='question-options'>
                {options}
            </ul>
        );
    }

    renderQuestion() {
        if (this.getGameProperty('question_state') !== 'init' || !this.getGameProperty('question'))
            return '';

        let question = this.getGameProperty('question');
        let questionForm = '';

        switch (question.type) {
            case 'Knowledge::Questions::DndQuestion':
                questionForm = this.renderDnd(question);
                break;

            default:
                questionForm = this.renderSimpleQuestion(question);
        }

        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade">
                <div className='row question page'>
                    <div className={this.layoutClass()}>
                        <p className='screen-kind'>Úkol</p>
                        <h1 className='text-primary'>{question.name}</h1>
                        <p className='subtitle'>{question.text}</p>
                        {questionForm}
                        <button className='btn btn-green btn-block question-submit' disabled={!this.state.selectedOption || this.props.sendingInput} onClick={() => { this.submitAnswer() }}>Potvrdit
                        </button>
                    </div>
                </div>
            </CSSTransition>
        )
    }

    statValue(result, statName) {
        if (result['stats'][`${statName}+`]) {
            return result['stats'][`${statName}+`];
        } else if (result['stats'][`${statName}-`]) {
            return result['stats'][`${statName}-`] * -1;
        }
        return null;
    }

    statSign(result, statName) {
        if (result['stats'][`${statName}+`]) {
            return '+';
        } else if (result['stats'][`${statName}-`]) {
            return '-';
        }
        return '';
    }

    renderResult() {
        let result = this.getGameProperty('question_result');

        if (this.getGameProperty('question_state') !== 'finished' || !result )
            return '';

        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade">
                <div className='row page'>
                    <div className={this.layoutClass()}>
                        <div className='window window-debrief text-center'>
                            <div className='header'>
                                <img className='icon' src={result['outcome']['type'] === 'positive' ? resultPositive : resultNegative}/>
                            </div>
                            <h1>{result['outcome']['name']}</h1>
                            <p className='subtitle'>{result['outcome']['text']}</p>
                            <div className='footer'>
                                <StatsTable savings={this.statValue(result, 'savings')} happiness={this.statValue(result, 'happiness')} energy={this.statValue(result, 'energy')} />
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => this.submitNext()}>Pokračovat</button>
                    </div>
                </div>
            </CSSTransition>
        );
    }

    render () {
        return (
            <div className='container'>
                {this.renderQuestion()}
                {this.renderResult()}
            </div>
        );
    }
}

Task.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state,
        sendingInput: state.gameState.sendingInput,
        dnd: state.dnd
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default withRouter(connect(mapStateToProps, matchDispatchToProps)(Task));
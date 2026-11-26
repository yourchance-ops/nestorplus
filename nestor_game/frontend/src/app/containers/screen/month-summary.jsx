import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {sendInput} from "../../actions";
import TaskContainer from "../task-container";
import * as calendar from "../../helpers/calendar";
import { CSSTransition } from "react-transition-group";

class Intro extends TaskContainer {

    render () {
        let month_summary = this.getGameProperty('month_summary', []);

        let answers = month_summary.map((answer, index) => {

            if (!answer['stats'] || (!answer['stats']['savings+'] && !answer['stats']['savings-'] )) {
                return (
                    <div key={answer.id} className='neutral'>
                        <span>Úkol č.{index+1}</span>
                        <div className='font-weight-bold'>-</div>
                    </div>
                )
            } else if (answer['stats']['savings+']) {
                return (
                    <div key={answer.id} className='positive'>
                        <span>Úkol č.{index+1}</span>
                        <div className='font-weight-bold'>+ {answer['stats']['savings+']} Kč</div>
                    </div>
                )
            } else if (answer['stats']['savings-']) {
                return (
                    <div key={answer.id} className='negative'>
                        <span>Úkol č.{index+1}</span>
                        <div className='font-weight-bold'>- {answer['stats']['savings-']} Kč</div>
                    </div>
                )
            }
        });

        let monthClassName = `header month-no-${this.getGameProperty('month_no', 0)}`;
        let savings = this.getStats()['savings'];

        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade">
                <div className='container text-center page'>
                    <div className='row'>
                        <div className={this.layoutClass()}>
                            <div className='window month-result-window'>
                                <div className={monthClassName}>
                                    <img className='icon' src={calendar.monthImageLarge(this.getGameProperty('month_no', 0), 'end')}/>
                                </div>
                                <div className='result-body'>
                                    <h1>Konec měsíce</h1>
                                    <p className='subtitle'>Podívej se, jak se ti dařilo držet kasu.</p>
                                    <div className='answers'>
                                        {answers}
                                    </div>
                                </div>
                                <hr/>
                                <div className='footer'>
                                    <div className='font-weight-bold'>Tvoje úspory na konci měsíce:</div>
                                    <div className='headline'>{savings} Kč</div>
                                </div>
                            </div>

                            <button disabled={this.props.sendingInput} onClick={() => { this.submitNext(); }} className='btn btn-green btn-block'>Pokračovat</button>
                        </div>
                    </div>
                </div>
            </CSSTransition>
        );

    }
}

Intro.propTypes = {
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

export default connect(mapStateToProps, matchDispatchToProps)(Intro);

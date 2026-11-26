import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import TaskContainer from "../task-container";
import GameOverScreen from './game-over-screen'
import {sendInput} from "../../actions";

class LanguageEvent extends TaskContainer {

    render() {
        const { event } = this.props;

        return (
            <div className='container page'>
                <div className='row'>
                    <div className={this.layoutClass()}>
                        <div className='window text-center'>
                            <div className='header bg-light-blue'>
                                <img className={'icon'} src={require('images/events/listokdostrednejtriedy.png')}/>
                            </div>
                            <h1>Investice do angličtiny se vyplatila!</h1>
                            <div className='footer'>
                                <p>Čas a peníze, které jste vložili do studia angličtiny, stály za to. Díky tomu jste získali novou možnost přivýdělku a váš měsíční příjem se zvýšil o 10 000 Kč.</p>
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => { this.props.sendInput({type: 'dismiss'}) }}>Pokračovat</button>
                    </div>
                </div>
            </div>
        );
    }
}

LanguageEvent.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state,
        sendingInput: state.gameState.sendingInput
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(LanguageEvent);

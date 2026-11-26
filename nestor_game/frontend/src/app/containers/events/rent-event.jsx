import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import TaskContainer from "../task-container";
import GameOverScreen from './game-over-screen'
import {sendInput} from "../../actions";

class RentEvent extends TaskContainer {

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
                            <h1>Pronájem pokoje</h1>
                            <div className='footer'>
                                <p>Kolega z práce hledá podnájem, stačí mu pokoj. Je to fajn člověk, nabízí 3 000 Kč měsíčně. Když máte tak velký byt, nepronajmete mu jeden z pokojů?</p>
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => { this.props.sendInput({input: {type: 'dismiss', agree: true}}) }}>Přijmout</button>
                        <button disabled={this.props.sendingInput} className='btn btn-danger btn-block' onClick={() => { this.props.sendInput({input: {type: 'dismiss', agree: false}}) }}>Odmítnout</button>
                    </div>
                </div>
            </div>
        );
    }
}

RentEvent.propTypes = {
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

export default connect(mapStateToProps, matchDispatchToProps)(RentEvent);
import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import TaskContainer from "../../task-container";
import {sendInput} from "../../../actions";
import * as images from "../../../helpers/images";
import StatsTable from "../../stats-table";

class PracaNaPrvomMieste extends TaskContainer {

    render () {
        return (
            <div className='container'>
                <div className='row page'>
                    <div className={this.layoutClass()}>
                        <div className='window window-failed'>
                            <div className='header'>
                                <img className='icon' src={images.badgeEventImage(this.props.event['type'])}/>
                            </div>
                            <h1>Práce na prvním míste</h1>
                            <p className='subtitle'>Práce je pro tebe důležitá a trávíš v ní dost času. Pamatuj ale na spokojenost rodiny a tvou energii.</p>
                            <div className='footer'>
                                <StatsTable happiness={-10}/>
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => { this.props.sendInput({type: 'dismiss'}) }}>Pokračovat</button>
                    </div>
                </div>
            </div>
        );
    }
}

PracaNaPrvomMieste.propTypes = {
};

function mapStateToProps(state, ownProps) {
    return {
        gameState: state.gameState.state,
        event: ownProps.event,
        sendingInput: state.gameState.sendingInput
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(PracaNaPrvomMieste);
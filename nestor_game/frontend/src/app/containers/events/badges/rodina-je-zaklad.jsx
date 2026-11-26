import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import TaskContainer from "../../task-container";
import {sendInput} from "../../../actions";
import * as images from "../../../helpers/images";

class RodinaJeZaklad extends TaskContainer {

    render () {
        return (
            <div className='container'>
                <div className='row page'>
                    <div className={this.layoutClass()}>
                        <div className='window window-failed'>
                            <div className='header'>
                                <img className='icon' src={images.badgeEventImage(this.props.event['type'])}/>
                            </div>
                            <h1>Rodina je základ</h1>
                            <div className='footer'>
                                <span>Na rodině ti záleží a rád s ostatními trávíš čas a děláš jim radost. A oni na oplátku dělají radost tobě.</span>
                            </div>
                        </div>
                        <button disabled={this.props.sendingInput} className='btn btn-green btn-block' onClick={() => { this.props.sendInput({type: 'dismiss'}) }}>Pokračovat</button>
                    </div>
                </div>
            </div>
        );
    }
}

RodinaJeZaklad.propTypes = {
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

export default connect(mapStateToProps, matchDispatchToProps)(RodinaJeZaklad);
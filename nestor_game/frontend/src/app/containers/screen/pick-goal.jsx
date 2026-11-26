import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {sendInput} from "../../actions";
import TaskContainer from "../task-container";
import {CSSTransition} from "react-transition-group";

class PickGoal extends TaskContainer {

    render () {
        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade">
            <div className='container page intro'>
                <div className='row'>
                    <div className={this.layoutClass()}>
                        <h2 className='display-2 text-primary'>Vyberte si svůj sen.</h2>
                        <p className='instructions'>Přece nechcete prožít celý rok u televize. Co chcete dosáhnout?</p>
                        <ul className='question-options'>
                            <li onClick={() => this.props.sendInput({input: { goal: 1 }})}>
                                <img src={require(`images/icons/pick/goal/nothing.png`)} className='icon'/>
                                <div className='row'>
                                    <div className='col-lg-8'>
                                        <strong className='option-name'>Chci jen přežít</strong>
                                        <p className='option-text'>
                                            Když je „z ruky do huby“ váš životní styl.<br/>
                                            <i>Do konce roku nezbankrotuji.</i>
                                        </p>
                                    </div>
                                    <div className='col-lg-4'>
                                        <button className='btn btn-primary' >Zvolit</button>
                                    </div>
                                </div>
                            </li>
                            <li onClick={() => this.props.sendInput({input: { goal: 2 }})}>
                                <img src={require(`images/icons/pick/goal/vacation.png`)} className='icon'/>
                                <div className='row'>
                                    <div className='col-lg-8'>
                                        <strong className='option-name'>Chci letět na pořádnou dovolenou.</strong>
                                        <p className='option-text'>
                                            Ušetřit a pak si parádně užít. Žijeme jen jednou!<br/>
                                            <i>Ušetřím do konce roku 100 000 Kč.</i>
                                        </p>
                                    </div>
                                    <div className='col-lg-4'>
                                        <button className='btn btn-primary'>Zvolit</button>
                                    </div>
                                </div>

                            </li>
                            <li onClick={() => this.props.sendInput({input: { goal: 3 }})}>
                                <img src={require(`images/icons/pick/goal/happiness.png`)} className='icon'/>
                                <div className='row'>
                                    <div className='col-lg-8'>
                                        <strong className='option-name'>Hlavně klid, peníze nejsou všechno.</strong>
                                        <p className='option-text'>
                                            Mít v duši klid, to je základ na harmonický život.<br/>
                                            <i>Dohraji hru s dobrou spokojeností a energií.</i>
                                        </p>
                                    </div>
                                    <div className='col-lg-4'>
                                        <button className='btn btn-primary'>Zvolit</button>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            </CSSTransition>
        );
    }
}

PickGoal.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        sendInput: sendInput
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(PickGoal);

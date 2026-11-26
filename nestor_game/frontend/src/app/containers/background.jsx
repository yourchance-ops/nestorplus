import React from "react"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";

class Background extends React.Component {

    render () {
        return (
            <div id='game-background'>
                <img src={require('images/background/without_people.jpg')}/>
            </div>
        );
    }
}

Background.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({}, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(Background);
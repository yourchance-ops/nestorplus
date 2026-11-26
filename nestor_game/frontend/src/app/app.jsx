import React from "react"
import {IndexRoute, Route, Link, Switch, withRouter} from "react-router-dom";
import Navbar from './containers/navbar'
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {createGame, loadGameState} from "./actions";
import Footer from './containers/footer';
import Game from './containers/game';
import GameModal from './containers/game-modal';
import Background from './containers/background';

class Loading extends React.Component {
    render () {
        return (
            <div id='loading' className='container text-center'>
                <p>Loading ...</p>
            </div>
        );
    }
};

class App extends React.Component {

    componentDidMount() {
        this.props.loadGameState();
    }

    render() {
        return (
            <div className='game-shell'>
                <Background/>
                <Navbar location={this.props.location}/>
                <main className='game-content'>
                    <Switch>
                        <Route path="/" exact component={Loading}/>
                        <Route path="/game" component={Game} location={this.props.location}/>
                    </Switch>
                    {this.props.children}
                </main>
                <GameModal/>
                <Footer/>
            </div>
        )
    };
};

function mapStateToProps(state,ownProps) {
    return {
        location: ownProps.location,
        gameState: state.gameState
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        loadGameState: loadGameState
    }, dispatch);
}

export default withRouter(connect(mapStateToProps, matchDispatchToProps)(App));

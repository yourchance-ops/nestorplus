import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import Intro from './screen/intro';
import MonthSummary from './screen/month-summary';
import MonthBegin from './screen/month-begin';
import Task from './task';
import TaskPick from './task-pick';
import GameEnd from './screen/game-end';
import Event from './events/event.jsx';
import PickGoal from './screen/pick-goal';
import {CSSTransition, TransitionGroup} from "react-transition-group";

class Game extends React.Component {
    render () {
        return (
            <Switch>
                <Route path="/game/screen/init" exact component={Intro}/>
                <Route path="/game/screen/month-summary" exact component={MonthSummary}/>
                <Route path="/game/screen/month-begin" exact component={MonthBegin}/>
                <Route path="/game/screen/pick-goal" exact component={PickGoal}/>
                <Route path="/game/task" component={Task}/>
                <Route path="/game/task-pick" component={TaskPick}/>
                <Route path="/game/event" component={Event}/>
                <Route path="/game/end" component={GameEnd}/>
            </Switch>
        );
    }
}

Game.propTypes = {
};

function mapStateToProps(state) {
    return {};
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({}, dispatch);
}

export default withRouter(connect(mapStateToProps, matchDispatchToProps)(Game));
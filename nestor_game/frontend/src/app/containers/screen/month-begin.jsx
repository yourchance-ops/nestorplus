import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {sendInput} from "../../actions";
import TaskContainer from "../task-container";
import {monthName} from "../../helpers/calendar";
import * as calendar from "../../helpers/calendar";
import { CSSTransition } from "react-transition-group";

class MonthBegin extends TaskContainer {

// <div className='col-5'>
// <img className='icon' src={require('images/icons/income/small.png')}/>
// <div className='small'>Příjmy</div>
// <div className='font-weight-bold'>+ {income} Kč</div>
// </div>
// <div className='col-5'>
//
// <img className='icon' src={require('images/icons/expense/small.png')}/>
// <div className='small'>Výdaje</div>
// <div className='font-weight-bold'>- {expense} Kč</div>
// </div>

    renderMoneyTitle(code) {
        switch(code) {
            case 'work': return 'Příjem';
            case 'fix_expenses': return 'Fixní náklady';
        }
    }

    renderMoneyImage(name) {
        switch(name) {
            case 'work': return require('images/icons/stats/work.png');
            case 'fix_expenses': return require('images/icons/stats/fix_expense.png');
        }
    }

    renderDetails () {
        let money = this.getGameProperty('summary',[]).sort((a,b) => {
            let a_val = a['income'] || a['expense'] * -1;
            let b_val = b['income'] || b['expense'] * -1;

            if (a_val < b_val) {
                return 1;
            } else if (a_val === b_val) {
                return 0;
            } else {
                return -1;
            }

        });

        return money.map((item,index) => {
            return (
                <div className='col' key={index}>
                    <img className='icon' src={this.renderMoneyImage(item['name'])}/>
                    <div className='small'>{this.renderMoneyTitle(item['name'])}</div>
                    <div className='font-weight-bold'>{item['income'] ? item['income'] : `- ${item['expense']}`} Kč</div>
                </div>);
        });
    }

    render () {

        let monthNo = this.getGameProperty('month_no', 0);

        let monthClassName = `header month-no-${monthNo}`;
        let monthNameText = monthName(monthNo);

        let income = this.getGameProperty('income', 0);
        let expense = this.getGameProperty('expense', 0);

        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade">
                <div className='container'>
                    <div className='text-center page row'>
                        <div className={this.layoutClass()}>
                            <div className='window'>
                                <div className={monthClassName}>
                                    <img className='icon' src={calendar.monthImageLarge(monthNo, 'start')}/>
                                </div>
                                <h1>{monthNameText}</h1>
                                <p className='subtitle'>Nový měsíc. Jak jsou na tom vaše příjmy?</p>
                                <div className='container'>
                                    <div className='row stats-row'>
                                        {this.renderDetails()}
                                    </div>
                                </div>
                                <hr/>
                                <div className='footer'>
                                    <div className='font-weight-bold'>Do úspor se vám připočetlo:</div>
                                    <div className='headline'>{income - expense} Kč</div>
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

MonthBegin.propTypes = {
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

export default connect(mapStateToProps, matchDispatchToProps)(MonthBegin);

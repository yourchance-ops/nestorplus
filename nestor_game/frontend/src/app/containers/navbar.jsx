import React from "react"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {createGame} from "../actions";
import * as calendar from "../helpers/calendar";
import {Navbar, NavbarBrand} from 'reactstrap';

function NavbarStat({icon, label, value}) {
    return (
        <div className='nav-stat'>
            <img src={icon} alt=''/>
            <div>
                <div className='small'>{label}</div>
                <div className='font-weight-bold'>{value}</div>
            </div>
        </div>
    );
}

function GameNavbar({gameState, createGame}) {
    const {state, month_no: monthNo, stats} = gameState?.properties || {};
    const {savings = '-', happiness = '-', energy = '-'} = stats || {};
    const isPlaying = state === 'playing';

    return (
        <Navbar light id='game-navbar' className={isPlaying ? 'with-resources' : ''}>
            <div className='container-fluid'>
                <NavbarBrand href='/'>
                    <img src={require('images/yourchance.png')} width='184' height='56' alt='YourChance – finanční gramotnost'/>
                </NavbarBrand>
                {isPlaying && (
                    <>
                        <div className='nav-month'>
                            <NavbarStat icon={calendar.monthImageSmall(monthNo)} label='Měsíc' value={calendar.monthName(monthNo)}/>
                        </div>
                        <ul className='nav-resources'>
                            <li><NavbarStat icon={require('images/icons/money/small.png')} label='Úspory' value={`${savings} Kč`}/></li>
                            <li><NavbarStat icon={require('images/icons/happiness/small.png')} label='Spokojenost' value={`${happiness} %`}/></li>
                            <li><NavbarStat icon={require('images/icons/energy/small.png')} label='Fyz. energie' value={`${energy} %`}/></li>
                        </ul>
                    </>
                )}
                <button type='button' className='btn btn-link new-game-button' onClick={() => createGame(1)}>
                    Nová hra
                </button>
            </div>
        </Navbar>
    );
}

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
        createGame: createGame
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(GameNavbar);

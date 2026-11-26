import React from "react"
import PropTypes from "prop-types"
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import {Link, Switch, Route, withRouter} from "react-router-dom";
import TaskContainer from "../task-container";
import GameOverScreen from './game-over-screen';
import LanguageEvent from './language-event';
import RentEvent from './rent-event';
import KnihaPlnaSpomienok from './badges/kniha-plna-spomienok';
import ListokDoStrednejTriedy from './badges/listok-do-strednej-triedy';
import NenechasSaNapalit from './badges/nenechas-sa-napalit';
import PracaNaPrvomMieste from './badges/praca-na-prvom-mieste';
import RodinaJeZaklad from './badges/rodina-je-zaklad';
import Salmonela from './badges/salmonela';
import TichaDomacnost from './badges/ticha-domacnost';
import Vyhorenie from './badges/vyhorenie';
import ZdraveTeloZdravyDuch from './badges/zdrave-telo-zdravy-duch';
import ZelenaPlaneta from './badges/zelena-planeta';
import ZenovyMnich from './badges/zenovy-mnich';
import ZivotNaHrane from './badges/zivot-na-hrane';
import { CSSTransition } from "react-transition-group";

class Event extends TaskContainer {

    renderEventScreen(event) {
        switch(event.type) {
            case 'Game::Events::GameOverEvent': return <GameOverScreen event={event}/>;
            case 'Game::Events::LanguageEvent': return <LanguageEvent event={event}/>;
            case 'Game::Events::RentEvent': return <RentEvent event={event}/>;

            case 'Game::Events::Badges::KnihaPlnaSpomienok':        return <KnihaPlnaSpomienok event={event}/>;
            case 'Game::Events::Badges::ListokDoStrednejTriedy':    return <ListokDoStrednejTriedy event={event}/>;
            case 'Game::Events::Badges::NenechasSaNapalit':         return <NenechasSaNapalit event={event}/>;
            case 'Game::Events::Badges::PracaNaPrvomMieste':        return <PracaNaPrvomMieste event={event}/>;
            case 'Game::Events::Badges::RodinaJeZaklad':            return <RodinaJeZaklad event={event}/>;
            case 'Game::Events::Badges::Salmonela':                 return <Salmonela event={event}/>;
            case 'Game::Events::Badges::TichaDomacnost':            return <TichaDomacnost event={event}/>;
            case 'Game::Events::Badges::Vyhorenie':                 return <Vyhorenie event={event}/>;
            case 'Game::Events::Badges::ZdraveTeloZdravyDuch':      return <ZdraveTeloZdravyDuch event={event}/>;
            case 'Game::Events::Badges::ZelenaPlaneta':             return <ZelenaPlaneta event={event}/>;
            case 'Game::Events::Badges::ZenovyMnich':               return <ZenovyMnich event={event}/>;
            case 'Game::Events::Badges::ZivotNaHrane':              return <ZivotNaHrane event={event}/>;
        }
    }

    render () {
        return (
            <CSSTransition in={true} appear={true} timeout={1000} classNames="fade">
                {this.renderEventScreen(this.props.event)}
            </CSSTransition>
        );
    }
}

Event.propTypes = {
};

function mapStateToProps(state) {
    return {
        gameState: state.gameState.state,
        event: state.gameState.state.events.find((event) => { return event.active && event.kind === 'screen' })
    };
}

function matchDispatchToProps(dispatch){
    return bindActionCreators({
    }, dispatch);
}

export default connect(mapStateToProps, matchDispatchToProps)(Event);
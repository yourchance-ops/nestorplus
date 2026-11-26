require('images/footer-guy-light.png');
require('images/footer-guy-dark.png');
require('images/background/about.jpg');
require('images/background/landing.jpg');
require('images/goal-competition.png');
require('images/goal-game.png');
require('images/broker_trust.png');
require('images/ceska_mincovna.png');
require('images/social.png');
require('images/logo_your_chance.png');

export const badgeEventImage = (type) => {
    let imagePath = '';

    switch(type) {
        case 'Game::Events::Badges::KnihaPlnaSpomienok':        imagePath = 'knihaspomienok';           break;
        case 'Game::Events::Badges::ListokDoStrednejTriedy':    imagePath = 'listokdostrednejtriedy';   break;
        case 'Game::Events::Badges::NenechasSaNapalit':         imagePath = 'nenechassanapalit';        break;
        case 'Game::Events::Badges::PracaNaPrvomMieste':        imagePath = 'pracanaprvommieste';       break;
        case 'Game::Events::Badges::RodinaJeZaklad':            imagePath = 'rodinajezaklad';           break;
        case 'Game::Events::Badges::Salmonela':                 imagePath = 'salmonela';                break;
        case 'Game::Events::Badges::TichaDomacnost':            imagePath = 'tichadomacnost';           break;
        case 'Game::Events::Badges::Vyhorenie':                 imagePath = 'vyhorenie';                break;
        case 'Game::Events::Badges::ZdraveTeloZdravyDuch':      imagePath = 'vzdravomtelezdravyduch';   break;
        case 'Game::Events::Badges::ZelenaPlaneta':             imagePath = 'zelenaplaneta';            break;
        case 'Game::Events::Badges::ZenovyMnich':               imagePath = 'zenovymnich';              break;
        case 'Game::Events::Badges::ZivotNaHrane':              imagePath = 'zivotnahrane';             break;
    }

    return require(`images/events/${imagePath}.png`)
};

export const badgeImage = (type) => {
    let imagePath = '';

    switch(type) {
        case 'Game::Events::Badges::KnihaPlnaSpomienok':        imagePath = 'knihaspomienok';           break;
        case 'Game::Events::Badges::ListokDoStrednejTriedy':    imagePath = 'listokdostrednejtriedy';   break;
        case 'Game::Events::Badges::NenechasSaNapalit':         imagePath = 'nenechassanapalit';        break;
        case 'Game::Events::Badges::PracaNaPrvomMieste':        imagePath = 'pracanaprvommieste';       break;
        case 'Game::Events::Badges::RodinaJeZaklad':            imagePath = 'rodinajezaklad';           break;
        case 'Game::Events::Badges::Salmonela':                 imagePath = 'salmonela';                break;
        case 'Game::Events::Badges::TichaDomacnost':            imagePath = 'tichadomacnost';           break;
        case 'Game::Events::Badges::Vyhorenie':                 imagePath = 'vyhorenie';                break;
        case 'Game::Events::Badges::ZdraveTeloZdravyDuch':      imagePath = 'vzdravomtelezdravyduch';   break;
        case 'Game::Events::Badges::ZelenaPlaneta':             imagePath = 'zelenaplaneta';            break;
        case 'Game::Events::Badges::ZenovyMnich':               imagePath = 'zenovymnich';              break;
        case 'Game::Events::Badges::ZivotNaHrane':              imagePath = 'zivotnahrane';             break;
        default:
            imagePath = 'zamknuta';
    }

    return require(`images/badges/${imagePath}.png`)
};




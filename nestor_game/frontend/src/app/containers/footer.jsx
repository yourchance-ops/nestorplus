import React from 'react';
import tacrLogo from '../../images/logo_TACR_zakl_inv.png';
import yourChanceLogo from '../../images/loga_2018_yourchance_rgb_color.webp';

export default function Footer() {
    return (
        <footer className='game-footer' lang='cs'>
            <div className='container'>
                <small>
                    Tento webový software NESTOR+ byl vytvořen se státní podporou Technologické agentury ČR v
                    rámci projektu reg. č. TQ01000591 Programu SIGMA
                </small>
                <div className='game-footer-logos'>
                    <a href='https://tacr.gov.cz'>
                        <img src={tacrLogo} alt='Logo TAČR' width='768' height='768'/>
                    </a>
                    <a href='https://www.yourchance.cz'>
                        <img src={yourChanceLogo} alt='Logo YourChance' width='450' height='156'/>
                    </a>
                </div>
            </div>
        </footer>
    );
}

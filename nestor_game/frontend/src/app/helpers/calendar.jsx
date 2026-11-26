export const monthName = (monthNo) => {
    switch (monthNo)
    {
        case 1: return 'Leden';
        case 2: return 'Únor';
        case 3: return 'Březen';
        case 4: return 'Duben';
        case 5: return 'Květen';
        case 6: return 'Červen';
        case 7: return 'Červenec';
        case 8: return 'Srpen';
        case 9: return 'Září';
        case 10: return 'Říjen';
        case 11: return 'Listopad';
        case 12: return 'Prosinec';
        default:
            return '---';
    }
};

export const monthImageLarge = (monthNo, type) => {
    switch (monthNo)
    {
        default:
            return require(`images/icons/calendar/large/${monthNo}-${type}.png`);
    }
};

export const monthImageSmall = (monthNo) => {
    if (!monthNo || monthNo < 1 || monthNo > 12)
        return '';

    switch (monthNo)
    {
        default:
            return require(`images/icons/calendar/small/${monthNo}.png`);
    }
};
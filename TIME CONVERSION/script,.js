function TimeConversion(s) {
    let period = s.slice(-2);
    let [hours, minutes, seconds] = s.slice(0, -2).split(':');

    if (period === 'PM' && hours !== '12') {
        hours = String(parseInt(hours, 10) + 12);
    } else if (period === 'AM' && hours === '12') {
        hours = '00';
    }

    return `${hours}:${minutes}:${seconds}`;
}
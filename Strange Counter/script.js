function strangeCounter(t) {
    let cycleLength = 3;
    let timeInCycle = t;

    while (timeInCycle > cycleLength) {
        timeInCycle -= cycleLength;
        cycleLength *= 2;
    }

    return timeInCycle;
}function strangeCounter(t) {
    let cycleLength = 3;   // first cycle length
    let time = t;

    // Find which cycle t belongs to
    while (time > cycleLength) {
        time -= cycleLength;   // reduce t by cycle length
        cycleLength *= 2;      // next cycle doubles
    }

    // Value = cycle start value - (time - 1)
    return cycleLength - time + 1;
}

function jumpingOnClouds(c, k) {
    let energy = 100;
    let position = 0;
    const n = c.length;

    do {

        position = (position + k) % n;
        energy -= 1;

        if (c[position] === 1) {
            energy -= 2; 
        }
    } while (position !== 0);

    return energy;
}
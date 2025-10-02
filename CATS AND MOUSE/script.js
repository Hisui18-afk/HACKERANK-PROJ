function catAndMouse(x, y, z) {
    const distanceA = Math.abs(z - x);
    const distanceB = Math.abs(z - y);

    if (distanceA < distanceB) {
        return "Cat A";
    } else if (distanceB < distanceA) {
        return "Cat B";
    } else {
        return "Mouse C";
    }
}
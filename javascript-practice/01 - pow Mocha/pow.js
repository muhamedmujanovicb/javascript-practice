function pow(a, b) {

    if (b < 0) { return NaN; }
    else if (!Number.isInteger(b)) { return NaN; }
    else {
        let c = 1;
        for (let i = 0; i < b; i++) {
            c = c * a;
        }
        return c;
    }
}
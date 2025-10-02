function angryProfessor(k, a) {
    let onTimeStudents = a.filter(time => time <= 0).length;
    return onTimeStudents >= k ? "NO" : "YES";
}
function hhmmToMinutes(hhmm) {
  const [hh, mm] = hhmm.split(':').map(Number);
  return hh * 60 + mm;
}

function timesOverlap(startA, endA, startB, endB) {
  return startA < endB && startB < endA;
}

module.exports = { hhmmToMinutes, timesOverlap };

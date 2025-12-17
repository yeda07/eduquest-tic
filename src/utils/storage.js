const defaultState = {
  user: {
    name: "Estudiante",
    grade: "10°–11°"
  },
  progress: {
    score: 0,
    badges: [],
    unlockedLevels: [1]
  }
};

export function loadState() {
  const data = localStorage.getItem("eduquest_state");
  return data ? JSON.parse(data) : defaultState;
}

export function saveState(state) {
  localStorage.setItem("eduquest_state", JSON.stringify(state));
}

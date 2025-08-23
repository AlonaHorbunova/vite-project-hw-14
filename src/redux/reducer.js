const initialState = {
  users: [
    { id: 1, name: "Bob Lebovski" },
    { id: 2, name: "Chak Turan" },
    { id: 3, name: "Clark Gable" },
    { id: 4, name: "Grace Kelly" },
    { id: 5, name: "Spencer Tracy" },
    { id: 6, name: "Cary Grant" },
  ],
  filter: "",
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    default:
      return state;
  }
};

export default reducer;

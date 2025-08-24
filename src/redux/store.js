import { createStore } from "redux";
import rootReducer from "./reducer.js"; // Добавлено расширение .js

const store = createStore(rootReducer);

export default store;

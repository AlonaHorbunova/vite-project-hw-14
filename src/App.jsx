import Filter from "./components/Filter";
import UserList from "./components/UserList";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <h1>User filtering</h1>
      <Filter />
      <UserList />
    </div>
  );
};

export default App;

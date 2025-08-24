import { Provider } from "react-redux";
import store from "./redux/store";
import User from "./components/User";
import UserForm from "./components/UserForm";

function App() {
  return (
    <Provider store={store}>
      <div style={{ padding: "20px" }}>
        <User />
        <UserForm />
      </div>
    </Provider>
  );
}

export default App;

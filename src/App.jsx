import { Provider } from "react-redux";
import "./App.css";
import DisplayContainer from "./components/DisplayContainer";
import Form from "./components/Form";
import Header from "./components/Header";
import InputContainer from "./components/InputContainer";
import MainContainer from "./components/MainContainer";
import Preview from "./components/Preview";
import store from "./redux/store";

function App() {
  return (
    <Provider store={store}>
      <Header />
      <section>
        <MainContainer>
          <InputContainer>
            <Form />
          </InputContainer>
          <DisplayContainer>
            <Preview />
          </DisplayContainer>
        </MainContainer>
      </section>
    </Provider>
  );
}

export default App;

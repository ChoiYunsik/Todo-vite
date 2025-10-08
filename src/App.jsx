import "./App.css";
import S from "./style";
import Editor from "./components/Editor";
import Header from "./components/Header";
import List from "./components/List";

function App() {
  return (
    <S.App>
      <Header />
      <Editor />
      <List />
    </S.App>
  );
}

export default App;

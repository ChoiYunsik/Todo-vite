import "./App.css";
import S from "./style";
import Editor from "./components/Editor";
import Header from "./components/Header";
import List from "./components/List";
import { useState, useRef } from "react";

const mockData = [
  {
    id: 0,
    isDone: false,
    content: "React 공부하기",
    date: new Date().getTime(),
  },
  {
    id: 1,
    isDone: false,
    content: "점심 준비",
    date: new Date().getTime(),
  },
  {
    id: 2,
    isDone: false,
    content: "과제하기",
    date: new Date().getTime(),
  },
];

function App() {
  const [todos, setTodos] = useState(mockData);
  const idRef = useRef(3);

  const onCreate = (content) => {
    const newTodo = {
      id: idRef.current++,
      idDone: false,
      content: content,
      date: new Date().getTime(),
    };
    setTodos([newTodo, ...todos]);
  };

  return (
    <S.App>
      <Header />
      <Editor onCreate={onCreate} />
      <List todos={todos} />
    </S.App>
  );
}

export default App;

import S from "./style/style";
import { useState } from "react";
import check from "./img/check.png";
import TodoItem from "./TodoItem";

const List = ({ todos, onUpdate, onDelete }) => {
  const [search, setSearch] = useState("");

  const onChangeSearch = (e) => {
    setSearch(e.target.value);
  };

  const getFilteredData = () => {
    if (search === "") {
      return todos;
    }
    return todos.filter((todo) =>
      todo.content.toLowerCase().includes(search.toLowerCase())
    );
  };

  const filteredTodos = getFilteredData();

  return (
    <S.List>
      <S.ListTitle>
        Todo list <img src={check} />
      </S.ListTitle>
      <S.SearchBar
        value={search}
        onChange={onChangeSearch}
        placeholder="검색어를 입력하세요"
      />
      <S.Todowrapper>
        {filteredTodos.map((todo) => {
          return (
            <TodoItem
              onUpdate={onUpdate}
              onDelete={onDelete}
              key={todo.id}
              {...todo}
            />
          );
        })}
      </S.Todowrapper>
    </S.List>
  );
};

export default List;

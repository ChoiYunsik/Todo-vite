import S from "./style/style";
import check from "./img/check.png";
import TodoItem from "./TodoItem";

const List = () => {
  return (
    <S.List>
      <S.ListTitle>
        Todo list <img src={check} />
      </S.ListTitle>
      <S.SearchBar placeholder="검색어를 입력하세요" />
      <S.Todowrapper>
        <TodoItem />
        <TodoItem />
        <TodoItem />
      </S.Todowrapper>
    </S.List>
  );
};

export default List;

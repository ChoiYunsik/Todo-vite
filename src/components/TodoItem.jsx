import S from "./style/style";
const TodoItem = () => {
  return (
    <S.TodoItemWrapper>
      <input type="checkbox" />
      <S.TodoContent>Todo...</S.TodoContent>
      <S.TodoDate>Date</S.TodoDate>
      <button>삭제</button>
    </S.TodoItemWrapper>
  );
};

export default TodoItem;

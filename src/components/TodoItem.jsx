import S from "./style/style";
const TodoItem = ({ id, isDone, content, date }) => {
  return (
    <S.TodoItemWrapper>
      <input readOnly checked={isDone} type="checkbox" />
      <S.TodoContent>{content}</S.TodoContent>
      <S.TodoDate>{new Date(date).toLocaleDateString()}</S.TodoDate>
      <button>삭제</button>
    </S.TodoItemWrapper>
  );
};

export default TodoItem;

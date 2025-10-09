import S from "./style/style";
const TodoItem = ({ onUpdate, onDelete, id, isDone, content, date }) => {
  const onChangeCheckbox = () => {
    onUpdate(id);
  };

  const onClickDeleteButton = () => {
    onDelete(id);
  };
  return (
    <S.TodoItemWrapper>
      <input
        readOnly
        onChange={onChangeCheckbox}
        checked={isDone}
        type="checkbox"
      />
      <S.TodoContent>{content}</S.TodoContent>
      <S.TodoDate>{new Date(date).toLocaleDateString()}</S.TodoDate>
      <button onClick={onClickDeleteButton}>삭제</button>
    </S.TodoItemWrapper>
  );
};

export default TodoItem;

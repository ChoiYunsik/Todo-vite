import S from "./style/style";
import check from "./img/check.png";

const List = () => {
  return (
    <S.List>
      <S.ListTitle>
        Todo list <img src={check} />
      </S.ListTitle>
      <input placeholder="검색어를 입력하세요" />
    </S.List>
  );
};

export default List;

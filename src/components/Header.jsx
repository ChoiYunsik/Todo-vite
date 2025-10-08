import S from "./style/style";

const Header = () => {
  return (
    <S.Header>
      <h3>오늘은 🗓️</h3>
      <h1>{new Date().toDateString()}</h1>
    </S.Header>
  );
};

export default Header;

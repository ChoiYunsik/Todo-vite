import styled from "styled-components";

const S = {};

S.Header = styled.div`
  & h1 {
    color: rgb(37, 147, 255);
  }
`;

S.Editor = styled.div`
  display: flex;
  gap: 10px;

  input {
    flex: 1;
    padding: 15px;
    border: 1px solid rgb(220, 220, 220);
    border-radius: 5px;

    &:focus {
      outline: none;
      border: 2px solid rgb(37, 147, 255);
    }
  }
  button {
    cursor: pointer;
    width: 80px;
    border: none;
    background-color: rgb(37, 147, 255);
    color: white;
    border-radius: 5px;
  }
`;

S.List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  img {
    width: 15px;
    height: 15px;
  }
`;
S.SearchBar = styled.input`
  width: 100%;
  border: none;
  border-bottom: 1px solid rgb(220, 220, 220);
  padding: 15px 0;
  &:focus {
    outline: none;
    border-bottom: 1px solid rgb(37, 147, 255);
  }
`;
S.ListTitle = styled.h4`
  display: flex;
  align-items: center;
  gap: 5px;
`;

S.TodoItemWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgb(240, 240, 240);
  input {
    width: 20px;
  }
  button {
    cursor: pointer;
    color: gray;
    font-size: 14px;
    border: none;
    border-radius: 5px;
    padding: 5px;
  }
`;

S.Todowrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
S.TodoContent = styled.div`
  flex: 1;
`;
S.TodoDate = styled.div`
  font-size: 14px;
  color: gray;
`;
export default S;

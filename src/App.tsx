import "./index.css";
import styled from "styled-components";

function App() {
  return (
    <div>
      <button className="uppercase px-4 py-2 m-5 rounded-lg font-bold text-xs items-center justify-center text-white bg-[#3a10e5] hover:bg-[#3a10e5e5] active:bg-[#3007da] disabled:bg-[#fefeff]  disabled:text-gray-400">
        + Add new test
      </button>
      <SaveButton>save</SaveButton>
    </div>
  );
}

export default App;

const SaveButton = styled.button`
  text-transform: uppercase;
  background-color: #2ab930;
  color: #fff;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background-color: #2ab930;
  }

  &:active {
    background-color: #08af10;
  }

  &:disabled {
    border: #grey;
    background-color: white;
    color: #grey;
    cursor: not-allowed;
  }
`;

import BoardColumn from "../BoardColumn";

const Done = props => (
  <BoardColumn {...props} title="kanban.done" type="done" />
);

export default Done;

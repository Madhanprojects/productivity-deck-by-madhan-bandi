import { BrowserRouter, Switch, Route } from "react-router-dom";

import KanbanBoard from "./components/KanbanMode";
import NewsMode from "./components/NewsMode";

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact component={KanbanBoard} path="/" />
      <Route exact component={NewsMode} path="/news" />
    </Switch>
  </BrowserRouter>
);

export default App;

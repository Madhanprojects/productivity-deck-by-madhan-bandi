import PageNotFound from "components/commons/PageNotFound";
import { BrowserRouter, Route, Switch } from "react-router-dom";

import NavBar from "./components/commons/NavBar";
import KanbanBoard from "./components/KanbanMode";
import NewsMode from "./components/NewsMode";

const App = () => (
  <BrowserRouter>
    <div className="flex min-h-screen bg-gray-50">
      <NavBar />
      <div className="min-w-0 flex-1">
        <Switch>
          <Route exact component={KanbanBoard} path="/" />
          <Route exact component={NewsMode} path="/news" />
          <Route exact component={PageNotFound} path="/*" />
        </Switch>
      </div>
    </div>
  </BrowserRouter>
);

export default App;

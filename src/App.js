import logo from './logo.svg';
import './App.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";
import Login from './MyDashboard/Login';
import Documents from './MyDashboard/Documents';
import Error505 from './MyDashboard/Error505';
import Error404 from './MyDashboard/Error404';
import Icons from './MyDashboard/Icons';
import Forms from './MyDashboard/Forms';
import Register from './MyDashboard/Register';
import Tables from './MyDashboard/Tables';
import Buttons1 from './MyDashboard/Buttons1';
import Buttons3 from './MyDashboard/Buttons3';
import Chart from './MyDashboard/Chart';
import DashBoard from './MyDashboard/DashBoard';
import Buttons2 from './MyDashboard/Buttons2';

function App() {
  return (
    <>
      {/* MyDashbord Router */}
      <Router>
        <Switch>
          <Route path="/documents">
            <Documents />
          </Route>
          <Route path="/error500">
            <Error505 />
          </Route>
          <Route path="/error404">
            <Error404 />
          </Route>
          <Route path="/icons">
            <Icons />
          </Route>
          <Route path="/chart">
            <Chart />
          </Route>
          <Route path="/forms">
            <Forms />
          </Route>
          <Route path="/login">
            <Login />
          </Route>
          <Route path="/register">
            <Register />
          </Route>
          <Route path="/tables">
            <Tables />
          </Route>
          <Route path="/buttons1">
            <Buttons1 />
          </Route>
          {/* <Route path="/buttons2">
            <Buttons2 />
          </Route> */}
          <Route path="/buttons3">
            <Buttons3 />
          </Route>
          <Route path="/">
            <DashBoard />
          </Route>
        </Switch >
      </Router >
    </>
  );
}

export default App;

import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import StudentModal from "./component/StudentModal";
import "./app.css";

function App() {
  return (
    <>
      <Container className=" mt-4">
        <StudentModal />
      </Container>
    </>
  );
}

export default App;
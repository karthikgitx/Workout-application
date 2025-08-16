import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
function NavbarComponent() {
    const navigate=useNavigate();
    const location=useLocation();
    function home(){
        navigate("/app");
    }
    function workout(){
      navigate("/app/workout");
    }
    function bmi(){
      navigate("/app/bmi");
    }
    function dietChart(){
      navigate("/app/dietChart");
    }
    function timer(){
      navigate("/app/timer");
    }
    function products(){
      navigate("/app/product")
    }
    function about(){
      navigate("/app/about")
    }
    function logout(){
      navigate("/")
    }
    return (
      <>
        <Navbar bg="dark" variant="dark" sticky="top">
          <Container>
            <Navbar.Brand onClick={home}>Homies@GYM</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link onClick={workout}>Workout</Nav.Link>
              <Nav.Link onClick={bmi}>BMI Calculator</Nav.Link>
              <Nav.Link onClick={dietChart}>Diet Chart</Nav.Link>
              <Nav.Link onClick={timer}>Timer</Nav.Link>
              <Nav.Link onClick={products}>Products</Nav.Link>
              <Nav.Link onClick={about}>About</Nav.Link>
            </Nav>
            <Nav className='ms-2'>
              <Nav.Link onClick={logout}>Logout</Nav.Link>
            </Nav>
          </Container>
        </Navbar>
      </>
    );
  }
  export default NavbarComponent;
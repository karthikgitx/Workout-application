import axios from "axios";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardBody,
  Col,
  Row,
  Container,
  Modal,
  Table,
} from "react-bootstrap";
import { useLocation } from "react-router-dom";

function SelectWorkout() {
  const location = useLocation();
  const { Exercise: exercise } = location.state;
  const category = exercise.type;
  const selection = exercise.value;

  const [result, setResult] = useState([]);
  const [error, setError] = useState(null);
  const [show, setShow] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);

  useEffect(() => {
    async function getData() {
      try {
        const url = `https://api.api-ninjas.com/v1/exercises?${category}=${selection}`;
        const response = await axios.get(url, {
          headers: {
            "X-Api-Key": "blQY0KaeDm2pmc9SrngmnQ==VUl5TTiEHWSl2Lak",
          },
        });
        setResult(response.data);
      } catch (err) {
        setError("Failed to fetch exercises. Please try again later.");
        console.error(err);
      }
    }

    getData();
  }, []);

  const handleShow = (exercise) => {
    setSelectedExercise(exercise);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedExercise(null);
  };
  return (
    <Container className="mt-4">
      <h2 className="mb-4">
        Workouts for: <strong>{selection.replace("_", " ")}</strong>
      </h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        {result.length > 0 ? (
          result.map((ex, i) => (
            <Col md={4} className="mb-4" key={i}>
              <Card className="h-100 shadow-sm">
                <CardBody>
                  <h5>
                    <strong>{ex.name}</strong>
                  </h5>
                  <p>
                    <strong>Muscle:</strong> {ex.muscle}
                  </p>
                  <p>
                    <strong>Equipment:</strong> {ex.equipment}
                  </p>
                  <Button variant="dark" onClick={() => handleShow(ex)}>
                    Know more about Workout
                  </Button>
                </CardBody>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <p>Loading workouts...</p>
          </Col>
        )}
      </Row>
      {selectedExercise && (
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>{selectedExercise.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Table>
              <tbody>
                <tr>
                  <th>Type:</th>
                  <td>{selectedExercise.type}</td>
                </tr>
                <tr>
                  <th>Muscle:</th>
                  <td>{selectedExercise.muscle}</td>
                </tr>
                <tr>
                  <th>Equipment:</th>
                  <td>{selectedExercise.equipment}</td>
                </tr>
                <tr>
                  <th>Difficulty:</th>
                  <td>{selectedExercise.difficulty}</td>
                </tr>
                <tr>
                  <th>Instruction:</th>
                  <td>{selectedExercise.instructions}</td>
                </tr>
              </tbody>
            </Table>
          </Modal.Body>
        </Modal>
      )}
    </Container>
  );
}

export default SelectWorkout;

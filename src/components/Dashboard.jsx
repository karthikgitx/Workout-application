import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './Dashboard.css';
function Dashboard() {

  return (
    <>
      <br/>
      <div className='container'>
      <img src="https://t4.ftcdn.net/jpg/03/23/50/79/360_F_323507957_0gQGkUqu7ZStF7SgJ0JssJY7tnM0BGG2.jpg"
        alt="Workout"
        className="w-100"
        style={{
        height: 'auto',
        maxHeight: '400px',
        objectFit: 'cover',
        marginBottom: '20px'
         }}
      />
      </div>
      <Container className="mt-4">
        <Row>
          {/* chest card */}
          <Col md={4}>
            <Card className="mb-4 shadow-sm" >
              <Row className="g-0 align-items-center">
                <Col md={4} className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/c6/4e/a9/c64ea9a4aeec242e709e0ee4f0e06c2e.jpg"
                    alt="Workout"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      margin: '15px auto'
                    }}
                  />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>Chest</Card.Title>
                    <Card.Text style={{ fontSize: '0.9rem' }}>
                      
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6>
                      Chest workouts target the pectoral muscles, helping build upper body strength and definition. Exercises like bench presses,
                       push-ups, and chest flyes engage both the upper and lower chest. Proper form enhances muscle growth and prevents shoulder
                      strain. It's key to balance intensity with recovery for optimal results. 
                      </h6>
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
          {/* back card */}
          <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Row className="g-0 align-items-center">
                <Col md={4} className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/fa/14/4c/fa144c3aff93c18d894f9c4c441b8e5e.jpg"
                    alt="Workout"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      margin: '15px auto'
                    }}
                  />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>Back</Card.Title>
                    <Card.Text style={{ fontSize: '0.9rem' }}>
                      
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6>
                      Back training works the lats, traps, and rhomboids to improve posture and overall strength. Pull-ups, bent-over rows, and
                      deadlifts are staples for developing a broad and powerful back. Consistent focus on technique helps prevent injury and 
                      maximize gains. A strong back supports nearly every other movement.
                      </h6>
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
         {/* Triceps card  */}
         <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Row className="g-0 align-items-center">
                <Col md={4} className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/1d/04/e4/1d04e4cf448708fec0ce84dd4a766939.jpg"
                    alt="Workout"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      margin: '15px auto'
                    }}
                  />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>Triceps</Card.Title>
                    <Card.Text style={{ fontSize: '0.9rem' }}>
                      
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6>
                      Triceps make up most of the upper arm and drive pressing power. Dips, skull crushers, and cable pushdowns are effective for 
                      isolating these muscles. Controlled tempo and full range of motion improve muscle definition. Strong triceps support other 
                      lifts like bench presses and overhead movements.
                      </h6>
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
        <Row>
          {/* Biceps card */}
          <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Row className="g-0 align-items-center">
                <Col md={4} className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/73/d1/9b/73d19b1ac5c2d4c5bb2c234f7a5dca3e.jpg"
                    alt="Workout"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      margin: '15px auto'
                    }}
                  />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>Biceps</Card.Title>
                    <Card.Text style={{ fontSize: '0.9rem' }}>
                      
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6>
                      Biceps workouts focus on the front arm muscles that flex the elbow and rotate the forearm. Curls—barbell, hammer, and 
                      concentration—are classic biceps builders. Proper form prevents swinging and boosts efficiency. Defined biceps add arm 
                      thickness and improve pulling strength.
                      </h6>
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
          {/* Leg card */}
          <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Row className="g-0 align-items-center">
                <Col md={4} className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/91/5b/3f/915b3f73c09c67ec5fd97167c125fdb0.jpg"
                    alt="Workout"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      margin: '15px auto'
                    }}
                  />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>Leg</Card.Title>
                    <Card.Text style={{ fontSize: '0.9rem' }}>
                      
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6>
                      Leg day develops quads, hamstrings, glutes, and calves for lower body power and stability. Squats, lunges, and leg presses
                      target major leg muscles and build functional strength. Controlled reps and strong posture enhance performance and prevent 
                      knee issues. 
                      </h6>
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
         {/* Shoulder card  */}
         <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Row className="g-0 align-items-center">
                <Col md={4} className="text-center">
                  <img
                    src="https://i.pinimg.com/736x/70/37/9c/70379c1f88fbcb792594092bdb3fdee8.jpg"
                    alt="Workout"
                    style={{
                      width: '96px',
                      height: '96px',
                      borderRadius: '50%',
                      margin: '15px auto'
                    }}
                  />
                </Col>
                <Col md={8}>
                  <Card.Body>
                    <Card.Title>Shoulder</Card.Title>
                    <Card.Text style={{ fontSize: '0.9rem' }}>
                      
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h6>
                      Shoulder exercises sculpt the deltoid muscles and aid in shoulder stability and mobility. Overhead presses, lateral raises, and front 
                      raises hit all three deltoid heads. Controlled motion avoids joint strain and boosts muscular endurance. Shoulder training enhances upper 
                      body.
                      </h6>
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Dashboard;
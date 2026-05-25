import { Row, Col, Card } from 'react-bootstrap'

const Home = ({ items }) => {
  return (
    <>
      <h1 className="mb-4">Список элементов</h1>
      {items.length === 0 ? (
        <div className="alert alert-info">Список пуст. Добавьте первый элемент.</div>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {items.map(item => (
            <Col key={item.id}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>{item.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </>
  )
}

export default Home
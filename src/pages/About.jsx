import { Card, ListGroup } from 'react-bootstrap'

const About = () => {
  return (
    <Card className="mx-auto" style={{ maxWidth: '500px' }}>
      <Card.Header as="h5">О разработчике</Card.Header>
      <ListGroup variant="flush">
        <ListGroup.Item><strong>ФИО:</strong> Лазаренко Денис Максимович</ListGroup.Item>
        <ListGroup.Item><strong>Группа:</strong> ПО22</ListGroup.Item>
        <ListGroup.Item><strong>Email:</strong> lazarenko@example.com</ListGroup.Item>
        <ListGroup.Item><strong>Роль:</strong> студент 2 курса</ListGroup.Item>
      </ListGroup>
      <Card.Body>
        <Card.Text>
          Данное приложение разработано в рамках лабораторной работы по изучению React Router,
          подъёма состояния и интеграции с React Bootstrap.
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

export default About
import { Link } from 'react-router-dom'
import { Button, Card } from 'react-bootstrap'

const NotFound = () => {
  return (
    <Card className="text-center mx-auto" style={{ maxWidth: '500px' }}>
      <Card.Body>
        <Card.Title as="h1" className="text-danger">404</Card.Title>
        <Card.Subtitle className="mb-3 text-muted">Страница не найдена</Card.Subtitle>
        <Card.Text>
          Запрашиваемая страница не существует или была перемещена.
        </Card.Text>
        <Button as={Link} to="/" variant="primary">
          Вернуться на главную
        </Button>
      </Card.Body>
    </Card>
  )
}

export default NotFound
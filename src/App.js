import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTasks, addTask, removeTask } from './features/tasksSlice';
import { setGoals, addGoal, removeGoal } from './features/goalsSlice';
import { Container, Row, Col, Form, Button, Card, ListGroup, Badge } from 'react-bootstrap';
import './App.scss';

const API_URL = 'http://localhost:5000';
const API_KEY = 'MiSecretoSuperSeguro123';

function App() {
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState('');
  const [type, setType] = useState('task');

  const tasks = useSelector((state) => state.tasks.items);
  const goals = useSelector((state) => state.goals.items);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      const headers = { 'Authorization': API_KEY };
      try {
        const resTasks = await fetch(`${API_URL}/getTasks`, { headers });
        const dataTasks = await resTasks.json();
        if (Array.isArray(dataTasks)) dispatch(setTasks(dataTasks));

        const resGoals = await fetch(`${API_URL}/getGoals`, { headers });
        const dataGoals = await resGoals.json();
        if (Array.isArray(dataGoals)) dispatch(setGoals(dataGoals));
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text || !deadline) return;

    const itemData = { text, deadline };
    const endpoint = type === 'task' ? '/addTask' : '/addGoal';

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': API_KEY
        },
        body: JSON.stringify(itemData)
      });

      if (response.ok) {
        const savedItem = await response.json();
        if (type === 'task') {
          dispatch(addTask(savedItem));
        } else {
          dispatch(addGoal(savedItem));
        }
        setText('');
        setDeadline('');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id, itemType) => {
    const endpoint = itemType === 'task' ? `/removeTask/${id}` : `/removeGoal/${id}`;
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'DELETE',
        headers: { 'Authorization': API_KEY }
      });
      if (response.ok) {
        if (itemType === 'task') {
          dispatch(removeTask(id));
        } else {
          dispatch(removeGoal(id));
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-md-center">
        <Col md={10}>
          <Card className="shadow main-card p-4 mb-4">
            <Card.Body>
              <Card.Title className="text-center mb-4 card-title">
                <h2>🎯 Panel de Control: Tareas y Metas Personales</h2>
              </Card.Title>

              <Form onSubmit={handleSubmit} className="mb-4">
                <Row className="align-items-end">
                  <Col lg={4} md={6} className="mb-3">
                    <Form.Label className="fw-bold text-muted">Descripción</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Ej. Estudiar AWS / Comprar casa..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                    />
                  </Col>
                  <Col lg={3} md={6} className="mb-3">
                    <Form.Label className="fw-bold text-muted">Fecha Límite</Form.Label>
                    <Form.Control
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                    />
                  </Col>
                  <Col lg={3} md={6} className="mb-3">
                    <Form.Label className="fw-bold text-muted">Categoría de Registro</Form.Label>
                    <Form.Select value={type} onChange={(e) => setType(e.target.value)}>
                      <option value="task">📝 Tarea (Task)</option>
                      <option value="goal">🏆 Meta Global (Goal)</option>
                    </Form.Select>
                  </Col>
                  <Col lg={2} md={6} className="mb-3 d-grid">
                    <Button variant="primary" type="submit" className="fw-bold">
                      Registrar
                    </Button>
                  </Col>
                </Row>
              </Form>

              <hr className="my-4" />

              <Row>
                <Col md={6} className="mb-4">
                  <h4 className="section-title text-primary mb-3">📋 Tareas Pendientes (Tasks)</h4>
                  <ListGroup variant="flush" className="shadow-sm rounded bg-white">
                    {tasks.map((task) => (
                      <ListGroup.Item key={task._id || task.id} className="d-flex justify-content-between align-items-center py-3">
                        <div>
                          <span className="fw-semibold text-dark">{task.text}</span>
                          <div className="text-muted small mt-1">📅 Límite: {task.deadline}</div>
                        </div>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(task._id || task.id, 'task')}
                        >
                          Eliminar
                        </Button>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Col>

                <Col md={6} className="mb-4">
                  <h4 className="section-title-alt text-success mb-3">🏅 Metas Estratégicas (Goals)</h4>
                  <ListGroup variant="flush" className="shadow-sm rounded bg-white">
                    {goals.map((goal) => (
                      <ListGroup.Item key={goal._id || goal.id} className="d-flex justify-content-between align-items-center py-3">
                        <div>
                          <span className="fw-semibold text-dark">{goal.text}</span>
                          <div className="text-muted small mt-1">⏳ Objetivo: {goal.deadline}</div>
                        </div>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(goal._id || goal.id, 'goal')}
                        >
                          Eliminar
                        </Button>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
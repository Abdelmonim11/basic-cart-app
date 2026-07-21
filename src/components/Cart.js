import {  Card, Col, Container, Button, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { clear, deleteFromCart } from "../rtk/slices/cart-slice";

function Cart() {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    // better use cart.reduce()
    let totelPrice = 0;
    cart.map((e) => totelPrice+= e.price * e.quantity);
    return (
            <Container className="mt-5 p-2">
            {cart.length > 0? <Button variant="primary" onClick={() => dispatch(clear())}>Clear Cart</Button>: null}
              <Row>
                {cart.length > 0? cart.map((cart) => {
                  return (
                      <Col key={cart.id}>
                      <Card style={{ width: "18rem" }}>
                        <Card.Img variant="top" src="holder.js/100px180" />
                        <Card.Body>
                          <Card.Img src={cart.image} variant="top" />
                          <Card.Title>{cart.title}</Card.Title>
                          <Card.Text>{cart.description}</Card.Text>
                          <Card.Text>{cart.price}$</Card.Text>
                          <Card.Text>Quantity: {cart.quantity}</Card.Text>
                          <Button variant="danger" onClick={() => dispatch(deleteFromCart(cart))}>Delete</Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  );
                }): <h1>No Data Available</h1>}
                <h3>Total Price: {totelPrice.toFixed(2)}</h3>
              </Row>
            </Container>
    )
}


export default Cart
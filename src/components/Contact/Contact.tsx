import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:Kumarimahi417@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:Kumarimahi417@gmail.com">Kumarimahi417@gmail.com</a>
        </div>
 
      </div>
      <Form></Form>
    </Container>
  )
}
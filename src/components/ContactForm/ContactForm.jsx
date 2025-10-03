import Button from '../Button/Button'
import styles from './ContactForm.module.css'
import { MdMessage } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { IoIosMail } from "react-icons/io";


const ContactForm = () => {

  const onViaCallSubmit = () => {
    console.log("I am from call");
  }



  return (
   <section className={styles.container}>
  <div className={styles.contact_form}>
    <div className={styles.top_btn}> 
    <Button 
    onclick={onViaCallSubmit}
    text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="30px"/>}/>
    <Button text="VIA CALL" icon={<IoMdCall fontSize="28px"/>}/>
  </div>
   <Button
   isOutline = {true}
   text="VIA EMAIL FORM" 
   icon={<IoIosMail fontSize="28px"/>}/>

    <form>
     <div className={styles.form_control}>
       <label htmlFor='name'>Name</label>
      <input type='text' name='name' placeholder='Enter Name'/>
     </div>

     <div className={styles.form_control}>
       <label htmlFor='email'>E-Mail</label>
      <input type='email' name='email' placeholder='xyz@gmail.com'/>
     </div>
    
     <div className={styles.form_control}>
       <label htmlFor='text'style={{
        top:"-12px"
       }} >Feedback</label>
      <textarea name='text' rows="8"/>
     </div>
     
     <div style={{
      display:"flex",
      justifyContent:"end",
     }}>
      <Button text="SUBMIT BUTTON"/>
     </div>
    </form>

  </div>
  <div className={styles.contactImage}>
    <img src="/Assets/service_logo.svg" alt=" "/>
  </div>
   </section>
  )
}

export default ContactForm;
 
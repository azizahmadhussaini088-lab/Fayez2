import React, {useState} from 'react'
export default function Contact(){
  const [sent, setSent] = useState(false)
  function onSubmit(e){
    e.preventDefault()
    setSent(true)
  }
  return (
    <section>
      <h1>Contact</h1>
      {sent ? <p className="success">Thank you — message sent (demo).</p> : (
        <form onSubmit={onSubmit} className="contact-form">
          <input placeholder="Your name" required/>
          <input placeholder="Your email" type="email" required/>
          <textarea placeholder="Message" required/>
          <button className="btn" type="submit">Send</button>
        </form>
      )}
    </section>
  )
}

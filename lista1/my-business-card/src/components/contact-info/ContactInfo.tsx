import './ContactInfo.css'

function ContactInfoList() {
  return (
    <div className = 'info-list'>
      <ContactInfo text={'+48 303888771'} />
      <ContactInfo text={'examplemail@gmail.com'} />
      <ContactInfo text={'www.example.org'} />
    </div>
  )
}

type InfoProps = {
  text: string;
}

function ContactInfo({text} : InfoProps) {
  return (
    <div className='info'>
      {text}
    </div>
  );
}

export default ContactInfoList


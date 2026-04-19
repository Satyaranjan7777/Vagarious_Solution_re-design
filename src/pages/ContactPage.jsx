import ContactHero from "../component/contactPage/ContactHero"
import Information from "../component/contactPage/Information"
import FooterSec from "../component/footer/FooterSec"
import NavBar from "../component/navbar/NavBar"


const ContactPage = () => {
  return (
    <div className="bg-[url('./assets/ContactImg.jpg')] bg-no-repeat  bg-top bg-cover ">
   <div className='h-100 w-100 bg-[#341b06c3]'>

    <NavBar />
    <ContactHero />
    <Information />

    <FooterSec />
   </div>
   </div>
  )
}

export default ContactPage

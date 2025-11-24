import mlogo from "../assets/icons/Mumbossador wordmark.png"
import SubmitIcon from "../assets/icons/SubmitIcon.png"
import instagram from "../assets/icons/Instagram.svg"
import tiktok from "../assets/icons/Tiktok.svg"
import youtube from "../assets/icons/Youtube.svg"
import { useState, useEffect } from "react"
import NewsletterForm from "./NewsletterForm"
import "./Footer.css"

export default function Footer(){

      const [inputEmail, setinputEmail] = useState("");
      const [year, setYear] = useState("")
    
      function changeEmail(e) {
        setinputEmail(e.target.value)
      }
    
      function handleSubmit(e) {
        e.preventDefault()
        console.log(inputEmail)
      }

      useEffect(() =>{
        const today = new Date();
        const currentYear = today.getFullYear();
        setYear(currentYear)
      }, [])

    return(
        <footer>
            <div className="containerfooter">
                <div className="quicklinks">
                <div className="biowrap">
                    <img src={mlogo} alt="Mumbossador Logo"/>
                    <p>We awaken mothers to rise in power, walk in poise, and move with purpose.</p>
                </div>
                <div className="linkswrap">
                    <div className="linksrow">
                        <h4>HELP</h4>
                        <a href="/#faq">
                         FAQ   
                        </a>
                        <a href="">
                         Support   
                        </a>
                    </div>
                    <div className="linksrow">
                        <h4>SERVICES</h4>
                        <a href="">
                         Get Mumbossador Journal   
                        </a>
                        <a href="">
                         Join Community  
                        </a>
                    </div>
                    <div className="linksrow">
                        <h4>CONTACTS</h4>
                        <a href="mailto:contact@mumbossador.com">
                         Email   
                        </a>
                        <a href="https://instagram.com/mumbossador">
                         Instagram
                        </a>
                    </div>
                </div>
            </div>
            <div className="footerline"></div>
            <div className="quicklinks newsdatesocial">
                <div>
                    {year && <p>© {year} Mumbossador. All Right Reserved</p>}
                </div>
                <div className="footernewsletter">
                <p>Subscribe to Mumbossador Newsletter!</p>
                <NewsletterForm
                    formClass="footernewsletterform"
                    inputClass="footernewsletterinput"
                    submitClass="footersubmitIcon"
                    nameClass="footernewsletterinput"
                    useIcon={true}
                />
                </div>
                <div className="social">

                    <a href="https://instagram.com/mumbossador">
                    <svg className="my-icons" width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.14286 1.648C11.584 1.648 11.8735 1.65714 12.8381 1.70133C15.3158 1.8141 16.4731 2.98971 16.5859 5.44914C16.6301 6.41295 16.6385 6.70248 16.6385 9.14362C16.6385 11.5855 16.6293 11.8743 16.5859 12.8381C16.4724 15.2952 15.3181 16.4731 12.8381 16.5859C11.8735 16.6301 11.5855 16.6392 9.14286 16.6392C6.70171 16.6392 6.41219 16.6301 5.44838 16.5859C2.96457 16.4724 1.81333 15.2914 1.70057 12.8373C1.65638 11.8735 1.64724 11.5848 1.64724 9.14286C1.64724 6.70171 1.65714 6.41295 1.70057 5.44838C1.8141 2.98971 2.96838 1.81333 5.44838 1.70057C6.41295 1.65714 6.70171 1.648 9.14286 1.648ZM9.14286 0C6.65981 0 6.34895 0.0106667 5.37371 0.0548571C2.05333 0.207238 0.208 2.04952 0.055619 5.37295C0.0106667 6.34895 0 6.65981 0 9.14286C0 11.6259 0.0106667 11.9375 0.0548571 12.9128C0.207238 16.2331 2.04952 18.0785 5.37295 18.2309C6.34895 18.275 6.65981 18.2857 9.14286 18.2857C11.6259 18.2857 11.9375 18.275 12.9128 18.2309C16.2301 18.0785 18.08 16.2362 18.2301 12.9128C18.275 11.9375 18.2857 11.6259 18.2857 9.14286C18.2857 6.65981 18.275 6.34895 18.2309 5.37371C18.0815 2.05638 16.237 0.208 12.9135 0.055619C11.9375 0.0106667 11.6259 0 9.14286 0ZM9.14286 4.448C6.5501 4.448 4.448 6.5501 4.448 9.14286C4.448 11.7356 6.5501 13.8385 9.14286 13.8385C11.7356 13.8385 13.8377 11.7364 13.8377 9.14286C13.8377 6.5501 11.7356 4.448 9.14286 4.448ZM9.14286 12.1905C7.45981 12.1905 6.09524 10.8267 6.09524 9.14286C6.09524 7.45981 7.45981 6.09524 9.14286 6.09524C10.8259 6.09524 12.1905 7.45981 12.1905 9.14286C12.1905 10.8267 10.8259 12.1905 9.14286 12.1905ZM14.0236 3.16571C13.4171 3.16571 12.9257 3.65714 12.9257 4.26286C12.9257 4.86857 13.4171 5.36 14.0236 5.36C14.6293 5.36 15.12 4.86857 15.12 4.26286C15.12 3.65714 14.6293 3.16571 14.0236 3.16571Z" fill="currentColor"/>
                    </svg>                    
                    </a>

                    <a href="https://tiktok.com/mumbossador">
                    <svg className="my-icons" width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.40335 0.0152453C9.4085 5.79287e-08 10.4063 0.00792751 11.4034 0C11.4366 1.23852 11.9426 2.35325 12.7475 3.17893L12.7463 3.17771C13.6127 3.95278 14.74 4.45526 15.9828 4.54063L16 4.54185V7.61285C14.826 7.58358 13.722 7.31465 12.7267 6.85242L12.777 6.87315C12.2956 6.64325 11.8885 6.40726 11.5017 6.14382L11.5336 6.16455C11.5263 8.38974 11.541 10.6149 11.5183 12.8322C11.455 13.9622 11.0768 14.9927 10.4701 15.8532L10.4824 15.8343C9.46806 17.2771 7.82494 18.2241 5.95648 18.2802H5.94788C5.87236 18.2839 5.78332 18.2857 5.69368 18.2857C4.63142 18.2857 3.63855 17.9918 2.79243 17.4814L2.817 17.4954C1.27703 16.5752 0.214779 15.0007 0.0182927 13.1694L0.0158367 13.1444C0.000486183 12.7633 -0.00688211 12.3822 0.00846839 12.009C0.309338 9.09468 2.76787 6.84022 5.75631 6.84022C6.09218 6.84022 6.42129 6.86888 6.7412 6.92315L6.70681 6.91828C6.72216 8.04581 6.67611 9.17396 6.67611 10.3015C6.41638 10.2082 6.11674 10.1539 5.8042 10.1539C4.65721 10.1539 3.68154 10.882 3.32049 11.8986L3.31497 11.9169C3.2333 12.1773 3.18602 12.4767 3.18602 12.7865C3.18602 12.9121 3.194 13.0365 3.20874 13.1584L3.20751 13.1438C3.41137 14.3915 4.48836 15.333 5.78701 15.333C5.82446 15.333 5.86131 15.3324 5.89815 15.3306H5.89262C6.79093 15.3038 7.57074 14.8238 8.0116 14.1146L8.01774 14.1036C8.18169 13.8768 8.29405 13.6024 8.33151 13.3042L8.33212 13.2957C8.40887 11.9315 8.37817 10.5753 8.38554 9.21115C8.39291 6.14016 8.37817 3.07648 8.40089 0.0134158L8.40335 0.0152453Z" fill="currentColor"/>
                    </svg>
                    </a>

                    <a href="https://youtube.com/mumbossador">
                    <svg className="my-icons" width="25" height="19" viewBox="0 0 25 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.9263 0.187048C16.2651 -0.0628569 8.11073 -0.0618411 4.4546 0.187048C0.495746 0.45727 0.0294603 2.84863 0 9.14298C0.0294603 15.4262 0.491683 17.8277 4.4546 18.0989C8.11175 18.3478 16.2651 18.3488 19.9263 18.0989C23.8852 17.8287 24.3515 15.4373 24.381 9.14298C24.3515 2.85981 23.8893 0.458286 19.9263 0.187048ZM9.14286 13.2065V5.07949L17.2698 9.13587L9.14286 13.2065Z" fill="currentColor"/>
                    </svg>
                    </a>
                </div>                
            </div>
            <a className="credit-link" href="https://portfolio.dazeefa.com" target="blank">Website by Dazeefa</a>
            </div>
        </footer>
    )
}
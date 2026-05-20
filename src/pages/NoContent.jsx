export default function NoContent(){
    return(
    <section>
      <div className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
      <h4>Error</h4>
      <p>
        Something went wrong. Please try again. If issue persist kindly contact us through email: {" "}
        <span 
        className="text-blue-500 hover:underline">
          <a 
          href="mailto:hello@mumbossador.com">
            hello@mumbossador.com
          </a>
        </span>
      </p>
      </div>
    </section>
    )
}
import Navbar from "../_static/Navbar";


function Root() {

    return (
        <section className="mt-25 ml-5 mb-5 mr-5 flex flex-col flex-1 gap-5">
            
            <section>
                <h1 className="text-3xl font-normal">Looking for something ?!</h1>
                <ul>
                    <li><a href="#" className="transition hover:text-blue-600 hover:underline">Find some projects</a></li>
                    <li><a href="#" className="transition hover:text-blue-600 hover:underline">Learn more about me</a></li>
                    <li><a href="#" className="transition hover:text-blue-600 hover:underline">Get in touch</a></li>  
                </ul>
            </section>
        </section>
    )
}

export default Root;
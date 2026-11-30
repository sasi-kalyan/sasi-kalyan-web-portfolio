import Navbar from "../_static/Navbar";
import anime001 from "../assets/anime_001.jpg";


function Root() {

    return (
        <section className="mt-25 ml-5 mb-5 mr-5 flex flex-col flex-1 gap-2 content-center items-center text-font-color">
            <h2 className="text-xl">There really are no Easter Eggs in this program</h2>
            <img src={anime001} alt="anime" width={300} height={300}/> 
            <pre className="text-sm text-left bg-black/5 rounded p-3">{`Uncaught PageNotReadyException: route "/root" is under construction
    at Root (src/components/Root.jsx)
    at Route (react-router-dom)
Hint: explore my work on GitHub meanwhile`}</pre>
        </section>
    )
}

export default Root;
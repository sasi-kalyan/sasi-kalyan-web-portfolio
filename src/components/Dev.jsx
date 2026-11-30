

import anime002 from "../assets/anime_002.jpg";

function Dev() {

    return(
        <section className="mt-25 ml-5 mb-5 mr-5 flex flex-col flex-1 gap-2 content-center items-center text-font-color">
            <h2 className="text-xl">There really are no Easter Eggs in this program</h2>
            <img src={anime002} alt="anime" width={300} height={300}/> 
            <pre className="text-sm text-left bg-black/5 rounded p-3">{`Uncaught PageNotReadyException: route "/dev" is under construction
    at Dev (src/components/Dev.jsx)
    at Route (react-router-dom)
Hint: explore my work on GitHub meanwhile`}</pre>
        </section>
    );
}
export default Dev;
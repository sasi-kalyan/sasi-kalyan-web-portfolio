

function Collection() {

        const anime = [
        "src/assets/temp.png",
        "src/assets/anime_003.jpg",
        "src/assets/temp.png",
        "src/assets/anime_006.jpg",
        "src/assets/temp.png",
        "src/assets/anime_004.jpg"
    ]

    return(

         <section className="flex flex-col flex-1 gap-5 text-font-color m-5">
            <section className="mt-25 flex flex-col gap-2">
                <h2 className="text-2xl font-normal">There really are no Easter Eggs in this program</h2>
                <div className="overflow-hidden">
                    <div className="flex w-max gap-10 animate-marquee">
                        {
                            [...anime, ...anime].map((src, index) => (
                                <img key={index} src={src} alt={`anime-${index}`} className="h-40 w-auto" />
                            ))
                        }
                    </div>
                </div>
            </section>

            <section className="flex flex-col gap-5">
                <h2 className="text-2xl font-normal">There really are no Easter Eggs in this program</h2>
                <div className="overflow-hidden">
                    <div className="flex w-max gap-10 animate-marquee">
                        {
                            [...anime, ...anime].map((src, index) => (
                                <img key={index} src={src} alt={`anime-${index}`} className="h-40 w-auto" />
                            ))
                        }
                    </div>
                </div>
            </section>
         </section>
    )

}

export default Collection;
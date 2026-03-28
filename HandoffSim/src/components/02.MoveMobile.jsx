 export default function MoveMobile({move}){

    return(
    <div className="flex flex-col justify-between w-40 h-40 border rounded-full text-3xl p-2 hover:cursor-pointer">

            <div className="text-center" onClick={()=> move("N")}>
                N
            </div>

            <div className="flex justify-between">

                <div onClick={()=> move("W")}>W</div>
                <div onClick={()=> move("E")}>E</div>

            </div>

            <div className="text-center" onClick={()=> move("S")}>
                S
            </div>

    </div>
    )

}
 
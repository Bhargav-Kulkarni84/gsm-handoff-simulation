 export default function Directions({move}){

    return(
    <div className="flex flex-col justify-between max-w-40 max-h-40 border rounded-xl text-3xl p-2">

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
 
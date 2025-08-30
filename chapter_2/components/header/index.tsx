import { ReactNode } from "react"

type Prop = {
    children: ReactNode
}
const Header = (prop: Prop) => {
    return ( 
        <div>
            {/* header section */}
            <div className="w-full p-5 bg-amber-800">
                <h1 className="text-white font bold text-xl">
                  NEXT ROUTER
                </h1>
            </div>
            {/* end of header section */}
            {/* content section */}
            <div>
                {prop.children}
            </div>
            {/* end of content section */}
            {/* footer section */}
            <footer className="w-full p-5 bg-amber-800 mt-10">
                <h1 className="text-white font bold text-xl text-center">
                cOPYRIGHT 2025 - MLZ
                </h1>
            </footer>
            {/* end of footer section */}
        </div>
    )

 }
export default Header;
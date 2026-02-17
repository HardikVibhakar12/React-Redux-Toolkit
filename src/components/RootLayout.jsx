import { Outlet } from "react-router-dom"
import NavBarPanel from "./NavBarPanel"
import {Provider} from 'react-redux'
import Store from '../store/store'
const RootLayout = () => {
    return(
        <>
            <Provider store={Store}>
                <NavBarPanel />
                <main>
                    <Outlet />
                </main>
            </Provider>
        </>
    )
}

export default RootLayout
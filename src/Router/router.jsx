import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import Home from "../component/Home/Home";
import Book from "../component/BooksList/Book";
import BookDetails from "../component/BooksList/Bookdetails/BookDetails";
import Root from "./Root";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Root/>,
        children : [
            {
                index : true ,
                path : "/",
                 element :<Home/>
            },
            {
                path : '/bookdetails/:id',
                loader :() => fetch('./Bookslist.json'), 
                element:<BookDetails/>
            }
        ]
    },
])
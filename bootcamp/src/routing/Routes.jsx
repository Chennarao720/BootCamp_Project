import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Signup from "../components/Signup";
import Signin from "../components/Signin";
import Cardsdetails from "../components/Cardsdetails";
import Cards from "../components/Cards";
import CreateBootCamp from "../components/CreateBootCamp";
import Layout from "../components/Layout";
import Allbootcamps from "../components/Allbootcamps";
import PrivateRoute from "../helper/PrivateRoute";
import CreateCourse from "../components/CreateCourse";
import Allbootcampdtails from "../components/Allbootcampdtails";
import Allcourses from "../components/Allcourses";
import Landing from "../components/Landing";
import EditBootcamp from "../components/EditBootcamp";
import EditCourse from "../components/EditCourse";
import { CartContext, CartProvider } from "../components/CartContext";
import Cart from "../components/Cart";
import WatchList from "../components/WatchList";
import AddVideo from "../components/Addvideo";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      {
        path: "Signup",
        element: <Signup />,
      },
      {
        path: "Signin",
        element: <Signin />,
      },
      {
        path: "layout",
        element: (
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        ),
        children: [
          // {
          //   index: true,
          //   element: <Allbootcamps />, // default page
          // },
          {
            path: "allbootcamp",
            element: <Allbootcamps />,
          },

          {
            path: "/layout/Cart",
            element: <Cart />,
          },
          {
            path: "CreateBootcamp",
            element: (
              // <PrivateRoute>
              <CreateBootCamp />
              // </PrivateRoute>
            ),
          },
          {
            path: "viewmore/:_id",
            element: <Allbootcampdtails />,
          },
          {
            path: "viewmore/editbootcamp/:_id",
            element: <EditBootcamp />,
          },

          {
            path: "viewmore/:bootcampId/createcourse",
            element: <CreateCourse />,
          },
          {
            path: ":bootcampId/courses",
            element: <Allcourses />,
          },
          {
            path: ":bootcampId/courses/edit/:id",
            element: <EditCourse />,
          },
           { path:"/layout/watchlist",
        element:<WatchList/>
         },
          { path:"/layout/AddVideo/:_id",
            element:<AddVideo/>
         }
        ],
      },
      {
        path: "CardsDetails/:id",
        element: <Cardsdetails />,
      },
      {
        path: "cards",
        element: <Cards />,
      },
     
    ],
  },
]);
export default routes;

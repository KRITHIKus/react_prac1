import React from "react";
import Home from "./src/pages/home.jsx";
import { Routes, Route } from "react-router-dom";
import Products from "./src/pages/products.jsx";
import Users from "./src/pages/users.jsx";
import PostPage from "./src/pages/PostPage.jsx";
import Footer from "./src/components/footer.jsx";
import Nav from "./src/components/nav.jsx";
import TodoP from "./src/pages/Todop.jsx";
import Check from "./src/pages/Check.jsx";
import { ThemeProvider } from "./src/components/context/ThemeContext.jsx";
import HomeC from "./src/pages/Class.jsx";
import Userp from "./src/pages/userPage.jsx"
import { Provider } from "react-redux";
import { store } from "./src/Redux/Store.js";
import Counter from "./src/pages/Counter.jsx";
import ClassComp from "./src/pages/ClassComp.jsx";
import S from "./src/pages/s.jsx";
import Slides from "./src/pages/Slides.jsx";
import AB from "./src/pages/ab.jsx";
const App = () => {
  return (
    <>
    <ThemeProvider>
      <Provider store={store}>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/products" element={<Products/>}></Route>
        <Route path="/users" element={<Users/>}></Route>
        <Route path="/posts" element={<PostPage/>}></Route>
        <Route path="/todop" element={<TodoP/>}></Route>
        <Route path="/check" element={<Check/>}></Route>
        <Route path="/class" element={<HomeC/>}></Route>
        <Route path="/userComp" element={<Userp/>}></Route>
        <Route path="/count" element={<Counter/>}></Route>
        <Route path="/cc" element={<ClassComp/>}></Route>
        <Route path="/c" element={<S/>}></Route>
        <Route path="/s" element={<Slides/>}></Route>
        <Route path="/ab" element={<AB/>}></Route>

      </Routes>
      </Provider>
      </ThemeProvider>
    </>
  );
};

export default App;

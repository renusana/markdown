// To render the all route path page

import { Routes, Route, Navigate } from "react-router-dom";
import Platform from "./pages/Platform";
import Home from "./pages/Home";
import About from "./pages/About";
import BlogList from "./pages/BlogList";
import BlogPost from "./pages/BlogPost";
import Preview from "./pages/Preview";
import Category from "./pages/Category";
import Search from "./pages/Search";
import Subscribe from "./pages/Subscribe";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Platform />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />            
            <Route path="/blog" element={<Navigate to="/blogs" />} />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/category/:name" element={<Category />} />
            <Route path="/search" element={<Search />} />
            <Route path="/subscribe" element={<Subscribe />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
        </Routes>
    );
}

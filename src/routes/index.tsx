import { Component } from "react"
import Home from "../pages/Home/Home"
import Following from "../pages/Following/Following"


// đường dẫn công cộng (không đăng nhập vẫn có thể xem được)
export const publicRoutes = [
    { path: '/', Component: Home },
    { path: '/following', Component: Following }
]
// đường dẫn riêng tư (phải đăng nhập mới có thể xem được )
export const privateRoutes = [
     
]
import Elysia, { t } from "elysia";
import createHome from "./create";

const Home = new Elysia({prefix: '/api/home', tags: ['Home']})
.post("/create", createHome, {
    body: t.Object({
        name: t.String(),
        date: t.String()
    })
})

export default Home
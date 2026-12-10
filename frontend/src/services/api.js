
import axios from "axios";

const API = axios.create({
    baseURL: "https://event-ticket-booking-mern-hlg1.onrender.com//api",
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;

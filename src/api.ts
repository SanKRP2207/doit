import axios from "axios";

const API_URL = "http://127.0.0.1:8080/agent";

export async function sendToAgent(input: string) {
    const res = await axios.post(API_URL, {
        input,
        project_id: "demo-project"
    });

    return res.data;
}
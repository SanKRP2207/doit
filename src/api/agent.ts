import axios from "axios";

const API_URL = "http://127.0.0.1:8080/agent";



export async function sendToAgent(prompt: string): Promise<string> {
  try {
    const res = await axios.post("http://127.0.0.1:8080/agent", {
      instruction: prompt,
      code: "pub fn add(a: i32, b: i32) -> i32 { a + b } pub fn subtract(a: i32, b: i32) -> i32 { a - b } pub fn multiply(a: i32, b: i32) -> i32 { a * b } pub fn divide(a: i32, b: i32) -> i32 { a / b }",
      project_id: "44444444-4444-4444-4444-444444444444"
    });

    return res.data.result || JSON.stringify(res.data);

  } catch (err: any) {
    console.error("❌ API ERROR:", err.response?.data || err.message);
    return "Error: " + JSON.stringify(err.response?.data || err.message);
  }
}






// export async function sendToAgent(input: string) {
//     console.log("🔥 calling backend with:", input);
//     const res = await axios.post(API_URL, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//             instruction: input,
//             code: "",
//             project_id: "44444444-4444-4444-4444-444444444444"
//         })
//     });
//     console.log("🔥 response:", res.data);

//     return res.data;
// }
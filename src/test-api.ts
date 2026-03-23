import axios from "axios";

const BASE_URL = "https://192.168.5.50:8088/openapi/v1.0";

// GET /get_token
export async function getToken(username: string, password: string) {
  const response = await axios.get(`${BASE_URL}/get_token`, {
    params: { username, password },
  });
  return response.data;
}

// GET /refresh_token
export async function refreshToken(refreshToken: string) {
  const response = await axios.get(`${BASE_URL}/refresh_token`, {
    params: { refresh_token: refreshToken },
  });
  return response.data;
}

// POST /call/dial
export async function dial(
  accessToken: string,
  caller: string,
  callee: string
) {
  const response = await axios.post(
    `${BASE_URL}/call/dial`,
    { caller, callee },
    { params: { access_token: accessToken } }
  );
  return response.data;
}

// Test
async function main() {
  try {
    // 1. Get token
    const tokenRes = await getToken("api_user", "api_password");
    console.log("Token:", tokenRes);

    const accessToken = tokenRes.access_token;

    // 2. Dial
    const dialRes = await dial(accessToken, "1000", "1001");
    console.log("Dial:", dialRes);
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
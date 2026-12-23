const authUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

function checkResponse(res) {
  return res.json().then((data) => {
    if (res.ok) {
      return data;
    }

    return Promise.reject(new Error(data.message || `Error: ${res.status}`));
  });
}

function register(email, password) {
  return fetch(`${authUrl}/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

function authorize(email, password) {
  return fetch(`${authUrl}/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

function getContent(token) {
  return fetch(`${authUrl}/users/me`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
}

const authApi = {
  register,
  authorize,
  getContent,
};

export default authApi;

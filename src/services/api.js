import axios from "axios";

const ACCESS_KEY = "sB0lOnNyiku0rV6nue2fuhYycaMldFLXqQQyjAQWFpc"; 
const BASE_URL = "https://api.unsplash.com";

export const fetchImages = async (query, page) => {
  const response = await axios.get(`${BASE_URL}/search/photos`, {
    params: {
      client_id: ACCESS_KEY,
      query: query,
      page: page,
      per_page: 12, // Sayfa başına görsel sayısı
      orientation: "landscape", // Tasarıma uygun yatay görseller
    },
  });
  return response.data;
};
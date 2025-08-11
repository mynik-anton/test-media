import axios from "axios";

class PostsService {
  constructor() {
    this.api = axios.create({
      baseURL: "https://dummyjson.com",
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async getPosts(limit = 10, skip = 0) {
    try {
      const response = await this.api.get(`/posts?limit=${limit}&skip=${skip}`);
      return response.data;
    } catch (error) {
      console.error("Ошибка при получении постов:", error);
      throw error;
    }
  }
}

export default new PostsService();

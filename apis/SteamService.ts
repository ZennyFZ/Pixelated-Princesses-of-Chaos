import axios from "axios";

export const SteamService = {
  async getRecentReviews() {
    const { data } = await axios.get("/api/reviews");
    return data;
  },
};

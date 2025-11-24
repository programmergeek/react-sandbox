import { useQuery } from "@tanstack/react-query";
import { fetchNews } from "../../lib/fetchNews";

export const useArticlesQuery = () => {
  return useQuery({
    queryKey: ["article"],
    queryFn: async () => {
      const res = await fetchNews("blogs");

      if (res.isOk()) {
        return res.value;
      } else {
        switch (res.error.type) {
          case "zod":
            throw new Error("zod error", {
              cause: "zod",
            });
          case "http":
            throw new Error("http error", {
              cause: "http",
            });
        }
      }
    },
  });
};

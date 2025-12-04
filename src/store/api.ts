import { client } from "./client";

export const getAllProducts = async () => {
  const response = await client.get("/products?populate=*");
  return response.data;
};

export const getHomepageDetails = async () => {
  const response = await client.get("homepage?populate=*");
  return response.data;
};

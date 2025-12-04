import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllProducts, getHomepageDetails } from "./api";

export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: getAllProducts,
  });
};

export const useHomepageDetails = () => {
  return useQuery({
    queryKey: ["homepage"],
    queryFn: getHomepageDetails,
  });
};

export function useLocalState<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void] {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: [key],
    queryFn: () => initialValue,
    initialData: initialValue,
  });

  const setValue = (value: T) => {
    queryClient.setQueryData([key], value);
  };

  return [data as T, setValue];
}

import { getApi } from "./api/baseService";
import { PRODUCT_URL } from "./api/endPoints";

export async function productLists(limit) {
  try {
    const url = `${PRODUCT_URL}?limit=${limit}`;
    let result = await getApi(url);
    //   result = await result.json();
    return result.products;
  } catch (error) {
    throw error;
  }
}

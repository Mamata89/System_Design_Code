export async function getApi(url) {
  //   return await fetch(url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Try after sometime");
  }
  return await response.json();
}

async function FetchData(FetchURL, method) {
  const response = await fetch(`${process.env.BASE_URL}${FetchURL}`, {
    method: method,
  });

  if (response.status === 404) return {};

  if (!response.ok) {
    const errorRes = await response.json();
    throw new Error(errorRes.message);
  }

  const { data } = await response.json();

  return data;
}

export default FetchData;

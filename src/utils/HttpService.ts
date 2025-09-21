import axios from "axios"


const post = async (url: string, request?: any) => {
    return await axios
        .post(url, request)
        .then((response: any) => {
            if (response.status === 200 || response.status === 201) {
                return {
                    response: response?.data
                }
            }
        })
        .catch((error: any) => {
            console.log(error)
        })
}

const get = async (url: string, token?: string) => {
  return await axios
    .get(url, {
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : undefined,
    })
    .then((response: any) => {
      if (response.status === 200) {
        return {
          response: response?.data,
        };
      }
    })
    .catch((error: any) => {
      console.error("GET error:", error);
    });
};
export {get,post}


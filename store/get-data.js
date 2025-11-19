// baseURL
const baseUrl = " https://api.escuelajs.co/api/v1/";
// products, user
export async function getData(endpoint){
    const response = await fetch(baseUrl + endpoint);
    // convert data to java script object
    const data = await response.json();
    return data;
}
    

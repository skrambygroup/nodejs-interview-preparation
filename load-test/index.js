import axios from 'axios';

const uri = 'http://127.0.0.1:8080/products' 

async function readAllProducts() {
    axios.get(uri)
     .then((data) => {
        console.log('Success')
        return data
     })
     .catch((error) => {
        console.error('Error')
        return error
     })
}

const apiCall = []
for (let i = 1; i <= 100000; i++) {
    apiCall[i] = readAllProducts()
}
Promise.allSettled(apiCall)
    .then((data) => {
        console.log('Success: ', data)
     })
     .catch((error) => {
        console.error('Error: ', error)
     })
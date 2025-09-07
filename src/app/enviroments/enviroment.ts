
let ENVIROMENT = 'Development'
const enviroment = {
    API_URL:   '',
    user: null
  }
ENVIROMENT == 'Development' ? enviroment.API_URL = 'http://localhost:3002/api/' : enviroment.API_URL = 'http://52.14.121.90:3002/api/'
export default enviroment
  

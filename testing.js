//const urlParams = new URLSearchParams(window.location.search);
  //  const myParam = urlParams.get('token'); // Get a specific parameter
const myParam='66bc9603aef9930851c103a5a9a9ba82825e6dde888ff2056f41b7a67c582b4c';
//const apiUrl = `https://api.example.com/data?param=${myParam}`;
    // Or, for path variables:
     const apiUrl = `http://localhost:5000/api/v1/auth/verify-email/${myParam}`;


async function fetchData() {
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json(); // Assuming the API returns JSON
            console.log(data);
            // Process the fetched data here
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    fetchData();

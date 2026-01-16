import axios from "axios";

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchShows that fetches the courses from the API
  - create a function fetchGenres that fetches the categories from the API
  - create a function fetchTypes that fetches the difficulties from the API
  - create a function fetchYears that fetches the prices from the API
*/
// Base URL for the API
const API_URL = "http://localhost:5123";

// Function to fetch shows with optional filters
export const fetchShows = async (params = {}) => {
    try {
        const response = await axios.get(`${API_URL}/shows`, { params });
        return response.data;
    } catch (error) {
        console.error("Error fetching shows:", error);
        throw error;
    }
};

// Function to fetch all genres
export const fetchGenres = async () => {
    try {
        const response = await axios.get(`${API_URL}/genres`);
        return response.data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

// Function to fetch all types
export const fetchTypes = async () => {
    try {
        const response = await axios.get(`${API_URL}/types`);
        return response.data;
    } catch (error) {
        console.error("Error fetching types:", error);
        throw error;
    }
};

// Function to fetch all years
export const fetchYears = async () => {
    try {
        const response = await axios.get(`${API_URL}/years`);
        return response.data;
    } catch (error) {
        console.error("Error fetching years:", error);
        throw error;
    }
};

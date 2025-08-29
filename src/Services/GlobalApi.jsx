import axios from "axios";
const movieBaseUrl="https://api.themoviedb.org/3";
const apiKey="ca1d1ed2d45891d48e4ba1724abeedc0";

const movieByGenreBaseURL='https://api.themoviedb.org/3/discover/movie?api_key=ca1d1ed2d45891d48e4ba1724abeedc0'

// https://api.themoviedb.org/3/trending/all/day?api_key=ca1d1ed2d45891d48e4ba1724abeedc0
const  getTrendingVideos=axios.get(movieBaseUrl+"/trending/all/day?api_key="+apiKey);
const getMovieByGenreId=(id)=>axios.get(movieByGenreBaseURL+"&with_genres="+id);
export default{
    getTrendingVideos,
    getMovieByGenreId
}
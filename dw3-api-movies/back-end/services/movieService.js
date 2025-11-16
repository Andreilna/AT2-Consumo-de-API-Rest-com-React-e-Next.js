import Movie from "../models/Movies.js";

class movieService {
  async getAll() {
    try {
      const movies = await Movie.find();
      return movies;
    } catch (error) {
      console.log(error);
    }
  }

  async Create(movieData) {
    try {
      const newMovie = new Movie(movieData);
      await newMovie.save();
      return newMovie;
    } catch (error) {
      console.log(error);
    }
  }
}

export default new movieService();

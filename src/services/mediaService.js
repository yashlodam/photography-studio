import { portfolioAlbums } from '../data/portfolioData';
import { filmsData } from '../data/filmsData';

/**
 * Data access helpers — single place to swap static data for a future REST API or CMS.
 */

export function getAllAlbums() {
  return portfolioAlbums;
}

export function getFeaturedAlbums() {
  return portfolioAlbums.filter((album) => album.featured);
}

export function getAlbumsByCategory(categorySlug) {
  if (!categorySlug || categorySlug === 'all') return portfolioAlbums;
  return portfolioAlbums.filter((album) => album.categorySlug === categorySlug);
}

export function getAlbumBySlug(categorySlug, albumSlug) {
  return portfolioAlbums.find(
    (album) => album.slug === albumSlug && (!categorySlug || album.categorySlug === categorySlug)
  );
}

export function getRelatedAlbums(album, limit = 3) {
  if (!album) return [];
  const sameCategory = portfolioAlbums.filter(
    (item) => item.id !== album.id && item.categorySlug === album.categorySlug
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = portfolioAlbums.filter(
    (item) => item.id !== album.id && item.categorySlug !== album.categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllFilms() {
  return filmsData;
}

export function getFeaturedFilms() {
  return filmsData.filter((film) => film.featured);
}

export function getFilmsByCategory(categorySlug) {
  if (!categorySlug || categorySlug === 'all') return filmsData;
  return filmsData.filter((film) => film.categorySlug === categorySlug);
}

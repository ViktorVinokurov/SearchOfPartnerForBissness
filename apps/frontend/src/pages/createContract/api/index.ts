import axios from 'axios';
import { GET_CATEGORIES } from '@/entities/category/api';
import { ApiResponse } from '@/shared/types';
import { SelectOption } from '../types/createContract.type';
import { CREATE_CONTRACT_ENDPOINTS } from './endpoints';

const FALLBACK_CITIES: SelectOption[] = [
  { label: 'Москва', value: 'Москва' },
  { label: 'Санкт-Петербург', value: 'Санкт-Петербург' },
  { label: 'Екатеринбург', value: 'Екатеринбург' },
  { label: 'Казань', value: 'Казань' },
  { label: 'Новосибирск', value: 'Новосибирск' },
];

type RawCity =
  | string
  | {
      name?: string;
      city?: string;
      title?: string;
    };

const normalizeCityName = (city: RawCity): string => {
  if (typeof city === 'string') {
    return city.trim();
  }

  return String(city?.name ?? city?.city ?? city?.title ?? '').trim();
};

const mapToCityOptions = (cities: RawCity[]): SelectOption[] => {
  const uniqueCities = new Set<string>();

  cities.forEach(city => {
    const cityName = normalizeCityName(city);
    if (cityName) {
      uniqueCities.add(cityName);
    }
  });

  return Array.from(uniqueCities)
    .sort((a, b) => a.localeCompare(b, 'ru'))
    .map(cityName => ({
      label: cityName,
      value: cityName,
    }));
};

export const getContractCategories = () => GET_CATEGORIES();

export const getRussianCities = async (): Promise<ApiResponse<SelectOption[]>> => {
  try {
    const response = await axios.get<RawCity[]>(CREATE_CONTRACT_ENDPOINTS.russianCities);
    const parsedCities = mapToCityOptions(Array.isArray(response.data) ? response.data : []);

    return {
      success: true,
      data: parsedCities.length ? parsedCities : FALLBACK_CITIES,
    };
  } catch {
    return {
      success: true,
      data: FALLBACK_CITIES,
      message: 'Список городов загружен из резервного набора',
    };
  }
};
